n.d(t, { A: () => pf });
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
n(321073);
let k = Object.freeze({ x: 0.5, y: 0.5 });
function A(e) {
    return "" !== e.trim();
}
function C(e) {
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
function S(e) {
    let { kind: t, name: n } = C(e);
    return [t, n].filter((e) => "" !== e).join(" ");
}
function I(e) {
    let t = [`<${e.tag}>`];
    "" !== e.role && t.push(`role=${e.role}`);
    let n = e.name.trim();
    return (
        "" !== n && t.push(`name="${n}"`),
        null != e.value && "" !== e.value && t.push(`value="${e.value}"`),
        null != e.path && "" !== e.path && t.push(`path="${e.path}"`),
        null != e.marker && t.push(`marker="${e.marker}"`),
        t.push(`at x=${e.rect.x} y=${e.rect.y}`),
        t.push(`size ${e.rect.width}x${e.rect.height}`),
        t.push(`ref=${e.ref}`),
        t.join(" ")
    );
}
let N = "[conjure:selected] ",
    E = " \u2014 ";
function _(e) {
    if (!e.startsWith(N)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(N.length),
        i = r.indexOf(E),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
let M = Object.freeze({ active: !1, annotations: Object.freeze([]), context: null }),
    P = new Map(),
    R = new Set();
function T(e) {
    return P.get(e) ?? M;
}
function L(e, t) {
    for (let n of (t.active || 0 !== t.annotations.length ? P.set(e, t) : P.delete(e), [...R]))
        try {
            n();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function $(e) {
    let t = T(e);
    t.active || L(e, { ...t, active: !0 });
}
function D(e) {
    let t = T(e);
    t.active && L(e, { ...t, active: !1 });
}
function O(e) {
    P.has(e) && L(e, M);
}
function q(e, t) {
    let n = T(e);
    n.active && L(e, { ...n, context: t });
}
function F(e, t) {
    return null != t && e.authorId === t;
}
function G(e) {
    return (
        R.add(e),
        () => {
            R.delete(e);
        }
    );
}
function U(e) {
    let t = a.useCallback(() => (null == e ? M : T(e)), [e]);
    return a.useSyncExternalStore(G, t, t);
}
(n(134528), n(947204));
let z = { past: [], present: [], future: [] };
function B(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function K(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function W(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => K(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: K(e.from, t, n), to: K(e.to, t, n) };
        case "text":
            return { ...e, at: K(e.at, t, n) };
    }
}
function H(e) {
    return e.some((e) => "erase" !== e.kind);
}
function V(e, t) {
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
function X(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function Y(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function Z(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => Y(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = Y(e.from, t),
                l = Y(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = Y(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function Q(e) {
    return H(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let J = [3, 6, 12],
    ee = [10, 20, 40],
    et = new Map(),
    en = (0, w.D)(() => ({ byProject: {} })),
    el = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: z,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function er(e) {
    return en.getState().byProject[e] ?? null;
}
function ei(e, t) {
    let n = er(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = en.getState();
    en.setState({ byProject: { ...r, [e]: l } });
}
function ea(e, t) {
    null == t ? et.delete(e) : et.set(e, t);
}
function es(e) {
    return et.get(e)?.() ?? Promise.resolve(null);
}
function eu(e) {
    let t = er(e);
    if (null != t) {
        if (!Q(t)) return void eo(e);
        (t.active && ei(e, (t) => ({ ...t, active: !1, keptStill: es(e) })), O(e));
    }
}
function eo(e) {
    if (null == er(e)) return;
    let { [e]: t, ...n } = en.getState().byProject;
    (en.setState({ byProject: n }), O(e));
}
function ec(e, t) {
    null != er(e) &&
        (ei(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? $(e) : D(e));
}
function ed(e, t) {
    ei(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return B(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return B(
                        e,
                        e.present.map((e) => (e.id === t.id ? W(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : B(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : B(e, []);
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
function ef(e) {
    ei(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function em(e) {
    return en.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var eh = n(314116),
    eg = n(949757),
    ep = n(800202),
    ex = n(258576),
    ev = n(792996);
let eb = null,
    ej = new Set();
function ey(e) {
    return (
        ej.add(e),
        () => {
            ej.delete(e);
        }
    );
}
var ew = n(778712),
    ek = n(866665),
    eA = n(939249),
    eC = n(97808),
    eS = n(573435),
    eI = n(342296),
    eN = n(427262),
    eE = n(503275),
    e_ = n(315780),
    eM = n(497147);
let eP = ew._3.SIZE_24,
    eR = (0, ew.FT)(eP);
function eT(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, c.bG)([e_.A], () => e_.A.getActiveUserIds(t), [t]),
        r = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id);
    a.useEffect(() => {
        for (let e of l) e !== r && (0, eE.Y_)(e);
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
        className: eM.WM,
        role: "group",
        "aria-label": ev.intl.string(ex.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, i.jsx)(
                    eS.Ay,
                    {
                        className: l ? eM.RO : void 0,
                        width: eR,
                        height: eR,
                        mask: l ? eS.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, i.jsx)(eL, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, i.jsxs)(p.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: eM.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function eL(e) {
    let { user: t, guildId: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(eI.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: a } = r;
            return (0, i.jsx)(e$, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: a });
        },
    });
}
function e$(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: a } = e,
        s = (0, eN.mG)(t);
    return (0, i.jsx)(ek.m, {
        text: a ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, i.jsx)(eA.D, {
            ...r,
            innerRef: l,
            className: eM.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, i.jsx)(eC.eu, { src: t.getAvatarURL(n, (0, ew.FT)(eP)), size: eP, "aria-hidden": !0 }),
        }),
    });
}
var eD = n(596556);
let eO = new Set(),
    eq = null;
function eF(e, t) {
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
                eO.add(t),
                () => {
                    eO.delete(t);
                }
            );
        }, [e]));
}
var eG = n(400421),
    eU = n(573083),
    ez = n(971079),
    eB = n(61577),
    eK = n(686507),
    eW = n(192308),
    eH = n(128761),
    eV = n(503922),
    eX = n(967008),
    eY = n(777847),
    eZ = n(227007),
    eQ = n(398773),
    eJ = n(735769),
    e0 = n(513845),
    e1 = n(802905),
    e2 = n(951178);
let e3 = { width: 320, height: 240 };
function e4(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : e3;
}
function e5(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e7(e) {
    return e4(e?.preview_overlay_widget ?? null);
}
var e8 = n(855859),
    e6 = n(238490),
    e9 = n(991690);
function te(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var tt = n(696645);
function tn(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var tl = n(260498),
    tr = n(814662),
    ti = n(738604),
    ta = n(378749),
    ts = n(598748),
    tu = n(294323),
    to = n(627363),
    tc = n(457827),
    td = n(25451),
    tf = n(46653),
    tm = n(373677),
    th = n(754027);
let tg = [],
    tp = [];
var tx = n(52724),
    tv = n(165862),
    tb = n(477782),
    tj = n(265872),
    ty = n(408278),
    tw = n(499373),
    tk = n(323384),
    tA = n(983851),
    tC = n(794083),
    tS = n(861004),
    tI = n(687966),
    tN = n(430392);
let tE = { [e9.U.APP_CHANNEL]: tk.AppsIcon, [e9.U.VOICE_CHANNEL]: tA.VoiceNormalIcon, [e9.U.MAIN]: tC.ActivitiesIcon };
function t_(e) {
    switch (e.mode) {
        case "frame":
            return tE[e.surface];
        case "widget":
            return tS.UserSquareIcon;
        case "overlay":
            return tI.GameControllerIcon;
        case "bot":
            return tN.RobotIcon;
    }
}
var tM = n(989171);
let tP = [
    {
        id: "app-channel",
        icon: t_({ mode: "frame", surface: e9.U.APP_CHANNEL }),
        label: ex.default.giV2I7,
        prompt: ex.default.cmSEup,
    },
    { id: "bot", icon: t_({ mode: "bot" }), label: ex.default.hPEQqZ, prompt: ex.default.we48he },
    { id: "profile-widget", icon: t_({ mode: "widget" }), label: ex.default.UZRBAV, prompt: ex.default.fQjSfg },
    { id: "overlay-widget", icon: t_({ mode: "overlay" }), label: ex.default.SvQFfA, prompt: ex.default["2mTz98"] },
];
function tR(e) {
    return ev.intl.string(!0 === e ? ex.default.SWSZlt : ex.default.h2z6Lc);
}
function tT(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, i.jsx)(tv.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tR(l),
        onClose: r,
        onSelect: r,
        children: (0, i.jsx)(tb.rX, {
            children: tP.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    tb.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: ev.intl.string(r),
                        action: () => t(`${ev.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tL(e) {
    let t = a.useRef(null),
        n = tR(e.solid);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tT, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tM.W,
                children: (0, i.jsx)(ek.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(ty.K, {
                        icon: tw.PlusMediumIcon,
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
var t$ = n(388155);
function tD(e, t) {
    return `${e}-tab-${tn(t).replace(/\s+/g, "-")}`;
}
function tO(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tq(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: u, solid: c = !1 } = e,
        d = null == n ? null : tn(n),
        f = t.some((e) => tn(e) === d) ? d : t.length > 0 ? tn(t[0]) : null,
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
    })(m, t);
    async function v(e) {
        let t,
            n = h.current;
        if (null == n) return;
        let l = (0, tx.C)({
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
            n = e.currentTarget.closest(`.${t$.Mf}`);
        null != t && null != n && tO(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && tO(e, t);
        }, [d]),
        (0, i.jsxs)("div", {
            className: o()(t$.Os, { [t$.F$]: c }),
            children: [
                (0, i.jsx)("div", {
                    ref: m,
                    className: o()(t$.vR, { [t$.e$]: x.left, [t$.Rh]: x.right }),
                    children: (0, i.jsx)("div", {
                        ref: h,
                        className: t$.gj,
                        role: "tablist",
                        "aria-label": ev.intl.string(ex.default.I2ucou),
                        children: t.map((e) => {
                            let t = tn(e),
                                n = t === d,
                                a = (function (e, t) {
                                    if ("bot" === e.mode) return ev.intl.string(ex.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === e9.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? te(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, tt.X)(e.surface)
                                                : ev.intl.formatToPlainString(ex.default["6xVl+N"], {
                                                      surface: (0, tt.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return ev.intl.string(ex.default.y5GiL1);
                                        case "overlay":
                                            return ev.intl.string(ex.default["2940LX"]);
                                        case "bot":
                                            return ev.intl.string(ex.default.tjpaGN);
                                    }
                                })(e, l),
                                s = t_(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: o()(t$.Mf, { [t$.yR]: n, [t$.Vh]: c }),
                                    children: (0, i.jsxs)(eA.D, {
                                        id: tD(u, e),
                                        className: t$.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? u : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: t$.Ll }),
                                            (0, i.jsx)(p.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: t$.Gn,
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
                (0, i.jsx)(tL, { onAdd: s, panelId: u, solid: c }),
            ],
        })
    );
}
var tF = n(27184),
    tG = n(233470),
    tU = n(153207),
    tz = n(625180),
    tB = n(672929),
    tK = n(111534),
    tW = n(165610),
    tH = n(722701),
    tV = n(533835),
    tX = n(719593),
    tY = n(95264),
    tZ = n(616334),
    tQ = n(811587);
function tJ(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [tl.Ay, tH.A],
            () => {
                let e = tl.Ay.getProject(t),
                    n = tH.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, tl.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tQ.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(tj.Q, {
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
                      text: ev.intl.string(ev.t.RDE0Sc),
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
    t7 = n(775121),
    t8 = n(989145),
    t6 = n(81369),
    t9 = n(826745),
    ne = n(34595),
    nt = n(470779);
function nn(e) {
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
        } = (0, ne.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        C = a.useRef(null),
        S = (f || b.length > 0) && k && !m,
        I = a.useCallback(() => {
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
        className: o()(nt.M0, { [nt.ho]: N && !m, [nt.ET]: m }),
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
                              className: nt.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(ek.m, {
                              position: "bottom",
                              text: ev.intl.string(ex.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: nt.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": ev.intl.string(ex.default.lgvqSB),
                                  children: (0, i.jsx)(t6.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: nt.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(t9.y, {
                autoFocus: !0,
                rows: 1,
                className: nt.hF,
                value: s,
                placeholder: x ?? ("" === r ? ev.intl.string(ex.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? ev.intl.string(ex.default.KCYqWL),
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
                      className: nt.ZO,
                      children: b.map((e) => (0, i.jsx)(ne.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function nl(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nr(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function ni(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? nl(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nl(e());
                l((e) => (nr(e, t) ? e : t));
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
var na = n(876798),
    ns = n(48507),
    nu = n(193885),
    no = n(744898),
    nc = n(803656),
    nd = n(241326),
    nf = n(972213),
    nm = n(646514);
function nh(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function ng(e, t, n) {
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
let np = ng("red", nh(nm.A.unsafe_rawColors.RED_400), () => ev.intl.string(ex.default.tvXfjt)),
    nx = [
        np,
        ng("yellow", nh(nm.A.unsafe_rawColors.YELLOW_300), () => ev.intl.string(ex.default.FYuaJ1)),
        ng("green", nh(nm.A.unsafe_rawColors.GREEN_360), () => ev.intl.string(ex.default["Vv+paS"])),
        ng("blue", nh(nm.A.unsafe_rawColors.BLUE_345), () => ev.intl.string(ex.default.k9b1QJ)),
        ng("white", nh(nm.A.unsafe_rawColors.WHITE), () => ev.intl.string(ex.default["1sOXwH"])),
    ];
function nv(e) {
    return nx.find((t) => t.id === e) ?? np;
}
var nb = n(39416);
function nj(e) {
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
function ny(e) {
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
function nw(e) {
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
function nk(e) {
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
let nA = J.map((e) => nk(Math.min(16, e + 3))),
    nC = ee.map((e) => nk(Math.min(16, e / 2.5))),
    nS = [ex.default.jZtZUr, ex.default.cTQdD0, ex.default.J3ucEg],
    nI = {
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
            label: () => ev.intl.string(ex.default.oIZQbm),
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
            label: () => ev.intl.string(ex.default.ARNVr7),
        },
    };
function nN(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(ek.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nb.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(na.k, {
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
function nE(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(ek.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(ty.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function n_(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nb.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: nb.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nM(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nv(n.colorId),
        h = nI[o],
        g = ev.intl.string(ex.default.hUm825),
        p = ev.intl.string(ex.default.n5IA3a),
        x = ev.intl.string(ex.default.r5dX6t),
        v = ev.intl.string(ex.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nb.t$,
        children: [
            (0, i.jsx)("div", {
                className: nb.NT,
                children: (0, i.jsx)(nN, {
                    icon: ny,
                    label: ev.intl.string(ex.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ec(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nb.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ev.intl.string(ex.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nN, {
                        icon: nj,
                        label: ev.intl.string(ex.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ec(t, "move"),
                    }),
                    (0, i.jsx)(nN, {
                        icon: ns.LettersIcon,
                        label: ev.intl.string(ex.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ec(t, "text"),
                    }),
                    (0, i.jsx)(n_, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nN, {
                                icon: nu.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ec(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nA.map((n, l) =>
                                (0, i.jsx)(
                                    nN,
                                    {
                                        icon: n,
                                        label: ev.intl.string(nS[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (ei(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(n_, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nN, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ec(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nI).map((n) =>
                                (0, i.jsx)(
                                    nN,
                                    {
                                        icon: nI[n].icon,
                                        label: nI[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ec(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(n_, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nN, {
                                icon: nw,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ec(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nC.map((n, l) =>
                                (0, i.jsx)(
                                    nN,
                                    {
                                        icon: n,
                                        label: ev.intl.string(nS[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (ei(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(n_, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nE, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nx.map((n) =>
                                (0, i.jsx)(
                                    nN,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                ei(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)("div", { className: nb.Gz, role: "separator" }),
                    (0, i.jsx)(nE, {
                        icon: no.UndoIcon,
                        label: ev.intl.string((0, y.cX)() ? ex.default["j/XmBQ"] : ex.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nE, {
                        icon: nc.RedoIcon,
                        label: ev.intl.string((0, y.cX)() ? ex.default.C7jhpn : ex.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nE, {
                        icon: nd.TrashIcon,
                        label: ev.intl.string(ex.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nb.Gz, role: "separator" }),
                    (0, i.jsx)(nE, { icon: nf.XLargeIcon, label: ev.intl.string(ex.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nP = nm.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nR = nm.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nT = nm.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nL(e, t, n) {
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
                    (e.strokeStyle = nT),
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
let nD = { dx: 0, dy: 0 },
    nO = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nq = 1;
function nF(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = en.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = U(s),
        c = (0, eW.Rv)(),
        [d, f] = a.useState(!1);
    a.useEffect(() => {
        if (null != s)
            return () => {
                er(s)?.active === !0 && eo(s);
            };
    }, [s]);
    let m = u?.active === !0 && "pick" === u.tool;
    a.useEffect(() => {
        null != s && m && !o && $(s);
    }, [s, m, o]);
    let h = a.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tF.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, t4.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tF.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (ea(s, h), () => ea(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nG, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function nG(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = ni(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nD),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = nv(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? J[n.markerSize] : "eraser" === n.tool ? ee[n.eraserSize] : null,
        S = "eraser" === y ? null : k.value,
        I = a.useMemo(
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
                                  i(n, `fill="none" stroke="${nR}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nP}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nP}" stroke="${nR}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(C, S),
            [C, S],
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
            a = null == i ? w.present : w.present.map((e) => (e.id === i.id ? W(e, h.dx, h.dy) : e)),
            u = v.current;
        nL(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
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
                id: `mark-${nq++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (V(n, s) && ed(t, { type: "commit", shape: n }), o(null), ef(t));
        }, [t, k, s]),
        R = a.useCallback(() => {
            ((j.current = null), o(null), ef(t));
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
                            l = null == N ? null : Z(N, s),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = Y(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => Y(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (X(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = Y(e.from, n),
                                                                  r = Y(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => X(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = Y(e.from, n),
                                                                  r = Y(e.to, n),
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
                                                              let t = Z(e, n);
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
                        if (!H(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nq++}`,
                                kind: "erase",
                                width: ee[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nq++}`,
                                kind: "marker",
                                color: k.value,
                                width: J[n.markerSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nq++}`,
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
        L = a.useCallback(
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
        $ = a.useCallback(() => {
            p.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), g(nD), ed(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && V(n, s) ? (ed(t, { type: "commit", shape: n }), ef(t)) : _());
        }, [t, s, h, _]),
        D = a.useCallback(() => eu(t), [t]),
        O = a.useCallback(() => ed(t, { type: "undo" }), [t]),
        q = a.useCallback(() => ed(t, { type: "redo" }), [t]),
        F = a.useCallback(() => ed(t, { type: "clear" }), [t]),
        G = a.useRef({ tool: y, selected: N, exit: D, undo: O, redo: q });
    if (
        (a.useLayoutEffect(() => {
            G.current = { tool: y, selected: N, exit: D, undo: O, redo: q };
        }),
        a.useEffect(() => {
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t5.Cw)((0, t5.vq)(e.target, HTMLElement) ? e.target : null) ||
                    null != j.current
                )
                    return;
                let { tool: n, selected: l, exit: r, undo: i, redo: a } = G.current,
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
                    (e.preventDefault(), ed(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nO[s];
                null != u && (e.preventDefault(), ec(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (t7.A.disable(), () => t7.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let U = Math.max(8, s.left - c - 8),
        z = null == N ? null : Z(null == b.current ? N : W(N, h.dx, h.dy), s);
    return (0, t4.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nb.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nb.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: nb.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": ev.intl.string(ex.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : I },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: $,
                            onPointerCancel: $,
                        }),
                        null == z
                            ? null
                            : (0, i.jsxs)("div", {
                                  className: nb.r1,
                                  style: { left: z.x, top: z.y, width: z.width, height: z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nb.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nb.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nb.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nb.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(nn, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: ev.intl.string(ex.default["8gX1lw"]),
                          label: ev.intl.string(ex.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, t8.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nb.ej,
                    style: { left: U, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nM, { projectId: t, state: n, onExit: D, onUndo: O, onRedo: q, onClear: F }),
                }),
            ],
        }),
        document.body,
    );
}
var nU = n(308081),
    nz = n(516521),
    nB = n(683071),
    nK = n(789645),
    nW = n(65593),
    nH = n(218394),
    nV = n(115982),
    nX = n(886540);
function nY(e) {
    return !(0, nX.BL)(e) && !0 !== e.stopRequested;
}
var nZ = n(104317),
    nQ = n(643278),
    nJ = n(566424),
    n0 = n(289873),
    n1 = n(683063),
    n2 = n(140735),
    n3 = n(847374),
    n4 = n(320448),
    n5 = n(138212);
function n7(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, headerButtonProps: s, ...u } = e,
        c = o()(n5.wx, null != n && n5.o5, a),
        d = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(p.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, i.jsxs)("section", {
        className: o()(n5.Nr, r),
        ...u,
        children: [
            null != s
                ? (0, i.jsx)(eA.D, { className: c, ...s, children: d })
                : (0, i.jsx)("header", { className: c, children: d }),
            l,
        ],
    });
}
var n8 = n(148590);
function n6(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function n9(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: s, children: u, ...c } = e,
        d = a.useId(),
        [f, m] = a.useState(!l),
        [h, g] = a.useState(l);
    h !== l && (g(l), m(!l));
    let p = a.useCallback(() => m((e) => !e), []),
        x = f ? n3.ChevronSmallDownIcon : n4.ChevronSmallRightIcon,
        v = null != n || l;
    return (0, i.jsxs)(n7, {
        ...c,
        title: t,
        trailing: v
            ? (0, i.jsxs)("span", {
                  className: n8.ZY,
                  children: [n, l ? (0, i.jsx)(x, { size: "xs", color: "currentColor", className: n8.vg }) : null],
              })
            : void 0,
        headerClassName: o()(l && n8.y6, !f && n8.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [s, (0, i.jsx)("div", { id: d, className: o()(n8.rf, r), hidden: !f, children: u })],
    });
}
var le = n(883646);
let lt = [];
function ln(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: o()(le.xL, {
            [le.Vb]: "in_progress" === t,
            [le.cT]: "completed" === t,
            [le.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return ev.intl.string(ex.default.KvBdun);
                case "in_progress":
                    return ev.intl.string(ex.default["m5G9+S"]);
                case "unfinished":
                    return ev.intl.string(ex.default.lRpwhD);
                default:
                    return ev.intl.string(ex.default.sPGeWi);
            }
        })(t),
        children: [
            (0, i.jsx)(n0.y, {
                type: n0.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: le.Qd,
                itemClassName: le.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: le.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: le.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function ll(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : lt), [n, t]),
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
        className: le.X6,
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
                            className: le.MA,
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
                      className: le.qA,
                      children: `+${x}`,
                  })
                : null,
        ],
    });
}
function lr(e) {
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
            ((t = (r ?? lt).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? lt),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: le.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: o()(le.AS, { [le.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(ln, { status: n }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: le.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: le.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(ll, { agents: c.get(e.id) ?? lt, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: le.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(ln, { status: "pending" }),
                          (0, i.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: le.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: le.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function li(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ev.intl.formatToPlainString(ex.default["P/I+JW"], { completed: u, total: o }),
        d = ev.intl.formatToPlainString(ex.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(n9, {
        title: ev.intl.string(ex.default.RtzECX),
        meta: (0, i.jsx)(n6, { children: c }),
        superseded: s,
        className: le.Nr,
        bodyClassName: le.rf,
        beforeBody: r && !s ? (0, i.jsx)(n2.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(lr, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var la = n(308665),
    ls = n(59678),
    lu = n(903847);
function lo(e) {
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
        [S, I] = a.useState(v);
    (S !== v && (I(v), v ? k(!0) : C(!1)),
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
              className: lu.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: o()(lu.vK, { [lu.ho]: p && d, [lu.ET]: !d }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: o()(lu.Rk, ls.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nJ.A, {
                                        glyph: (0, i.jsx)(la.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(eA.D, {
                                    className: lu.pZ,
                                    onClick: c,
                                    "aria-label": ev.intl.string(ex.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(lu.Rk, ls.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nJ.A, {
                                            glyph: (0, i.jsx)(la.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, i.jsx)(ek.m, {
                                    text: ev.intl.string(ex.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(eA.D, {
                                        className: lu.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": ev.intl.string(ex.default.RtzECX),
                                        children: (0, i.jsx)(nQ.ClipboardListIcon, {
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
                            className: o()(lu.vB, { [lu.pg]: v && A, [lu.ui]: !v }),
                            children: (0, i.jsx)(li, {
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
let lc = new Map(),
    ld = (0, w.D)(() => ({ byMessageKey: {} }));
function lf(e, t) {
    let { [e]: n, ...l } = ld.getState().byMessageKey;
    ld.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lm = n(195880),
    lh = n(287111),
    lg = n(16619);
function lp(e) {
    let t = (0, lg.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lx = n(337232),
    lv = n(890497),
    lb = n(103557),
    lj = n(29073),
    ly = n(590077);
function lw(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        u = (function (e, t, n, l, r) {
            let i = lp(e),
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
                S = n && !m && (k.length > 0 ? "" !== C : o.length > 0),
                I = a.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, lh.RQ)(
                                      e,
                                      (function (e) {
                                          let t = new Map();
                                          for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                          return Array.from(t, (e) => {
                                              let [t, n] = e,
                                                  l = n
                                                      .map((e) =>
                                                          ev.intl.formatToPlainString(ex.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = ev.intl.formatToPlainString(ex.default.jZlNst, { targets: l });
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
                    if (!S) return;
                    if (0 === k.length) return void I(o);
                    (h(!0), p(!1));
                    let l =
                        ((t = tl.Ay.getProject(e)?.name ?? e),
                        (n = ev.intl.formatToPlainString(ex.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lm.m)() }), x.current.set(e.projectId, t)),
                                (0, lx.s)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = k.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...o, ...t.map((e) => ({ target: e, prompt: C }))];
                        if (t.length === k.length || v.current) {
                            n.length > 0 && I(n);
                            return;
                        }
                        (c(n), u(k.filter((e) => !t.includes(e)).map((e) => e.projectId)), h(!1), p(!0));
                    });
                }, [S, I, o, e, k, C]),
                E = a.useCallback(() => {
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
                canSubmit: S,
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
        className: o()(lj.nd, lj.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: lj.wx,
                children: [
                    (0, i.jsx)(p.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lj.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(ty.K, {
                        icon: nK.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": ev.intl.string(ex.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: ly.r,
                children: [
                    0 === c.length
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ev.intl.string(ex.default.TbbzW5),
                          })
                        : (0, i.jsx)(lv.Z, {
                              label: ev.intl.string(ex.default["29gr8j"]),
                              placeholder: ev.intl.string(ex.default.twlOb6),
                              options: c,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...u.targetIds],
                              onSelectionChange: u.setTargetIds,
                              disabled: u.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, i.jsx)(lb.f, {
                        label: ev.intl.string(ex.default.XZNsDA),
                        value: u.prompt,
                        onChange: u.setPrompt,
                        maxLength: 4e3,
                        disabled: u.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: u.failed ? ev.intl.string(ex.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: lj.qr,
                children: (0, i.jsx)("div", {
                    className: lj.zt,
                    children: (0, i.jsx)(x.$, {
                        variant: "primary",
                        size: "sm",
                        text: ev.intl.string(ex.default.gG4j6o),
                        disabled: !u.canSubmit,
                        loading: u.sending,
                        onClick: u.submit,
                    }),
                }),
            }),
        ],
    });
}
var lk = n(47167),
    lA = n(734057),
    lC = n(994500),
    lS = n(360047);
function lI(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lN = n(652215);
function lE(e) {
    return 0 === e.options.length && null == e.input;
}
function l_(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lM(e, t, n) {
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
function lP(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lR(e, t, n, l) {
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
let lT = {
    [lN.rbe.GUILD_TEXT]: "text",
    [lN.rbe.GUILD_VOICE]: "voice",
    [lN.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lN.rbe.GUILD_STAGE_VOICE]: "stage",
    [lN.rbe.GUILD_FORUM]: "forum",
    [lN.rbe.GUILD_MEDIA]: "media",
};
function lL(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lA.A.getChannel(t)?.type) ? void 0 : lT[n];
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
let l$ = { channel: "#", role: "@", user: "@", project: "", server: "" },
    lD = {
        channel: [ex.default["9+dfPT"], ex.default.pGSJqE],
        role: [ex.default["2VkCoD"], ex.default.c8YlX8],
        user: [ex.default.GZIAxl, ex.default["4bptbQ"]],
        project: [ex.default.twlOb6, ex.default.twlOb6],
        server: [ex.default.ZWXDeI, ex.default.ZWXDeI],
    };
function lO(e, t) {
    return ev.intl.string(lD[e][+!!t]);
}
var lq = n(658675),
    lF = n(22231),
    lG = n(123292),
    lU = n(900797),
    lz = n(331322),
    lB = n(771871),
    lK = n(700915),
    lW = n(985965),
    lH = n(831819);
function lV(e) {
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
            className: lH.Nz,
            children: (0, i.jsxs)(lz.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(lK.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(lW.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lH.em,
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
                                                (0, i.jsx)(lG.Q, {
                                                    text: ev.intl.string(ex.default.I5F6YX),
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
                              className: lH.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lB.z, {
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
var lX = n(344587),
    lY = n(155078);
function lZ(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lQ = [];
function lJ(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ev.intl.string(ex.default.ZZ641e)
          : ev.intl.string(1 === e.options.length ? ex.default["2g3gk9"] : ex.default.dkzChE);
}
var l0 = n(762026);
function l1(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function l2(e, t) {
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
var l3 = n(682163),
    l4 = n(300344),
    l5 = n(614733),
    l7 = n(904363),
    l8 = n(950902),
    l6 = n(136722),
    l9 = n(778858),
    re = n(808728),
    rt = n(696451),
    rn = n(71393),
    rl = n(488926),
    rr = n(426035),
    ri = n(246338);
let ra = l6.kg(lN.xBc.VIEW_CHANNEL, lN.xBc.SEND_MESSAGES);
var rs = n(384017);
function ru(e) {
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
        return lL(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rs.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(lv.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(lv.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function ro(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, l4.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [tl.Ay],
                    () => {
                        let e = t ? tl.Ay.getProject(l) : null;
                        return null == e ? null : (0, rr.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || rt.Ay.isMember(r, n) || l9.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [re.A, rt.Ay, rn.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = rn.A.getGuild(r)?.safetyAlertsChannelId,
                            l = re.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, ri.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && rt.Ay.isMember(r, n))
                            return rl.$3({ permission: ra, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? l6.BY;
                        return l6.X8(s, ra) ? null : a;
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
                            o(((e = []), lL("channel", [d.id], () => (0, lk.m1)(d, j.default, lC.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(ru, { ...r, guildId: n, options: s, placeholder: lO("channel", !0 === r.question.multi_select) });
}
function rc(e) {
    let { guildId: t, ...n } = e,
        l = (0, l7.A)(t);
    return (0, i.jsx)(ru, { ...n, guildId: t, options: l, placeholder: lO("role", !0 === n.question.multi_select) });
}
function rd(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, l5.A)(t);
    return (0, i.jsx)(ru, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lO("user", !0 === n.question.multi_select),
    });
}
function rf(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lp(t),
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
    return 0 === s.length ? n : (0, i.jsx)(ru, { ...l, options: s, placeholder: lO("project", !1) });
}
function rm(e) {
    let t = e.target;
    (0, t5.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rh(e) {
    let { fallback: t, ...n } = e,
        l = (0, lg.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(l3.Ay, { guild: e, size: l3.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: rm,
              onMouseUp: rm,
              children: (0, i.jsx)(ru, { ...n, options: r, placeholder: lO("server", !1) }),
          });
}
function rg(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, l8.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(rf, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rh, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(ro, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(rc, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(rd, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rp = n(87221),
    rx = n(26430),
    rv = n(750943),
    rb = n(173936),
    rj = n(95477),
    ry = n(256905),
    rw = n(490707),
    rk = n(800284),
    rA = n(907702);
function rC(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rw._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(rA.Gt, rA.b6),
              children: [
                  (0, i.jsx)(rp.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ev.intl.string(ex.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(rA.Gt, { [rA.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rA.Sl,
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
function rS(e) {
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
        v = ev.intl.formatToPlainString(ex.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: o()(rA.Vs, { [rA.Q9]: s, [rA.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(eA.D, {
                className: o()(rA.Up, { [rA.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": ev.intl.formatToPlainString(ex.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rA.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rC, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, i.jsx)("span", { className: rA.Gt }),
                            (0, i.jsx)("span", {
                                className: rA.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lq.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lB.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rA.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lY.E)(t) : "")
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
                      className: rA.B4,
                      children: (0, i.jsx)(ek.m, {
                          text: ev.intl.string(ex.default.HQEXJM),
                          children: (0, i.jsx)(ty.K, {
                              icon: nd.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: x,
                              disabled: u,
                              "aria-label": ev.intl.string(ex.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: rA.B4,
                        children: (0, i.jsx)(ek.m, {
                            text: ev.intl.string(ex.default["4/eeDD"]),
                            children: (0, i.jsx)(ty.K, {
                                icon: rx.MaximizeIcon,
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
function rI(e) {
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
                      label: ev.intl.string(ex.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = a.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t8.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, ry.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rk.B)(t, n[l].image.attachment_id),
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
        className: rA.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(rA.fF, "gallery" === m ? rA.nV : rA.nM, { [rA.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rS,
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
                                    rS,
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
            (0, i.jsx)(rN, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ev.intl.string(/\bicons?\b/i.test(n.question) ? ex.default.qU4WN6 : ex.default.cbMDDB),
            }),
        ],
    });
}
function rN(e) {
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
        className: rA.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rA.QJ,
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rv.ImagePlusIcon,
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
                              icon: rb.LinkIcon,
                              text: ev.intl.string(ex.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rA.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lh.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: rA.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rA.Hs,
                              children: (0, i.jsx)(rj.k, {
                                  label: ev.intl.string(ex.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: ev.intl.string(ex.default.AVhvn8),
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
                              className: rA.gd,
                              children: [
                                  (0, i.jsx)(x.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ev.intl.string(ex.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(lG.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: ev.intl.string(ex.default.eXZL4X),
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
function rE(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(eA.D, {
        className: o()(rs.uK, { [rs.ue]: l, [rs.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": ev.intl.formatToPlainString(d ? ex.default["2p6UFz"] : ex.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, i.jsx)("span", { className: rs.dy, children: (0, i.jsx)(lq.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: rs.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: rs.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: rs.l8,
                        children: (0, i.jsx)(p.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rs.ed,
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
                      className: rs.rM,
                      children: ev.intl.string(ex.default.zku6r1),
                  })
                : null,
        ],
    });
}
function r_(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lZ(n)
        ? (0, i.jsx)(rI, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rE,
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
let rM = [],
    rP = [];
function rR(e) {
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
        f = !0 === n.multi_select ? ev.intl.string(ex.default.tE8qbz) : lJ(n);
    return (0, i.jsxs)("div", {
        className: o()(rs.Ge, rs.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rs.aK,
                      children: f,
                  }),
            (0, i.jsx)(r_, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: l2(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lZ(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: rs.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rs.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lF.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(rs.Pu, rs.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: rs.$0,
                      children: (0, i.jsx)(lG.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: ev.intl.string(ex.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function rT(e) {
    var t;
    let {
            projectId: n,
            clarification: l,
            onSubmit: r,
            onDismiss: s,
            submitText: u,
            onBack: d,
            backText: f,
            hideSubmit: m = !1,
            headingLines: h = 5,
        } = e,
        [g, v] = a.useState({}),
        [b, j] = a.useState({}),
        [y, w] = a.useState({}),
        [k, A] = a.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [C, S] = a.useState({}),
        { builds: I, linkFor: N } = (function (e, t, n) {
            let l = a.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lI(e, t, n[t.id] ?? []);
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
                                let l = await (0, lS.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [tl.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, tl.Ay.getProject(e)])),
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
                                callerHasPreview: null == h || (0, e2._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = s[a.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: d[a.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, l0.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, l0.Bw)(g, p),
                            value: p,
                            aria: (0, l0.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [a.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, k),
        [E, _] = a.useState(!1),
        [M, P] = a.useState(0),
        [R, T] = a.useState(null),
        [L, $] = a.useState(null),
        [D, O] = a.useState(null),
        [q, F] = a.useState(!1),
        G = a.useRef(null),
        [U, z] = a.useState(null),
        B = a.useRef(null),
        K = a.useRef(0),
        W = null == r,
        H = l.questions.length,
        V = Math.min(M, H - 1),
        X = l.questions[V],
        [Y, Z] = a.useState({ id: X.id, expanded: !1 }),
        Q = Y.id === X.id && Y.expanded,
        [J, ee] = a.useState(null),
        et = b[X.id] ?? "",
        en = !0 === X.multi_select,
        el = lZ(X),
        er = en ? ev.intl.string(ex.default.tE8qbz) : lJ(X),
        ei = en
            ? (y[X.id] ?? rM)
            : ((t = g[X.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lQ),
        ea = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = ev.intl.string(ex.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : l1(t[e.id])),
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
                        if (u) return l2(h, f(a));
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
                                    null != l && (0, t8.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t8.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !l1(e[d])) return e;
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
                                                error: { source: "upload", text: ev.intl.string(ex.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, t8.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : ev.intl.string(ex.default.l79PMc),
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
        })(n, g, v),
        es = ea.imageFor(X.id),
        eu = ea.selectedFor(X),
        { text: eo, phase: ec } = (0, lX.Q)(X.question),
        ed = eo === X.question,
        ef = ed && J?.id === X.id && J.truncated;
    a.useLayoutEffect(() => {
        if (null == U || Q || !ed) return;
        function e() {
            if (null == U) return;
            let e = U.scrollHeight > U.clientHeight + 1;
            ee((t) => (t?.id === X.id && t.truncated === e ? t : { id: X.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(U), () => t.disconnect());
    }, [ed, U, X.id, Q]);
    let em = ev.intl.string(Q ? ev.t.iTcuma : ev.t.dcl9MQ),
        eh = a.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = lP(t, n);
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
                                              let r = lI(e, t, [n]);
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
                                              return (0, lS.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, I, r);
            },
            [l, I, r, n],
        ),
        eg = a.useCallback(
            (e, t) => {
                K.current += 1;
                let n = K.current;
                (T({ direction: t, moves: n }),
                    $({ question: X, draft: et, selected: ei, ownImage: es, ownSelected: eu, direction: t, moves: n }),
                    F(!0),
                    P(e));
            },
            [et, es, eu, X, ei],
        ),
        ep = a.useCallback(() => {
            let e = G.current,
                t = B.current;
            null != e && null != t && O({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    a.useLayoutEffect(() => {
        let e = G.current,
            t = B.current;
        if (null == e || null == t) return;
        ep();
        let n = new ResizeObserver(ep);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ep]);
    let eb = R?.moves;
    a.useEffect(() => {
        if (null == eb) return;
        let e = setTimeout(() => $(null), 400),
            t = setTimeout(() => F(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [eb]);
    let ej = a.useCallback(
            (e) => {
                let t = lM(l, e, V);
                null == t ? eh(e) : eg(t, t < V ? "back" : "forward");
            },
            [l, V, eh, eg],
        ),
        ey = a.useCallback(
            (e) => {
                if (W) return;
                let t = { ...g, [X.id]: e };
                (v(t), ej(t));
            },
            [ej, g, W, X.id],
        ),
        ew = a.useCallback(() => {
            W || 0 === V || eg(V - 1, "back");
        }, [W, V, eg]),
        eC = 0 !== V || W ? void 0 : d,
        eS = (V > 0 && !W) || null != eC,
        eI = a.useCallback(
            (e) => {
                j((e) => ({ ...e, [X.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                el ? W || v((e) => ({ ...e, [X.id]: t })) : ey(t);
            },
            [W, el, X.id, ey],
        ),
        eN = a.useCallback(() => {
            (j((e) => ({ ...e, [X.id]: "" })), ey({ kind: "custom", text: ev.intl.string(ex.default.zxSq2q) }));
        }, [X.id, ey]),
        { multiPartFor: eE } = ea,
        e_ = a.useMemo(() => (en ? lR(X, ei, et, eE(X)) : null), [et, en, eE, X, ei]),
        eM = k[X.id] ?? rP,
        eP = N(X.id),
        eR = a.useMemo(() => {
            var e, t;
            let n;
            return null != X.input
                ? ((e = X.input),
                  (t = C[X.id]),
                  (n = et.trim()),
                  {
                      kind: "entities",
                      entities: eM,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...eM.map((t) => (t.name.startsWith(l$[e]) ? t.name : `${l$[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [et, C, eM, X.id, X.input]),
        eT = a.useCallback(
            (e, t) => {
                (A((t) => ({ ...t, [X.id]: e })), S((e) => ({ ...e, [X.id]: t })));
            },
            [X.id],
        ),
        eL = a.useCallback(() => _(!0), []),
        e$ = a.useCallback(() => _(!1), []),
        eD = ea.controlsFor(X, W),
        eO = a.useMemo(() => {
            var e;
            let t;
            return (
                (e = g[X.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: ev.intl.string(ex.default.wTsP5l) };
                    let n = e.options.find((e) => {
                        let { id: n } = e;
                        return t.optionIds.includes(n);
                    });
                    return null != n ? { kind: "option", optionId: n.id, text: n.label } : null;
                })(X, e))
                    ? null
                    : "" === et.trim()
                      ? e?.kind === "multi"
                          ? t
                          : null
                      : "option" === t.kind
                        ? lR(X, [t.optionId], et)
                        : lR(X, [], et, t)
            );
        }, [g, et, X]),
        eq = a.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eR, e_ ?? eO, et),
            [et, e_, eO, eR],
        ),
        eF = a.useCallback(() => {
            null != eq && ey(eq);
        }, [eq, ey]),
        [eG, eU] = a.useState(!1),
        [ez, eB] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eU(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eK = a.useCallback(() => {
            null != s && (eB(!0), setTimeout(s, 150));
        }, [s]),
        eW = eq ?? (null == eR && null == e_ ? (g[X.id] ?? null) : null),
        eH = a.useMemo(
            () =>
                null == eW
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == lM(e, r, n) && "" === lP(e, r) ? null : r;
                      })(l, g, V)
                    : null,
            [g, l, V, eW],
        ),
        eV = null != eH,
        eX = (null != eW || eV) && !W,
        eY = V === H - 1,
        eZ = a.useCallback(() => {
            W || (null != eW ? ey(eW) : null != eH && (v(eH), ej(eH)));
        }, [ej, W, eW, ey, eH]),
        eQ = a.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t5.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t5.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t5.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && eS
                            ? (e.preventDefault(), (eC ?? ew)())
                            : "ArrowRight" === e.key && eX && (e.preventDefault(), eZ())));
            },
            [eC, eS, eX, ew, eZ],
        ),
        eJ =
            el && !0 !== X.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: rs.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rs.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lF.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(t9.y, {
                              value: et,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  j((e) => ({ ...e, [X.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eF());
                              },
                              placeholder: ev.intl.string(lE(X) ? ex.default.yLN1x6 : ex.default["tOC+tn"]),
                              "aria-label": ev.intl.formatToPlainString(ex.default["4JeYPB"], { question: X.question }),
                              disabled: W,
                              rows: 1,
                              className: rs.Pu,
                              "data-conjure-clarification-other": X.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(rs.$O, { [rs.fI]: eG && !ez, [rs.Oh]: ez }),
        role: "dialog",
        "aria-label": X.question,
        "data-conjure-clarification": l.id,
        "data-state": W ? "inert" : "open",
        "data-question-expanded": Q ? "true" : void 0,
        "data-picker-open": E && !q ? "true" : void 0,
        "data-step": V,
        tabIndex: -1,
        onKeyDown: eQ,
        children: [
            (0, i.jsxs)("div", {
                className: rs.rf,
                style: null == D ? void 0 : { height: D.heading + D.rows },
                "data-moving": q ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: G,
                        className: rs.wx,
                        children: [
                            (0, i.jsx)(p.E, {
                                ref: z,
                                tag: "span",
                                id: `${X.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: Q ? void 0 : h,
                                className: o()(lj.TK, rs.R_, { [rs.TB]: "exit" === ec, [rs.JU]: "enter" === ec }),
                                children: eo,
                            }),
                            ef || Q
                                ? (0, i.jsx)("div", {
                                      className: lj.Q7,
                                      children: (0, i.jsx)(ek.m, {
                                          text: em,
                                          children: (0, i.jsx)(ty.K, {
                                              icon: Q ? lU.ChevronSmallUpIcon : n3.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => Z({ id: X.id, expanded: !Q }),
                                              "aria-label": em,
                                              "aria-controls": `${X.id}-label`,
                                              "aria-expanded": Q,
                                          }),
                                      }),
                                  })
                                : null,
                            null == s
                                ? null
                                : (0, i.jsx)(eA.D, {
                                      className: o()(lj.gb, lj.Q7),
                                      onClick: eK,
                                      "aria-label": ev.intl.string(ex.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(nK.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: rs.Cg,
                        style: null == D ? void 0 : { insetBlockStart: D.heading },
                        children: (0, i.jsxs)("div", {
                            className: rs.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: B,
                                    className: rs.Ge,
                                    role: "group",
                                    "aria-labelledby": `${X.id}-label`,
                                    "data-direction": R?.direction,
                                    "data-parity": null == R ? void 0 : R.moves % 2,
                                    children: [
                                        null == er
                                            ? null
                                            : (0, i.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rs.aK,
                                                  children: er,
                                              }),
                                        (0, i.jsx)(r_, {
                                            projectId: n,
                                            question: X,
                                            selected: ei,
                                            disabled: W,
                                            onPick: (e) =>
                                                en
                                                    ? w((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [X.id]:
                                                                  ((n = t[X.id] ?? rM),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  X.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : eI(e),
                                            own: eD,
                                        }),
                                        null != X.input
                                            ? (0, i.jsx)(rg, {
                                                  projectId: n,
                                                  question: X,
                                                  value: eM,
                                                  disabled: W,
                                                  onChange: eT,
                                                  onFocus: eL,
                                                  onBlur: e$,
                                                  fallback: l_(X) ? null : eJ,
                                              })
                                            : null,
                                        null != eP ? (0, i.jsx)(lV, { link: eP, disabled: W }) : null,
                                        null != X.note
                                            ? (0, i.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rs.aK,
                                                  children: X.note,
                                              })
                                            : null,
                                        l_(X) ? eJ : null,
                                        !0 === X.upload
                                            ? (0, i.jsx)("div", {
                                                  className: rs.$0,
                                                  children: (0, i.jsx)(lG.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: ev.intl.string(ex.default.zxSq2q),
                                                      disabled: W,
                                                      onClick: eN,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == L
                                    ? null
                                    : (0, i.jsx)(
                                          rR,
                                          {
                                              projectId: n,
                                              question: L.question,
                                              draft: L.draft,
                                              selected: L.selected,
                                              ownImage: L.ownImage,
                                              ownSelected: L.ownSelected,
                                              direction: L.direction,
                                              disabled: W,
                                          },
                                          L.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            H > 1 || en || el || null != X.input || null != d || !0 === X.optional || lE(X)
                ? (0, i.jsxs)("div", {
                      className: lj.qr,
                      children: [
                          (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  H > 1
                                      ? ev.intl.formatToPlainString(ex.default.yzYUjq, { index: V + 1, total: H })
                                      : null,
                          }),
                          (0, i.jsxs)("div", {
                              className: lj.zt,
                              children: [
                                  eS
                                      ? (0, i.jsx)(lG.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: f ?? ev.intl.string(ex.default.Pk5lfA),
                                            onClick: eC ?? ew,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  m
                                      ? null
                                      : (0, i.jsx)(x.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: eY
                                                ? (u ?? ev.intl.string(ev.t.geKm7t))
                                                : ev.intl.string(eV ? ex.default.ZcrbKz : ex.default.w1nRmT),
                                            disabled: !eX,
                                            onClick: eZ,
                                            "data-conjure-clarification-next": !0,
                                            "data-submits": eY ? "true" : void 0,
                                        }),
                              ],
                          }),
                      ],
                  })
                : null,
        ],
    });
}
var rL = n(557744),
    r$ = n(223347),
    rD = n(611599);
n(205816);
var rO = n(155718),
    rq = n(886094);
function rF(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let rG = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function rU(e) {
    let t = Object.hasOwn(rG, e) ? rG[e] : e;
    return Object.hasOwn(lN.xBc, t) ? lN.xBc[t] : null;
}
function rz(e) {
    return e.type === rO.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === rO.kc.USER || e.type === rO.kc.MESSAGE
          ? ""
          : "/";
}
let rB = new rD.Vy("allowConjurePlanPermissions");
async function rK(e, t) {
    let n = (function (e, t) {
        let n = t.bot_permissions ?? [],
            l = tl.Ay.getProject(e),
            r = l?.guild_id == null ? null : rn.A.getGuild(l.guild_id),
            i = tl.Ay.getIntegrationStatus(e);
        if (0 === n.length || null == l || null == r || !(0, tr.Qq)(i)) return null;
        let a = l6.WQ(l6.iu(i?.approved_bot_permissions ?? "0"), l6.iu(i?.pending_bot_permissions ?? "0")),
            s = n.reduce((e, t) => {
                let n = rU(t);
                return null == n || l6.aI(n, lN.xBc.ADMINISTRATOR) || l6.X8(a, n) ? e : l6.WQ(e, n);
            }, l6.BY);
        return l6.aI(s, l6.BY) ? null : (0, rr.sD)(l, r, s.toString());
    })(e, t);
    if (null != n)
        try {
            await (0, tG.rj)(e, n);
        } catch (e) {
            rB.warn("Could not allow the plan permissions", e);
        }
}
var rW = n(890698),
    rH = n(27232),
    rV = n(505930);
let rX = [1, 2, 3, 4, 5];
n(786986);
var rY = n(693654);
function rZ(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rY.zm,
        children: [
            (0, i.jsx)(p.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, rW.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rY.uf,
                children: rX.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rH.StarIcon : rV.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rY.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rY.hF,
                                    "aria-label": (0, rW.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rY.d4, { [rY.cO]: a }),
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
function rQ(e) {
    let { pending: t } = e,
        n = (0, rW.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rY.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rY.X8,
                children: (0, i.jsx)(ek.m, {
                    text: ev.intl.string(ev.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(ty.K, {
                        "aria-label": ev.intl.string(ev.t.WAI6xu),
                        icon: nK.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(lz.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(lz.B, {
                        gap: 4,
                        className: rY.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: ev.intl.string(ex.default.GVLtfq),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ev.intl.string(ex.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(lz.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rZ,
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
                                children: ev.intl.string(ex.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lb.f, {
                        label: ev.intl.string(ex.default.d28g0o),
                        placeholder: ev.intl.string(ex.default.EBB7lL),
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
                    (0, i.jsx)(lz.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(x.$, {
                            variant: "primary",
                            size: "sm",
                            text: ev.intl.string(ex.default.CYQood),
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
var rJ = n(894443),
    r0 = n(525530),
    r1 = n(564963),
    r2 = n(442331),
    r3 = n(513425);
function r4(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ev.intl.string(ex.default.F2yVHg) };
}
var r5 = n(512976),
    r7 = n(661095);
let r8 = new Set(),
    r6 = new Set();
function r9(e) {
    return (
        r6.add(e),
        () => {
            r6.delete(e);
        }
    );
}
function ie(e) {
    if (!r8.has(e)) for (let t of ((r8 = new Set([...r8, e])), r6)) t();
}
function it() {
    return a.useSyncExternalStore(r9, () => r8);
}
function il(e) {
    if ("assistant" !== e.role) return null;
    let t = r4(e.projectEvent);
    return null != t ? t : (0, nX.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ir(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? il(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ii(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ev.intl.string(ex.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != il(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let ia = [];
function is(e, t, n) {
    let l = it(),
        r = (0, c.bG)([r3.A], () => null != n && ii(n, r3.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([r3.A], () => null != n && ir(r3.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [r2.A, lA.A],
            () => {
                var n;
                let l = r2.A.getSettings(e);
                return null == t || null == l
                    ? ia
                    : ((n = (e) => lA.A.getChannel(e)?.name ?? null),
                      (0, r5.f8)(t, l).flatMap((e) => {
                          let t = (0, r5.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: ev.intl.formatToPlainString(ex.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? ev.intl.string(ex.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return ev.intl.string(
                                                                      !0 === t
                                                                          ? ex.default.nXtpn3
                                                                          : ex.default["0vfaMW"],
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
                                                                              : ev.intl.string(ex.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? ev.intl.string(ex.default.nEv677)
                                                                      : ev.intl.string(ex.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return ev.intl.string(ex.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, r7.MQ)(l, t.def), n),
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
function iu(e, t) {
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
            let l = (0, r5.f8)(e, t);
            return l.length > 0 && 0 === (0, r5.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, r5.xn)(n, t),
        needed: (0, r5.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let io = new Set();
function ic(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eW.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tZ.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => ie(a) : void 0,
    });
}
var id = n(694264);
function im(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => ic(t, n.form), [n, t]),
        s = ev.intl.string(ex.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: id.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: id.P,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: ev.intl.formatToPlainString(ex.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(x.$, { variant: "primary", size: "sm", text: ev.intl.string(ex.default.OCzOAI), onClick: r }),
            (0, i.jsx)(ek.m, {
                text: ev.intl.string(ex.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(ty.K, {
                    "aria-label": ev.intl.string(ex.default["920tul"]),
                    icon: nK.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var ih = n(975571),
    ig = n(427123);
let ip = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var ix = n(874421),
    iv = n(932111),
    ib = n(940874),
    ij = n(404373),
    iy = n(89222);
function iw(e) {
    return "" !== iy.A.getDraft(e).trim();
}
var ik = n(29080);
function iA(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nV.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nV.Lf)(r) }),
    };
}
var iC = n(62617),
    iS = n(182368);
let iI = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    iN = {
        snail: () => ex.default.ABeVsS,
        goat: () => ex.default.dhXay8,
        frog: () => ex.default.SHeweG,
        bunny: () => ex.default.FytFE1,
        cat: () => ex.default["5c+sHs"],
        caterpillar: () => ex.default["/FYcne"],
        butterfly: () => ex.default["Ib/AxK"],
        dog: () => ex.default.zDjBR1,
        spider: () => ex.default["6sxyrN"],
        bee: () => ex.default.cVtefg,
        bot: () => ex.default.MjCw0v,
    },
    iE = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, iC.Z)(),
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
                        () => (0, iC.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, iC.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: iS.u, tint: "var(--illo-purple-40)" },
    };
function i_(e) {
    return { ...iE[e], name: ev.intl.string(iN[e]()) };
}
function iM(e) {
    return iI.includes(e) ? i_(e) : void 0;
}
function iP(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % iI.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, iI[(t + n) % iI.length]);
            }),
            l
        );
    })(e))
        t.set(n, i_(l));
    return t;
}
var iR = n(615839);
function iT(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ev.intl.string(ex.default.KcFvbo);
}
var iL = n(60160),
    i$ = n(101147);
function iD(e) {
    let t = (0, nV.SY)(e.steps);
    return null != t ? (0, nV.WQ)(t) : iT(e.task);
}
function iO(e) {
    let t = iP(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? iM(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: iT(e.task),
                      todoId: e.task.todoId,
                      line: iD(e),
                  },
              ];
    });
}
function iq(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nV.SY)(n.steps),
        d = o
            ? iD(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(iT(e));
                  switch (e.status) {
                      case "failed":
                          return ev.intl.formatToPlainString(ex.default.YrVgOf, { task: t });
                      case "cancelled":
                          return ev.intl.formatToPlainString(ex.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return ev.intl.formatToPlainString(ex.default["++9woZ"], {
                                  task: t,
                                  duration: (0, iR.MB)(e.durationMs),
                              });
                          return ev.intl.formatToPlainString(ex.default.nmI9Uh, { task: t });
                      default:
                          return ev.intl.formatToPlainString(ex.default.nmI9Uh, { task: t });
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
                                    className: ls.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(
                                            i$.A,
                                            { projectId: t, node: e, presentation: "detail", active: o && e === c },
                                            e.id,
                                        ),
                                    ),
                                })
                              : null,
                          u.detail.map((e, t) =>
                              (0, i.jsx)(
                                  "div",
                                  {
                                      className: ls.iq,
                                      children: (0, i.jsx)(iL.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nJ.A, {
        glyph: (0, i.jsx)(n1.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: iT(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: ls.nC,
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
var iF = n(998445),
    iG = n(643210),
    iU = n(648127),
    iz = n(372795),
    iB = n(163897);
let iK = "conjure-browser-viewer";
function iW(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [iG.A],
            () =>
                n.flatMap((e) => {
                    let n = iG.A.getTab(t, e);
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
        className: iB.kR,
        "aria-label": ev.intl.string(ex.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(iH, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iH(e) {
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
        c = (0, eW.Ry)(iK),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iU.i)(l.session);
    return (0, i.jsxs)(eA.D, {
        innerRef: s,
        className: o()(iB.Nr, h && iB.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eW.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iK },
                )
            );
        },
        "aria-label": ev.intl.formatToPlainString(ex.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: iB.Gt,
                children: [
                    (0, i.jsx)(iz.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: iB.Ji,
                        "aria-label": ev.intl.formatToPlainString(ex.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: iB.qf,
                              children: (0, i.jsx)(iF.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: iB.HS,
                              children: (0, i.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: ev.intl.string(ex.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: iB.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(iB.W9, h && iB.oM) }),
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
var iV = n(268409);
let iX = new WeakMap(),
    iY = new WeakMap();
function iZ(e) {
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
            [r3.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iX.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iY.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iY.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iX.set(e, n), n);
                })(r3.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iV.h, children: (0, i.jsx)(iW, { projectId: t, sessionIds: u }) });
}
var iQ = n(469393);
function iJ(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eH.lG)(t.authored_at);
    return (0, i.jsx)(n7, {
        title: ev.intl.string(ex.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: iQ.r,
            children: [
                (0, i.jsxs)("div", {
                    className: iQ.z,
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
                          text: ev.intl.string(ex.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var i0 = n(288610),
    i1 = n(493490),
    i2 = n(17742);
let i3 = [];
function i4(e) {
    let t = (0, c.bG)([i1.A], () => (null != e ? i1.A.getCaptures(e) : i3)),
        n = (0, c.bG)([i1.A], () => (null != e ? i1.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, i2._F)(e, n);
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
var i5 = n(714917),
    i7 = n(463660),
    i8 = n(970211);
function i6(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([i5.A], () => (null != e ? i5.A.getBackground(e) : null)),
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
                                r = await (0, i7.Mg)(e, l);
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
        u = i4(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: i8.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(i8.LO, { [i8.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function i9(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let ae = ["command", "user_command", "message_command", "message"],
    at = new Set([rO.kc.CHAT, rO.kc.USER, rO.kc.MESSAGE]);
function an(e) {
    return e.type ?? rO.kc.CHAT;
}
function al(e) {
    return at.has(an(e));
}
function ar(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function ai(e, t) {
    let n = ae.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !ar(e)), ...n.filter(ar)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || ar(r) || l.push(r);
    }
    return ae.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function aa(e, t, n) {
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
    let s = e.commands.filter(al).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (an(e)) {
                    case rO.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case rO.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(ar),
        o = i.length > 0 ? ai([...i, ...u], !0) : ai("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var as = n(377941),
    au = n.n(as);
let ao = {
        [e2.q7.APP_CHANNEL]: ex.default["3/aHX6"],
        [e2.q7.VOICE_CHANNEL]: ex.default["3/aHX6"],
        [e2.q7.ACTIVITY]: ex.default["3/aHX6"],
        [e2.q7.OVERLAY]: ex.default["rPpf5/"],
        [e2.q7.PROFILE_WIDGET]: null,
        [e2.q7.AUTOMOD]: null,
        [e2.q7.BOT]: null,
        [e2.q7.APPLICATION_COMMANDS]: null,
    },
    ac = [e2.q7.ACTIVITY, e2.q7.APP_CHANNEL, e2.q7.VOICE_CHANNEL, e2.q7.OVERLAY];
function ad(e) {
    return ac.find((t) => i9(e, t)) ?? null;
}
let af = 1920 / 1018;
function am(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let ah = am(24, 1018),
    ag = am(24, 1920);
function ap(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var ax = n(90947),
    av = (((l = {}).IMAGE = "image"), l),
    ab = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    aj = n(773669);
let ay = [],
    aw = {},
    ak = {};
function aA(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function aC(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: av.IMAGE,
        visibility: ab.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var aS = n(127258),
    aI = n(803306),
    aN = n(587895),
    aE = n(432005),
    a_ = n(963852),
    aM = n(95701),
    aP = n(619019);
let aR = new aM.nA({ id: "1337", guild_id: "1337", type: lN.rbe.GUILD_TEXT, name: "preview" });
function aT(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([j.default], () => j.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, aI.nj)(new aP.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let aL = /^@\S+/;
var a$ = n(775602);
let aD = [ex.default["3eTjcV"], ex.default.l3j5nS];
var aO = n(486020),
    aq = n(46054),
    aF = n(200700);
let aG = {
        alert: { label: () => ev.intl.string(ex.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ev.intl.string(ex.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ev.intl.string(ex.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ev.intl.string(ex.default.RGzFNK), blockedStyle: !1 },
    },
    aU = {
        blocked: { label: () => ev.intl.string(ex.default.YdnZ8q), tone: "red" },
        alert: { label: () => ev.intl.string(ex.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ev.intl.string(ex.default.RGzFNK), tone: "green" },
    },
    az = ["blocked", "alert", "allowed"],
    aB = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aK(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ev.intl.formatToPlainString(ev.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aF.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? ev.intl.formatToPlainString(ev.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? ev.intl.formatToPlainString(ev.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? ev.intl.formatToPlainString(ev.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? ev.intl.formatToPlainString(ev.t.opVZ9q, { mins: n / 60 })
                                      : ev.intl.formatToPlainString(ev.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var aW = n(984097),
    aH = n(13673);
let aV = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aX(e) {
    let { example: t } = e,
        n = aK(t);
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
let aY = ["glazedgamer", "sprinkles", "donutking"];
function aZ(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = aG[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(aW.nM, { [o()(aW.HV, aH.DX)]: s }),
        children: [
            (0, i.jsx)(n2.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: aW.my,
                children: (0, i.jsx)(eC.eu, {
                    src: (0, aO.AE)(void 0, void 0),
                    size: ew._3.SIZE_24,
                    "aria-label": ev.intl.string(ex.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: aW.fw,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aq.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(aX, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aQ(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = aU[t.section],
        s = new Set(t.examples.map(aK)),
        u = 1 === s.size ? t.examples.map(aK)[0] : null;
    return (0, i.jsxs)("div", {
        className: aW.UO,
        children: [
            (0, i.jsxs)("div", {
                className: aW.RZ,
                children: [
                    (0, i.jsx)(p.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aV[r.tone],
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
                                      className: aW.IQ,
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
                className: aW.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(aZ, { example: e, username: aY[(n + t) % aY.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aJ(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            az
                .map((e) => ({ section: e, examples: t.filter((t) => aB[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: aW.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: aW.hk,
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
                    aQ,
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
var a0 = n(276293),
    a1 = n(460905),
    a2 = n(110384),
    a3 = n(365199),
    a4 = n(633018),
    a5 = n(763754),
    a7 = n(267508),
    a8 = n(194085),
    a6 = n(20851),
    a9 = n(692508),
    se = n(798819);
function st(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(se.item, se.labelContainer, se.colorDefault, {
            [se.focused]: !0 === t.highlighted,
            [se.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: se.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: se.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(se.label, a9.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: se.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: se.icon }),
                  })
                : null,
        ],
    });
}
function sn(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, a9.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ev.intl.string(ev.t["5IEsGx"]), icon: a2.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ev.intl.string(ev.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(se.menu, a9.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: se.scroller,
            children: [
                (0, i.jsx)(st, { item: s }),
                (0, i.jsx)("div", { className: se.separator }),
                (0, i.jsx)(st, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sl() {}
function sr(e) {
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
        (n = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(x))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([aN.A], () => aN.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ev.intl.string(ex.default.JEYq8M)),
        (u = (0, c.bG)([j.default], () => (null != l ? j.default.getUser(l) : void 0), [l])),
        (f = aT("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = aT("31338", ev.intl.string(ex.default["9iAOsw"]), { discriminator: "0003" })),
        (g = aT("31339", (0, eN.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, aE.rh)({
                                          ...(0, a_.Ay)({
                                              channelId: aR.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lN.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: lN.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: aS.G.APPLICATION_COMMAND,
                                                        user: (0, a_.Vi)(s),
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
                                              messageType: lN.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lN.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(aL, `<@${a.id}>`)), s),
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
                                  targetMessage: ev.intl.string(ex.default["y+QYes"]),
                                  memberMessage: ev.intl.string(ex.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = aR.name;
    return (0, i.jsxs)("div", {
        className: a9.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: a9.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(a0.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(a9.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? a9.Rz : void 0,
                            children: [
                                (0, i.jsx)(a6.A, {
                                    message: n,
                                    channel: aR,
                                    author: (0, a5.FT)(n.author, aR),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (y ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(a7.A, { message: n, channel: aR }) : void 0,
                                    usernameClassName: r?.target === "user" ? a9.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: a9.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(a8.Ay, {
                                              children: [
                                                  (0, i.jsx)(a8.qv, {
                                                      label: ev.intl.string(ev.t.lfIHs4),
                                                      icon: a1.ReactionIcon,
                                                      onClick: sl,
                                                  }),
                                                  (0, i.jsx)(a8.qv, {
                                                      label: ev.intl.string(ev.t["5IEsGx"]),
                                                      icon: a2.ArrowAngleLeftUpIcon,
                                                      onClick: sl,
                                                  }),
                                                  (0, i.jsx)(a8.qv, {
                                                      label: ev.intl.string(ev.t["UKOtz+"]),
                                                      icon: a3.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sl,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? a9.ET : a9.je,
                                          inert: !0,
                                          children: (0, i.jsx)(sn, {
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
                className: a9.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(a4.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: ev.intl.formatToPlainString(ev.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var si = n(332173);
function sa(e) {
    let { name: t } = e;
    return (0, i.jsxs)(si.A, { children: ["/", t] });
}
function ss(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(au());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(sa, { name: e.name }, e.start) : e.text));
}
n(827669);
var su = n(757789),
    so = n(26137),
    sc = n(231483),
    sd = n(558393);
let sf = { frame: ex.default.Z2bt4u, bot: ex.default.EbvC13, commands: ex.default.EbvC13, automod: ex.default.tiMvei },
    sm = {
        user_widget: { server: ex.default.VlI3et, personal: ex.default.njJ4YL },
        overlay_widget: { server: ex.default.nUcjJ1, personal: ex.default.RDpKqP },
    };
function sh(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sg = n(573634);
let sp = {
    frame: tI.GameControllerIcon,
    overlay_widget: su.WindowTopIcon,
    user_widget: so.UserCircleIcon,
    bot: tN.RobotIcon,
    commands: tN.RobotIcon,
    automod: sc.ShieldIcon,
};
function sx(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(sg.e7, l),
        children: [(0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sv(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: sg.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: sg.jw,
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
function sb(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: sg.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(sg.Vo, sg.G),
                children: (0, i.jsx)(tk.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: sg.aV,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sj(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: sg.wZ,
        children: t.map((e, t) => {
            let n = rz(e),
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
                                ? (0, i.jsx)(sa, { name: e.name })
                                : (0, i.jsx)(si.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sy(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: sg.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: sg.Aw,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(ss, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sw(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = sh(t) ? tk.AppsIcon : sp[t.kind],
        o = (function (e, t) {
            if (sh(e)) return ev.intl.string(ex.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sm[e.kind];
                return ev.intl.string(t ? n.server : n.personal);
            }
            return ev.intl.string(sf[e.kind]);
        })(t, n),
        c = n && t.kind in sm ? ev.intl.string(ex.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: sg.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: sg.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: sg.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(p.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: sg.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(ss, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sy, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: sg.PG, children: a }) : null,
        ],
    });
}
function sk(e) {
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
                                let n = t.map(au()).join("|");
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
        className: sg.aN,
        children: [
            (0, i.jsxs)("div", {
                className: sg.Lv,
                children: [(0, i.jsx)(g.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: sg.yF, role: "separator" }),
                            (0, i.jsx)(sw, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? sd.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ex.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = rU(e)) ? (0, rq.A)(t, r) : rF(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ex.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: rF,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: ev.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, i.jsx)(
                                                      sx,
                                                      { caption: n, children: (0, i.jsx)(sv, { labels: l }) },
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
                                                        let n = ev.intl.string(ex.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(e2.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: te(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(e2.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(e2.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                sx,
                                                                {
                                                                    className: sg.Iw,
                                                                    caption: ev.intl.formatToPlainString(
                                                                        ex.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: sg.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sb,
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
                                                            ? [ev.intl.string(ex.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [ev.intl.string(ex.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, i.jsx)(
                                                                    sx,
                                                                    {
                                                                        caption: ev.intl.string(ex.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sv, { labels: r }),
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
                                                              sx,
                                                              {
                                                                  caption: ev.intl.string(ev.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sj, { commands: e.commands }),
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
var sA = n(633075),
    sC = n(591410),
    sS = n(27399);
function sI(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        r = a.useMemo(() => new sA.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sS.H,
              children: (0, i.jsx)(sC.A, {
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
var sN = n(443863);
function sE(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: am(a.width * t, 1920), height: am(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(i6, { projectId: n }),
            (0, i.jsx)("div", {
                className: sN.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": ah,
                    "--custom-conjure-plan-overlay-widget-end": ag,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sN.M7, onError: s }),
            }),
        ],
    });
}
function s_(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t8.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, ry.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rk.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sM(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sP(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sM(50);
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
            className: o()(sN.nj, sN.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(af) },
            children: (0, i.jsx)(sE, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sR(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rw._)(t, r);
    return s
        ? null
        : (0, i.jsx)(eA.D, {
              className: sN.xX,
              onClick: () => s_(t, [{ id: r, alt: l }], 0),
              "aria-label": ev.intl.string(ex.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sN.sN, onError: u }),
          });
}
function sT(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rw._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: x,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([a$.Ay], () => a$.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aD.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: aD.map((e) => ev.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ev.intl.string(ex.default.mjryK4),
        y = ev.intl.string(ex.default["rPpf5/"]),
        { generateImage: w } = (0, i0.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sP, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sN.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(eA.D, {
                      className: o()(sN.xX, sN.nj, { [sN.qQ]: 0 === x }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(af) },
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
                                  t = await (0, t8.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sM(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, ry.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rk.B)(n, l) },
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
                      "aria-label": ev.intl.string(ex.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === x
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sN.Ac, onError: d })
                                : (0, i.jsx)(sE, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sN._4,
                      role: "group",
                      "aria-label": ev.intl.string(ex.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              eA.D,
                              {
                                  className: o()(sN.c, { [sN.Cw]: x === t }),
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
function sL(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rw._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(eA.D, {
                  className: sN.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sN.rA, onError: u }),
              }),
          });
}
function s$(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ev.intl.formatToPlainString(ex.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sN.Op,
              children: (0, i.jsxs)("div", {
                  className: sN.uW,
                  children: [
                      (0, i.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ev.intl.string(ex.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sN.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(sL, { projectId: t, id: r, alt: a, onOpen: () => s_(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sD(e) {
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
        { botExchanges: y } =
            ((n = i9(v, e2.q7.APPLICATION_COMMANDS)),
            (l =
                i9(v, e2.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(al)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : aa(v, l, {
                              message: ev.intl.string(ex.default.J7qggf),
                              reply: ev.intl.string(ex.default.nqYtiy),
                              event: ev.intl.string(ex.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        w = (function (e, t) {
            let { widget_config: n, widget_preview: l = ak } = t,
                r = (0, c.bG)([aj.default], () => aj.default.locale),
                i = (0, c.bG)([tl.Ay], () => {
                    let t = tl.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(aw);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t8.PK)(e, l.id).then(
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
                                                          ...aA(n),
                                                          ...(null != n.fallback ? { fallback: aA(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = ax.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[ts.m.WIDGET_TOP] || null == a[ts.m.WIDGET_BOTTOM]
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
                                                                    type: ax.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: ax.oG.NUMBER, value: i })
                                                                : (r[e] = { type: ax.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(aC),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: ay,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return a.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(g, v),
        k = b?.superseded === !0,
        A = v.what_changed?.trim() ?? "",
        C =
            ((t = v.commands),
            a.useMemo(
                () =>
                    t
                        .filter((e) => "/" === rz(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        S =
            ((u =
                null == (s = ad(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = v.design_image) && o.id !== ap(v)?.id ? o : null),
            (f = ap(v)),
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
                    null != f && null != h ? { experienceId: h, design: f, size: e4(v.overlay_widget ?? null) } : null,
            }),
        I = a.useMemo(
            () =>
                v.commands.some(al)
                    ? aa({ ...v, bot: void 0 }, "commands", {
                          message: ev.intl.string(ex.default.J7qggf),
                          reply: ev.intl.string(ex.default.nqYtiy),
                          event: ev.intl.string(ex.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        N = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(g)?.name, [g]),
        E = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(g)?.install_scope === "guild", [g]),
        _ = (0, c.bG)(
            [tl.Ay, rn.A],
            () => {
                let e = tl.Ay.getProject(g)?.guild_id;
                return null != e ? (rn.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        M =
            k && null != b
                ? ev.intl.formatToPlainString(ex.default.YZ3qJs, { version: b.version })
                : ev.intl.string(ex.default["3b6e7o"]),
        P = k ? (0, i.jsx)(n6, { children: ev.intl.string(ex.default.hF2c41) }) : null;
    return (0, i.jsxs)(n9, {
        title: M,
        meta: P,
        superseded: k,
        bodyClassName: sN.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sN.Qs,
                children: (0, i.jsx)(sk, {
                    appName: N ?? v.experiences?.[0]?.name ?? "",
                    inServer: E,
                    guild: _,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(ss, { text: v.summary, commandNames: C }),
                            }),
                            (0, i.jsx)(s$, { projectId: g, proposal: v }),
                            "" !== A
                                ? (0, i.jsxs)("section", {
                                      className: sN.uW,
                                      children: [
                                          (0, i.jsx)(p.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: ev.intl.string(ex.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(p.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(ss, { text: A, commandNames: C }),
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
                                        e.id === S.ui?.experienceId
                                            ? (0, i.jsx)(sR, {
                                                  projectId: g,
                                                  design: S.ui.design,
                                                  alt: ev.intl.string(
                                                      null == (t = ad(v)) ? ex.default["3/aHX6"] : ao[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === S.overlay?.experienceId
                                            ? (0, i.jsx)(sT, {
                                                  projectId: g,
                                                  design: S.overlay.design,
                                                  size: S.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != w ? (0, i.jsx)(sI, { ...w }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, i.jsx)(aJ, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || ar(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, y, I);
                                return t.length > 0 ? (0, i.jsx)(sr, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: C,
                }),
            }),
            null == j || k
                ? null
                : (0, i.jsxs)("div", {
                      className: sN.qr,
                      children: [
                          (0, i.jsx)(x.$, {
                              variant: "primary",
                              size: "sm",
                              text: ev.intl.string(ex.default["6S+wRM"]),
                              onClick: () => {
                                  (rK(g, v), j());
                              },
                          }),
                          (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: ev.intl.string(ex.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
var sO = n(289565);
function sq(e) {
    let { onDismiss: t, children: n } = e;
    return null == t
        ? (0, i.jsx)("div", { className: sO.m, children: n })
        : (0, i.jsxs)("div", {
              className: sO.Z,
              children: [
                  n,
                  (0, i.jsx)(ek.m, {
                      text: ev.intl.string(ev.t.WAI6xu),
                      asContainer: !0,
                      children: (0, i.jsx)(ty.K, {
                          "aria-label": ev.intl.string(ev.t.WAI6xu),
                          icon: nK.XSmallIcon,
                          variant: "icon-only",
                          size: "sm",
                          onClick: t,
                      }),
                  }),
              ],
          });
}
function sF(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sG(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sF(t, e.status);
}
let sU = new WeakMap();
var sz = n(752605);
function sB(e) {
    let { projectId: t, publish: n } = e,
        l = (0, sz.A)(t, n);
    return (0, i.jsx)(x.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sK(e) {
    let { projectId: t, cta: n } = e,
        l = (0, ti.Ay)(t);
    return null != l && sG(l, n)
        ? (0, i.jsx)(sq, {
              children: (0, i.jsxs)(lz.B, {
                  gap: 12,
                  align: "start",
                  children: [
                      (0, i.jsx)(sB, { projectId: t, publish: l }),
                      null != l.failure
                          ? (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: l.failure,
                            })
                          : null,
                  ],
              }),
          })
        : null;
}
var sW = n(303345),
    sH = n(416473),
    sV = n(289830);
function sX(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [tl.Ay],
                    () => {
                        let t = tl.Ay.getProject(e);
                        return null != t && (0, tl.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sH.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sW.A ? e.message : ev.intl.string(ex.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ev.intl.formatToPlainString(ex.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return ev.intl.formatToPlainString(ex.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? ev.intl.formatToPlainString(ex.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? ev.intl.formatToPlainString(ex.default["q4AgE/"], { count: t / 60 })
                          : ev.intl.formatToPlainString(ex.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(n7, {
        title: ev.intl.string(ex.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sV.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sV.z,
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
                            children: ev.intl.string(ex.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: ev.intl.string(ex.default.k4IRsm),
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
                          text: ev.intl.string(ex.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var sY = n(478016),
    sZ = n(989271);
function sQ(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(eA.D, {
        className: o()(sZ.nM, { [sZ.f1]: s, [sZ.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ev.intl.formatToPlainString(ex.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sZ.jo,
                children: [
                    n
                        ? (0, i.jsx)(sY.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sZ.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(p.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sZ.G9,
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
function sJ(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(n7, {
        title: ev.intl.string(ex.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                sQ,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var s0 = n(313537),
    s1 = n(125372);
let s2 = {
        add_to_server: ex.default["7SD3ul"],
        remove_from_server: ex.default.ErhKil,
        change_server: ex.default["1E5/ay"],
    },
    s3 = {
        add_to_server: ex.default["Wy+mGW"],
        remove_from_server: ex.default.vUWHZe,
        change_server: ex.default.MfnSEe,
    };
var s4 = n(404938),
    s5 = n(733791),
    s7 = n(680032),
    s8 = n(624048),
    s6 = n(947275),
    s9 = n(127062),
    ue = n(280645),
    ut = n(177953),
    un = n(950305),
    ul = n(152367),
    ur = n(664121),
    ui = n(32924);
let ua = {
    bots: tN.RobotIcon,
    channels: tk.AppsIcon,
    test_app: s9.BeakerIcon,
    profile_widget: ue.IdCardIcon,
    overlay: tI.GameControllerIcon,
    automod: sc.ShieldIcon,
    collaboration: ut.GroupIcon,
    only_you: un.UserIcon,
    location: ul.MagicWandIcon,
    server: ur.ServerIcon,
    settings: f.SettingsIcon,
};
function us(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(lz.B, {
        gap: 8,
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ev.intl.string(ex.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: ui.aP,
                children: t.map((e) => {
                    let t = ua[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: ui.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: ui.Kk,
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
function uu(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tG.GO)(e.id), [e.id]);
            let i = (0, s5.Bs)(e.id),
                s = (0, c.bG)(
                    [tl.Ay, tH.A],
                    () => {
                        let t = tH.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                tl.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                g = a.useMemo(() => (0, s7.wJ)(e, d, f), [e, d, f]),
                p = a.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: s }), (0, s8.u6)(e.id));
                    try {
                        await (0, tG.kY)(e.id);
                    } catch {
                        return ((0, s8.MX)(e.id), r(ev.intl.string(ex.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, s6.Ay)(e, "removed"));
                    let t = tl.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ev.intl.formatToPlainString(t ? ex.default.tOu7uv : ex.default.TWYUzf, { app: h });
                }, [h, s, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == d ? null : (0, s5.Mi)(d),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, i.jsx)(s4.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: ev.intl.formatToPlainString(ex.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: ev.intl.string(ev.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ev.intl.string(ex.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eW.s7)(),
                        (0, eY.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(lz.B, {
            gap: 12,
            children: [
                (0, i.jsx)(us, { rows: u }),
                null != f ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var uo = n(691885);
function uc(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, s1.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        g = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(l3.Ay, { guild: e, size: l3.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(s4.a, {
        transitionState: n,
        onClose: l,
        title: ev.intl.formatToPlainString(u ? ex.default.M4jq44 : ex.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: ev.intl.string(ev.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ev.intl.string(u ? ex.default.MHSKBb : ex.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eW.s7)(),
                        (0, eY.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(lz.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(uo.l, {
                          label: ev.intl.string(ex.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, i.jsx)(us, { rows: f }) : null,
            ],
        }),
    });
}
function ud(e) {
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
        { projectId: v, change: b, current: j, onReply: y } = e,
        {
            project: w,
            action: k,
            done: A,
            note: C,
        } = ((n = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(v), [v])),
        (l = (0, s0.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === b.action ? b.guild_id : l),
        (a = (0, c.bG)([rn.A], () => rn.A.getGuild(t)?.name, [t]) ?? ev.intl.string(ex.default["6bhivN"])),
        (s = (0, s1.Y3)(v).length > 0),
        (u =
            (0, c.bG)(
                [r3.A],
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
                    })(r3.A.getMessages(v), b, l),
                [v, b, l],
            ) &&
            null != n &&
            ("remove_from_server" === b.action ? !r : r)),
        (o = "change_server" !== b.action || null == b.guild_id || l === b.guild_id),
        (d = null != n && ("add_to_server" === b.action ? !r : r) && o && !u),
        (f = null != n && (0, tl.PV)(n)),
        (m = "remove_from_server" !== b.action),
        (h = d && f ? { kind: b.action, label: ev.intl.string(s2[b.action]), disabled: m && !s } : null),
        (g = null),
        d && !f
            ? (g = ev.intl.string(ex.default.Kt9exT))
            : h?.disabled === !0 && (g = ev.intl.string(ex.default.NXvmoQ)),
        { project: n, action: h, done: u ? ev.intl.formatToPlainString(s3[b.action], { server: a }) : null, note: g }),
        S = b.keep_label,
        I = j && null != k,
        N = I && null != S && null != y,
        E = A ?? (j ? C : null);
    return null != E || I
        ? (0, i.jsxs)(lz.B, {
              gap: 8,
              children: [
                  I
                      ? (0, i.jsxs)(lz.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(x.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: k.label,
                                    disabled: k.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != w &&
                                            (k?.kind === "remove_from_server"
                                                ? ((e = { project: w }),
                                                  (0, eW.qf)((t) => (0, i.jsx)(uu, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, eW.qf)((e) => (0, i.jsx)(uc, { ...e, ...t }))));
                                    },
                                }),
                                N
                                    ? (0, i.jsx)(x.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: S,
                                          onClick: () => y(S),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != E ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: E }) : null,
              ],
          })
        : null;
}
var uf = n(431527),
    um = n(530557),
    uh = n(628284),
    ug = n(290713),
    up = n(383668),
    ux = n(782973),
    uv = n(971824),
    ub = n(162052),
    uj = n(114339);
function uy(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([r2.A], () => r2.A.getSettings(e), [e]),
                i = is(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: ev.intl.string(ex.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          ev.intl.formatToPlainString(ex.default["Z+FC3j"], {
                                              label: e,
                                              value: ev.intl.string(ex.default["w0Pnu+"]),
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
                                  body: ev.intl.string(ex.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = iu(s.ask, r),
                o = (0, r1.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && ie(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === ux.B;
            return {
                state: u,
                copy: {
                    title: ev.intl.string(ex.default["jZjP+I"]),
                    open: ev.intl.string(ex.default.d49riY),
                    saved: ev.intl.string(ex.default.AxBLLy),
                    superseded: ev.intl.string(ex.default["+uXDk+"]),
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
        f = o()(uj.Nr, ub.XR, { [uv.O]: l.awaiting }),
        m = o()(f, { [uj.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, i.jsx)(uf.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: um.KeyIcon })),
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
                        className: uj.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: uj.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(uh.CircleCheckIcon, {
                                    size: "xs",
                                    color: nm.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: uj.o1,
                        children: (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ev.intl.string(ev.t.bt75uw),
                            onClick: () => ic(t, l.editForm),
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
                ? (0, i.jsx)(up.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: uj.o1,
                      children: (0, i.jsx)(x.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => ic(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(ug.A, {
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
                              className: uj.o1,
                              children: (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: ev.intl.string(ex.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var uw = n(919790),
    uk = n(908492),
    uA = n(165648);
function uC(e) {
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
        x = a.useMemo(() => (0, nV.Jf)(n, l), [n, l]),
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
            className: ls.pj,
            "data-live": !1,
            children: (0, i.jsx)(nJ.A, {
                glyph: (0, i.jsx)(ik.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ev.intl.string(ex.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nV.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = iP(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = iO(w);
    return (0, i.jsxs)("ol", {
        className: ls.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nZ.Ay, {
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
                let l = null != e.task.helperMark ? iM(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          iq,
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
            (0, i.jsx)(iZ, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: ls.YO,
                      children: (0, i.jsx)(li, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uS(e) {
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
            hoistedAttachmentsHost: S,
            restoreProposal: I,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: M,
            serverChangeCurrent: P = !1,
            onCardReply: R,
        } = e,
        T = a.useMemo(
            () => iA({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: L, lastStreamedMessage: $, showsClosingMessage: D, closingContent: O } = T,
        q = (0, c.bG)([r2.A], () => null != r2.A.getSettings(t), [t]),
        F = (C ? S : void 0) ?? T.attachmentsHost,
        G = D && !C,
        U = null == d ? null : (0, i.jsx)(uw.A, { projectId: t, attachments: d }),
        z = null == U ? null : (0, i.jsx)("div", { className: ls.MT, children: U }),
        B = k
            ? (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return ev.intl.string(ex.default.Mv5OmK);
                          case "queued":
                              return ev.intl.string(ex.default["Po/2mi"]);
                          case "restarting":
                              return ev.intl.string(ex.default.Vj0woh);
                          default:
                              return ev.intl.string(ex.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, i.jsxs)("div", {
        className: ls.ue,
        children: [
            L.length > 0 && !C
                ? (0, i.jsx)("ol", {
                      className: ls.dO,
                      children: L.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: ls.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: uA.PT,
                                          children: (0, uk.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === F && e === $ ? z : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, i.jsx)(sD, { projectId: t, proposal: r, version: s, onApprove: w })
                : G
                  ? (0, i.jsxs)("div", {
                        className: o()(ls.ky, ub.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(uA.PT, ls.cW),
                                children: (0, uk.U)(O, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === F ? z : null,
                            B,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(uy, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != x && q ? (0, i.jsx)(uy, { projectId: t, kind: "settings", request: x, askId: v ?? "" }) : null,
            "standalone" !== F && ("closing" !== F || G) ? null : U,
            null != b ? (0, i.jsx)(sK, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(sJ, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(iJ, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(ud, { projectId: t, change: M, current: P, onReply: R }) : null,
            null != E ? (0, i.jsx)(sX, { projectId: t, proposal: E, current: _ }) : null,
            G ? null : B,
        ],
    });
}
var uI = n(286251),
    uN = n(146806),
    uE = n(475358),
    u_ = n(783977),
    uM = n(559647),
    uP = n(140177),
    uR = n(339200),
    uT = n(234320),
    uL = n(191023),
    u$ = n(285796),
    uD = n(922329),
    uO = n(153171);
function uq(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(uD.p, {
        name: ev.intl.string(ex.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nb.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(uL.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nb.OY,
                    children: (0, i.jsx)(lF.PencilIcon, {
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
            children: ev.intl.string(ex.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: uO.o1,
            onClick: () => {
                er(t)?.active === !1 ? eo(t) : ei(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ev.intl.string(ex.default.N852dj),
            children: (0, i.jsx)(u$.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uF(e) {
    let { send: t } = e;
    return (0, i.jsxs)(uD.p, {
        compact: !0,
        name: ev.intl.string(ex.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: ev.intl.string(ex.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(n0.y, { type: n0.t.SPINNING_CIRCLE_SIMPLE, className: uO.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(lG.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ev.intl.string(ex.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uG = n(495642);
function uU(e) {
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
        (0, i.jsx)("span", { className: o()(uG.hN, { [uG.Oo]: n }), "aria-hidden": !0 })
    );
}
var uz = n(950189),
    uB = n(347111),
    uK = n(120234),
    uW = n(901173),
    uH = n(161431),
    uV = n(695184),
    uX = n(661191),
    uY = n(502472);
function uZ(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uY.yv)(l),
        s = (0, c.bG)([tf.default], () => tf.default.getId()),
        u = null != l && (0, e2.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && uV.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [rt.Ay, rn.A, j.default],
            () => {
                if (null == o) return [];
                let e = null != u ? rn.A.getGuild(u) : null,
                    t = (t) => (0, uW.mO)(t, o, null != e ? rt.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uX.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : rt.Ay.getMemberIds(e.id)
                                  .map((e) => j.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (rt.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rl.$3({ permission: lN.xBc.MANAGE_GUILD, user: l, context: e })),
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
var uQ = n(957071),
    uJ = n(927659),
    u0 = n(351906),
    u1 = n(407653),
    u2 = n(322915);
function u3(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([u0.A], () => u0.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      uJ.Ay.User,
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
                      uJ.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(u1.A, { projectId: n, file: e.file, className: u2.Vk }),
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
    return (0, i.jsx)(uJ.Ay, {
        id: t,
        className: u2.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ev.intl.string(ex.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(u4, { titleId: o, title: ev.intl.string(ex.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(u4, { titleId: d, title: ev.intl.string(ex.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function u4(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(p.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: u2.Gf, children: n }),
            l,
        ],
    });
}
var u5 = n(719442),
    u7 = n(355622),
    u8 = n(408018),
    u6 = n(186306),
    u9 = n(323350),
    oe = n(35277),
    ot = n(306749),
    on = n(267102),
    ol = n(259691);
let or = (0, aM.createChannelRecord)({ id: "1", type: lN.rbe.DM });
function oi(e) {
    let t = uR.VW.end(e, []);
    return { anchor: t, focus: t };
}
function oa(e) {
    return (0, u9.WO)(uR.VW.richValue(e), { mode: "raw" });
}
function os(e, t) {
    ((e.children = (0, u8.x7)(t)), (e.selection = oi(e)), e.onChange());
}
function ou(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(iv.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(ol.A, { attachmentId: r }), n] });
}
var oo = n(366811);
function oc(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function od(e) {
    let t = oo.A.getState().path;
    return oc(window.location.pathname, e) && (null == t || oc(t, e));
}
function of(e, t) {
    return null != t && (0, t5.vq)(e) && t.contains(e);
}
var om = n(497437),
    oh = n(465410);
let og = "body-md/normal",
    op = null;
function ox(e) {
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
                frontFrom: 1e3 * (0, uN._R)(f),
                frontTo: 1e3 * (0, uN._R)(m),
                backFrom: 1e3 * (0, uN.T)(f),
                backTo: 1e3 * (0, uN.T)(m),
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
    let S = "in" === w ? v.backFrom : v.frontFrom,
        I = "out" === w ? v.frontTo : v.backTo,
        N = (0, c.bG)([a$.Ay], () => a$.Ay.useReducedMotion),
        E = t === ev.intl.string(ex.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(om.VT, { [om.qk]: l }),
            style: l
                ? {
                      insetInlineStart: m,
                      "--custom-cap-wipe-delay": `${S}ms`,
                      "--custom-cap-wipe-duration": `${Math.max(1, I - S)}ms`,
                  }
                : void 0,
            "data-revealed": t ? "" : void 0,
            "data-wipe": l && j > 0 && null != w ? j % 2 : void 0,
            "data-wipe-kind": l ? (w ?? void 0) : void 0,
            children: (0, i.jsx)(uE.e, { shortcut: "tab", className: om.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(uI.o, {
                text: t,
                variant: og,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(om.xM, { [om.s2]: l }),
                onStart: C,
                onComplete: () => s(t),
            }),
            M(om.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: om.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(p.E, { variant: og, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: om.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(p.E, { variant: og, tag: "span", className: om.xM, children: t }),
                          M(om.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let ov = a.memo(function (e) {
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
                hasPendingContext: k = !1,
                onDraftHasTextChange: A,
                modelSettings: C,
                onModelSettingsChange: S,
                visible: I = !0,
            } = e,
            N = s && !u,
            E = (function (e) {
                let t = a.useContext(on.Ay),
                    [n] = a.useState(() => {
                        let n = (0, u5.ie)();
                        return (
                            (n.children = (0, u8.x7)(e)),
                            (n.selection = oi(n)),
                            (0, ot.a)({
                                editor: n,
                                chatInputType: u7.oU.GENERIC_RICH_TEXTAREA,
                                channel: or,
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
                                    for (let [t, l] of uR.VW.nodes(e, { at: [], match: uR.l5.isText }))
                                        for (let e of t.text.matchAll(iv.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u6.o.withMergedEntry(e, () =>
                                            uR.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    oe.b.textToVoid(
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
            })(iy.A.getDraft(r)),
            [_, M] = a.useState(() => oa(E));
        (0, uK.N$)(_);
        let P = a.useRef(_),
            [R, L] = a.useState(null),
            $ = a.useCallback(() => {
                let e = oa(E);
                (e !== P.current && ((P.current = e), (0, uB.I)(r, e), M(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uR.ZF.isCollapsed(t)) return null;
                            let [n] = uR.VW.node(e, t.anchor.path);
                            return uR.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            D = a.useCallback((e) => os(E, e), [E]),
            O = "" !== _.trim();
        a.useEffect(() => A?.(O), [O, A]);
        let q = a.useRef(r);
        a.useLayoutEffect(() => {
            q.current !== r && ((q.current = r), os(E, iy.A.getDraft(r)));
        }, [E, r]);
        let F = (0, c.bG)([a$.Ay], () => a$.Ay.isSubmitButtonEnabled),
            [G, U] = a.useState(!1),
            [B, K] = a.useState(!1);
        (a.useEffect(() => {
            d ? K(!1) : (G && K(!0), U(!1));
        }, [d, G]),
            a.useEffect(() => {
                if (!B) return;
                let e = setTimeout(() => K(!1), oj);
                return () => clearTimeout(e);
            }, [B]));
        let {
                drafts: W,
                addFiles: H,
                pasteFiles: V,
                removeDraft: X,
                settled: Y,
                takeRefs: Z,
            } = (0, ne.FM)({ projectId: r, surface: "chat", onUploadFile: p }),
            J = en.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && Q(t);
            }),
            ee = en.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            et = a.useRef(ee);
        a.useEffect(() => {
            let e = et.current;
            ((et.current = ee), N && null != e && null != ee && ee !== e && uR.VW.focus(E));
        }, [ee, N, E]);
        let el = a.useRef(0),
            [ea, ec] = a.useState(0),
            ed = a.useRef(0),
            ef = a.useCallback(() => {
                ((ed.current += 1), ec(ed.current));
            }, []),
            em = a.useCallback(() => ec(0), []);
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
                ? (cancelAnimationFrame(el.current),
                  (el.current = requestAnimationFrame(() => {
                      (uR.VW.focus(E), (E.selection = oi(E)), E.onChange(), ef());
                  })))
                : ef();
        }),
            (n = a.useSyncExternalStore(ey, () => eb)),
            (l = a.useRef(t)),
            a.useLayoutEffect(() => {
                l.current = t;
            }),
            a.useEffect(() => {
                I && null != n && n === eb && n.projectId === r && ((eb = null), l.current(n.text));
            }, [n, r, I]),
            a.useEffect(() => () => cancelAnimationFrame(el.current), []));
        let eh = "" !== _.trim() || W.length > 0 || k || J,
            eg = N && eh && Y,
            [ep, ej] = a.useState(null);
        a.useEffect(() => {
            if (null == ep) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ej(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ep]);
        let ew = (0, uH.rU)(r),
            [eA, eC] = a.useState(null),
            [eS, eI] = a.useState(0),
            eN = a.useMemo(() => (null != R && N ? (0, uW.OG)(R, R.length) : null), [R, N]),
            eE = eN?.start ?? null;
        a.useEffect(() => {
            null == eE ? eC(null) : (0, uH.IP)(r);
        }, [eE, r]);
        let e_ = eE === eA ? null : eN,
            eM = uZ(r, e_?.text ?? null),
            eP = uZ(r, _.includes("@") ? "" : null, !1),
            eR = a.useMemo(() => (null == e_ ? [] : (0, uW.l$)(eM, ew, e_.text)), [e_, eM, ew]),
            eT = e_?.text;
        a.useEffect(() => eI(0), [eT]);
        let eL = eR.length > 0,
            e$ = Math.min(eS, Math.max(0, eR.length - 1)),
            eO = a.useId(),
            eq = a.useCallback(
                (e) => {
                    let t = eR[e];
                    null != e_ &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (oe.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                oe.b.insertText(e, `${n} `));
                        })(E, e_.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eR, e_, E],
            ),
            eF = a.useCallback(() => {
                if (!eg) return;
                let e = Z(),
                    t = J
                        ? (function (e) {
                              let t = er(e);
                              if (null == t || !Q(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? es(e);
                              return (
                                  er(e)?.active === !1
                                      ? eo(e)
                                      : ei(e, (e) => ({ ...e, history: z, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: i, messageKey: a } = (0, eD.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (lc.set(a, s),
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
                                              capture: (t) => (0 === t ? l : es(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = n$(e),
                                                              r = n$(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              nL(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, t8.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, t8.n6)(e, t.id),
                                              send: (n) => (0, eD.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lf(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (lc.delete(a),
                                                          window.setTimeout(() => {
                                                              (lf(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                m((0, uW.wl)(_, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == op && (op = document.createElement("canvas").getContext("2d"));
                    let a = op;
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
                })(ow(eH.current), e2.current, (0, uW.Lj)(_));
                ("" !== n && ej(n), D(""), eC(null));
            }, [eg, J, r, _, eP, m, Z, D]),
            eG = a.useCallback(
                (e) => {
                    (e.preventDefault(), eF());
                },
                [eF],
            ),
            eU = a.useCallback(() => {
                null != h && !G && (U(!0), h(), N && uR.VW.focus(E));
            }, [h, G, N, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = of(document.activeElement, l?.current);
                    function r(t) {
                        e = of(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" === t.key &&
                            !t.isComposing &&
                            od(n) &&
                            er(n)?.active !== !0 &&
                            !T(n).active &&
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, t5.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!of(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
        })({ active: d && null != h && I, projectId: r, scopeRef: g, onEscape: eU });
        let ez = (d && null != h) || B,
            eB = null == j || "" !== _ || !N || f || k ? null : j,
            eK = a.useCallback(
                (e) => {
                    if (eL && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eR.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eI((e$ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eq(e$));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eC(e_?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && er(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), eu(r));
                        return;
                    }
                    if ("Escape" === e.key && d && null != h && od(r)) {
                        (e.preventDefault(), e.stopPropagation(), eU());
                        return;
                    }
                    if ("Tab" === e.key && !e.shiftKey && null != eB) {
                        (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), D(eB));
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != x && (e.preventDefault(), x());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eF());
                },
                [eF, x, d, h, eU, eB, D, eL, eR.length, e$, eq, e_, r],
            ),
            eW = a.useCallback(
                (e) => {
                    N && V(e);
                },
                [N, V],
            );
        (0, uT.Vo)({
            event: lN.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eW(t);
            },
        });
        let eH = a.useRef(null),
            eV = a.useCallback(() => {
                let e = P.current;
                b?.((0, uW.Lj)(e), () => {
                    P.current === e && D("");
                });
            }, [b, D]),
            [eX, eY] = a.useState(0),
            [eZ, eQ] = a.useState(!1);
        a.useEffect(() => {
            if (0 === _.length) return void eQ(!1);
            let e = ow(eH.current);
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
            let t = setTimeout(() => eQ(!1), ob);
            return () => clearTimeout(t);
        }, [_]);
        let eJ = a.useMemo(() => ({ "--custom-glow-x": `${eX}px` }), [eX]),
            e0 = eZ ? ` ${om.EB}` : "",
            e1 = f
                ? ev.intl.string(ex.default.qqlUiW)
                : u
                  ? ev.intl.string(ex.default.Z0hyNL)
                  : N
                    ? k
                        ? ev.intl.string(ex.default.knUjL3)
                        : J
                          ? ev.intl.string(ex.default["6rXxwa"])
                          : w
                            ? ev.intl.string(ex.default.VxH5vv)
                            : y
                              ? ev.intl.string(ex.default.IevBEw)
                              : ev.intl.string(d ? ex.default["0BJa/0"] : ex.default.TEeU7z)
                    : ev.intl.string(ex.default.zZ9NgM),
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
            e8 = null != eB,
            e6 = ep ?? eB ?? e1,
            e9 = "" === _ && "" !== e6;
        return (0, i.jsxs)("form", {
            onSubmit: eG,
            className: om.DA,
            children: [
                eL
                    ? (0, i.jsx)(u3, {
                          id: eO,
                          projectId: r,
                          suggestions: eR,
                          selectedIndex: e$,
                          onHover: eI,
                          onSelect: eq,
                      })
                    : null,
                W.length > 0 || J
                    ? (0, i.jsxs)("div", {
                          className: om.lN,
                          children: [
                              W.map((e) => (0, i.jsx)(ne.Nl, { draft: e, onRemove: X }, e.localId)),
                              J ? (0, i.jsx)(uq, { projectId: r }) : null,
                          ],
                      })
                    : null,
                ea > 0
                    ? (0, i.jsx)("span", {
                          className: om.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uU, { onDone: em }, ea),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${om.wg} ${om.LP}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${om.wg} ${om.L3}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: om.VA,
                    ref: eH,
                    children: [
                        (0, i.jsx)(uQ.A, {
                            navId: "conjure-composer-attach",
                            disabled: !N,
                            buttonClassName: `${om.Y0} ${om.nu}`,
                            iconClassName: om.Qu,
                            onAddFiles: H,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eV : void 0,
                        }),
                        e9
                            ? (0, i.jsx)("div", {
                                  ref: e4,
                                  className: om.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      ox,
                                      { text: e6, offering: e8 && null == ep, typed: null != ep },
                                      I ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(n2.A, { id: e7, children: ev.intl.string(ex.default.ldNl9x) }),
                        (0, i.jsx)(iv.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(uP.A, {
                                editor: E,
                                containerClassName: o()(om.sq, oh.dv),
                                className: om.jp,
                                readOnly: !N,
                                canFocus: N,
                                onChange: $,
                                onBlur: () => L(null),
                                onKeyDown: eK,
                                onPaste: eW,
                                renderExtraElement: ou,
                                "aria-labelledby": e7,
                                "aria-describedby": e9 ? e5 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? eO : void 0,
                                "aria-activedescendant": eL ? ((0, uJ.aI)(e$) ?? void 0) : void 0,
                            }),
                        }),
                        e9 ? (0, i.jsx)(n2.A, { id: e5, children: e1 }) : null,
                        (0, i.jsx)("div", {
                            className: om.Sz,
                            onMouseDown: ez ? oy : void 0,
                            children: ez
                                ? (0, i.jsx)(ek.m, {
                                      text: ev.intl.string(ex.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${om.Y0} ${om.$E} ${om.PG}`,
                                          disabled: G || !d,
                                          onClick: eU,
                                          "aria-label": ev.intl.string(ex.default.wiguT0),
                                          children: (0, i.jsx)(ik.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != C && null != S
                                  ? (0, i.jsx)(uz.A, {
                                        settings: C.tierSettings,
                                        tiers: C.tiers,
                                        choices: C.choices,
                                        disabled: !N,
                                        onChange: S,
                                        className: `${om.Y0} ${om.$E}`,
                                        icon: (0, i.jsx)(u_.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        F
                            ? (0, i.jsxs)("div", {
                                  className: om.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: om.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: om.rt,
                                          disabled: !eg,
                                          "aria-label": ev.intl.string(ex.default.rxW2cl),
                                          children: (0, i.jsx)(uM.SendMessageIcon, {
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
    ob = 1500,
    oj = 1e3;
function oy(e) {
    e.preventDefault();
}
function ow(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var ok = n(772461),
    oA = n(825484);
function oC(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(lz.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": ev.intl.string(ex.default.W4DsVo),
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: ev.intl.string(ex.default.W4DsVo),
            }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: ev.intl.format(ex.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: ev.intl.format(ex.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(oA.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "primary",
                        onClick: () => (0, ok.kA)(t, l, "once"),
                        text: ev.intl.string(ex.default.B05C3K),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, ok.kA)(t, l, "always"),
                        text: ev.intl.string(ex.default["rGv+om"]),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, ok.kA)(t, l, "deny"),
                        text: ev.intl.string(ex.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
function oS(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nX.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var oI = n(986109);
let oN = a.createContext(null);
function oE(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(oN),
        [f, m] = a.useState(() => a$.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: o()(oI.xk, { [oI.g5]: f, [oI.Qo]: s, [oI.q3]: u }),
        children: n,
    });
}
function o_(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oM(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != o_(e) || r);
}
var oP = n(165963);
let oR = {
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
            if (!t || n || r || i || a || oM(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oT = new Map(),
    oL = "live_behind";
var o$ = n(880084),
    oD = n(722268);
function oO(e, t, n) {
    let l = a.useMemo(() => r4(t), [t]),
        { saved: r, superseded: i } = is(e, l, n),
        s = (0, c.bG)(
            [r2.A],
            () => {
                let t = r2.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : iu({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oq = n(985751);
function oF(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oG(e) {
    return (
        (e.intake?.questions.length ?? 0) > 0 ||
        null != e.clarification ||
        null != e.appBuildRequest ||
        null != e.restoreProposal ||
        null != e.serverChange ||
        null != e.publishScheduleProposal
    );
}
function oU(e) {
    return oG(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oz = [6e4, 9e4, 12e4];
var oB = n(292771);
function oK(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([a$.Ay], () => a$.Ay.useReducedMotion),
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
            className: oB.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(oB.qd, e.leaving ? oB.dv : oB.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oW = n(247171);
function oH(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oW.row, r),
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oW.gutter, oW[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oW.content, children: a }),
        ],
    });
}
var oV = n(830205);
function oX(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oH, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oV.aK,
        children: (0, i.jsxs)("div", {
            className: oV.n8,
            children: [
                (0, i.jsx)(p.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oV.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: oV.X8,
                          children: (0, i.jsx)(ek.m, {
                              text: ev.intl.string(ev.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(ty.K, {
                                  "aria-label": ev.intl.string(ev.t.WAI6xu),
                                  icon: nK.XSmallIcon,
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
function oY(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = a.useRef(!1),
        u = a.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, tr.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, tr.Zu)(await (0, tG.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, tr.PR)(n)),
                            r = (0, tr.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eD.dv)(
                                e,
                                ev.intl.formatToPlainString(ex.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, d.P0)({ text: ev.intl.string(ex.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eD.dv)(
                    t,
                    ev.intl.formatToPlainString(ex.default.tPn7DK, { permissions: (0, tr.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, i.jsx)(oX, {
        icon: sc.ShieldIcon,
        children:
            "turned_off" === r
                ? ev.intl.format(ex.default["R/h9HT"], { permissions: f, count: m, onRemove: g })
                : "remove" === r
                  ? ev.intl.format(ex.default.SKdPYf, { permissions: f, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? ev.intl.format(ex.default.cfst54, { permissions: f, onAllow: h, onRemove: g })
                    : ev.intl.format(ex.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var oZ = n(443865),
    oQ = n(716502);
function oJ(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oH, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oQ.Nr,
        children: (0, i.jsxs)("section", {
            className: oQ.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: oQ.X8,
                          children: (0, i.jsx)(ek.m, {
                              text: ev.intl.string(ev.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(ty.K, {
                                  "aria-label": ev.intl.string(ev.t.WAI6xu),
                                  icon: nK.XSmallIcon,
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
function o0(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oQ.DD,
        children: t,
    });
}
function o1(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oQ.rf,
        children: t,
    });
}
function o2(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: oQ.o1, children: t });
}
let o3 = {
    ...oR,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(oJ, {
            icon: oZ.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(o0, { children: ev.intl.string(ex.default.OJlbhX) }),
                (0, i.jsx)(o1, { children: ev.intl.string(ex.default["3vJBni"]) }),
                (0, i.jsx)(o2, {
                    children: (0, i.jsx)(x.$, {
                        variant: "primary",
                        size: "sm",
                        text: ev.intl.string(ex.default["U/bLzU"]),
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
var o4 = n(95635);
function o5(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, sz.A)(t, n);
    return (0, i.jsx)(oX, {
        icon: o4.UploadIcon,
        onDismiss: l,
        children: ev.intl.format(ex.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let o7 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oM(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(oY, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: o_(n),
                copy: (function (e) {
                    if (!oM(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = o_(e);
                    return null != t && null != n && l6.aI(l6.iu(t), l6.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || l6.aI(l6.iu(l), l6.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oL,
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
                (null != n.publishCta && sG(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oL)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(o5, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    o3,
];
var o8 = n(817921);
function o6(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s = (function (e, t, n, l, r) {
                    let i,
                        s = (0, ti.Ay)(e),
                        u = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oD.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, oq.r)(d, r), (0, oq.r)(m, r)),
                        g = null != (0, rW.pL)(e),
                        p = (0, oD.$p)(e),
                        x = (0, c.bG)(
                            [tH.A],
                            () => tH.A.isProjectPublishing(e) || tH.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tH.A],
                            () => {
                                let t = tH.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tQ.l)(t);
                            },
                            [e],
                        ),
                        [b, y] = (0, c.yK)(
                            [tl.Ay, o$.Ay],
                            () => {
                                if (tl.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, tr.Zu)(tl.Ay.getIntegrationStatus(e)),
                                    n = o$.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, tr.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = a.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || oF(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nX.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!oF(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nX.BL)(n)) return n;
                                    if (!(0, nX.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != oS(t),
                        C = null == k || oU(k) ? null : k,
                        S = null == k || oG(k) || A ? null : k,
                        I = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = oO(e, I, o?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([r2.A], () => E > 0 && null == r2.A.getSettings(e), [E, e]),
                        M = (0, ok.WT)(e);
                    return {
                        projectId: e,
                        turn: C,
                        settledTurn: S,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: y,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nX.Ji)(t)) || !!(0, nX.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !oU(k)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != d ? Math.max(0, h - d) : 0,
                        quietMs: null != m ? Math.max(0, h - m) : 0,
                        justRemixed: null != I,
                        publishEvalPending: g,
                        publishEvalShown: p,
                        isPublishing: x,
                        isLive: v,
                        settledTurns: w,
                        messagesSinceShown: (n) => {
                            let l = oT.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oP.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oz);
            ((0, oP.$p)(),
                (i = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    i && (0, oP.qv)(oR, t);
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
                                oT.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, oP.qv)(e.tip, t) : void 0 },
                }))
            );
        })(o7, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(oE, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: o8.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(oK, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var o9 = n(52133),
    ce = n(345942),
    ct = n(727419),
    cn = n(576705);
function cl(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            ev.intl.format(n ? ex.default.esEGL5 : ex.default["XrN+Bg"], {
                onOpen: () => ct.A.open(t, lN.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var cr = n(976860);
function ci(e) {
    return (0, c.bG)([tl.Ay, aN.A], () => {
        let t = tl.Ay.getProject(e);
        return null == t ? "" : (aN.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var ca = n(951465),
    cs = n(591836);
function cu(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = ci(s),
        d =
            null ==
            (a = (0, c.bG)([tl.Ay, rn.A], () => {
                let e = tl.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (rn.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([tl.Ay, tH.A, rn.A, cn.A], () => {
            let e = tl.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(e2.q7.AUTOMOD) === !0 ||
                    tH.A.getPublishStatus(s)?.surface === "automod",
                n = rn.A.getGuild(e.guild_id),
                l = null != n && cn.A.can(lN.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(p.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            ev.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ex.default.ESu5eZ
                        : ex.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ex.default.ZnQW4S
                          : ex.default.ev23Cw
                      : t.update
                        ? r
                            ? ex.default["LuS8a/"]
                            : ex.default.gQzuLC
                        : l
                          ? ex.default.KORRGl
                          : r
                            ? ex.default["/npn7F"]
                            : ex.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, ce.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(cl, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(co, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function co(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(ti.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tH.A, tl.Ay],
                    () => {
                        let r = tH.A.getPublishStatus(e),
                            i = tl.Ay.getProject(e);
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
                                (0, tl.jf)(i),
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
                      ? ev.intl.format(ex.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    eA.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cs.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, cr.pX)(lN.BVt.CHANNEL(t, n, l));
                                            })(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : ev.intl.format(ex.default["6/zJpD"], {
                            onSend: () => {
                                let e = (function (e, t) {
                                    let { publishedRevision: n, fallbackGuildId: l } = t,
                                        r = tl.Ay.getProject(e),
                                        i = null == r ? null : (0, ti.KL)(r, l);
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
                                null != e && (0, ca.A)(e);
                            },
                        }),
              ],
          });
}
var cc = n(73153),
    cd = n(505527),
    cf = n(367790),
    cm = n(354777),
    ch = n(491182),
    cg = n(74096),
    cp = n(549587),
    cx = n(448368),
    cv = n(21299),
    cb = n(538355),
    cj = n(715628),
    cy = n(752636),
    cw = n(9842),
    ck = n(589022),
    cA = n(967198),
    cC = n(531685);
let cS = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cI(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cN(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function cE(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cN(e, t),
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
    if (cI(r) && cI(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && cI(cN(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function c_(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([a$.Ay], () => a$.Ay.useReducedMotion),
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
                      for (; i > 0 && cE(t, i);) i--;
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
                                    for (; l > t + 1 && n - l < 12 && cS.has(e.charAt(l - 1));) l--;
                                    return cS.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cE(t, u);) u++;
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
var cM = n(624479),
    cP = n(890377),
    cR = n(92446),
    cT = n(957565),
    cL = n(180227);
function c$(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(cL.QE, { [cL.Rn]: t }),
              children: (0, i.jsx)(a8.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          a8.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cD(e) {
    return cT.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ev.intl.string(ev.t.JrGD7E), icon: cM.CopyIcon, onClick: () => (0, cT.C)(e) }]
        : [];
}
function cO(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ev.intl.string(ex.default.CXtLD2),
                          tooltip: ev.intl.string(ex.default.DOb1HM),
                          icon: cP.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ev.intl.string(ex.default.urZwpN),
                          icon: nK.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(c$, { groupStart: n, actions: [...r, ...cD(t)] });
}
function cq(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: ev.intl.string(ex.default.H8Jfhu), icon: no.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cR.BugIcon, onClick: r }];
    return (0, i.jsx)(c$, { groupStart: n, actions: [...a, ...cD(t), ...s] });
}
var cF = n(767059);
let cG = (0, aM.createChannelRecord)({ id: "conjure-builder", type: lN.rbe.DM }),
    cU = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cz(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(cL.Yq, { [cL.x1]: t }), children: e });
}
function cB(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cK = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cW(e, t, n) {
    let { content: l } = (0, cb.A)(e, cK),
        r = a.useMemo(() => ((0, iv.aW)(e.content) ? (0, cm.z2)(uk.U, e, cK).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cG, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cg.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cj.A)(s, r);
}
function cH(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cv.m)(e, cG, t.usernameProfile, l),
        u = (0, cv.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cA.A], () => cA.A.getGuildId()),
        d = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = j.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(ck.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let cV = { formatInline: !0, allowGameMentions: !0 };
function cX(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cb.A)(n, cV),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, iv.aW)(n.content) ? (0, cm.z2)(uk.U, n, cV).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cL.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: cL.Rj,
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
            [lC.A],
            () => ({
                isReplyAuthorBlocked: lC.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lC.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, a5.X4)(n),
        m = (0, a5.X4)(t),
        g = cH(n);
    return (0, i.jsx)(cx.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cG,
        referencedMessage: { state: cw.a.LOADED, message: n },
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
function cY(e) {
    let { message: t, author: n } = e,
        l = cH(t);
    return (0, i.jsx)(cp.Ay, {
        message: t,
        channel: cG,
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
function cZ(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, eE.vm)(l),
        c = a.useMemo(() => (0, a5.FT)(o, null), [o]),
        d = a.useMemo(() => _(t), [t]),
        f = d?.body ?? t,
        m = (0, uW.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, a_.Ay)({ channelId: cG.id, content: f, author: o });
            return (0, aE.rh)({ ...e, timestamp: cB(n, e.timestamp), state: lN.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              cQ,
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
function cQ(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = cW(t, l);
    return (0, i.jsx)(ch.A, {
        className: cL.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cY, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cL.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cL.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: cL.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cL.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cz(a, "" !== l),
        childrenButtons: (0, i.jsx)(cO, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cJ(e) {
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
        { text: f, revealing: m } = c_(t, { streaming: (0, c.bG)([cC.A], () => o && cC.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, a5.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, eE.vm)(p),
        v = a.useMemo(() => (null == r ? null : _(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, a_.Ay)({ channelId: cG.id, content: v?.body ?? r.content, author: x });
            return (0, aE.rh)({ ...e, id: r.id, timestamp: cB(r.createdAt, e.timestamp), state: lN.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cG.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, a_.Ay)({ channelId: cG.id, content: "", author: cU })),
        w = a.useMemo(
            () =>
                (0, aE.rh)({
                    ...y,
                    timestamp: cB(n, y.timestamp),
                    state: lN.cmJ.SENT,
                    ...(null != j ? { type: lN.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, cy.A)({ message: w, channel: cG, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        C = cW(k, f, cL.OS);
    return (0, i.jsxs)("div", {
        className: cL.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(ch.A, {
                className: cL.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cX, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: cz(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: cL.st, src: cF, alt: "" }) : null,
        ],
    });
}
var c0 = n(981879);
function c1(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, aE.rh)(
                    { ...(0, a_.Ay)({ channelId: cG.id, content: "" }), id: `conjure:${t}`, state: lN.cmJ.SENT },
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
                (cc.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cG.id,
                    messageId: l.id,
                    users: [cU],
                    emoji: e,
                    reactionType: cd.v6.NORMAL,
                }),
                    cc.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cG.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cd.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cc.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cc.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: c0.H,
            children: (0, i.jsx)(cf.A, {
                message: l,
                channel: cG,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var c2 = n(442433);
n(775443);
var c3 = n(990779),
    c4 = n(155899);
function c5(e) {
    let { onSelect: t, onClose: n = c2.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tv.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ev.intl.string(ev.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(tb.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(tb.Dr, {
                          id: "restore-version",
                          label: ev.intl.string(ex.default.H8Jfhu),
                          icon: no.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(tb.Dr, { id: "view-trace", label: "View Trace", icon: cR.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function c7(e) {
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
        b = null != v && null != g ? () => c8(v, g) : void 0,
        j =
            ((t =
                (0, eG.BQ)() && "assistant" === x.role && (0, nX.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [c3.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : c3.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eq = { projectId: e, traceId: t }), [...eO])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(oE, {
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
                          void (0, c2.jA)(t, (e) => (0, i.jsx)(c5, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(cJ, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(cq, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uS, {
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
                onCardReply: p,
                onRestoreProposal:
                    null != k && null != g && f
                        ? () =>
                              c8(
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
function c8(e, t) {
    (0, c4.F)({ onConfirm: () => t(e) });
}
var c6 = n(288539),
    c9 = n(677683),
    de = n(677690),
    dt = n(159711);
function dn(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([c9.A], () => c9.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lA.A, j.default, lC.A],
                () => {
                    let e = t?.status === "pinned" ? lA.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lk.m1)(e, j.default, lC.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ev.intl.string(ex.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(n7, {
              title: s,
              children: (0, i.jsx)(p.E, {
                  className: dt.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ev.intl.formatToPlainString(ex.default.gKe6Lw, { channelName: a ?? "" })
                          : ev.intl.string(ex.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(n7, { title: s, children: (0, i.jsx)(dl, { projectId: l }) });
}
function dl(e) {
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
            let n = (0, c.bG)([tl.Ay], () => tl.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [re.A, cn.A],
                        () =>
                            null == t
                                ? []
                                : re.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lN.rbe.GUILD_VOICE && cn.A.can(lN.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, de.pk)(f.id, m);
                    (u(!1), t ? (0, de.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, de.tg)(e, { status: "skipped" }), [e]);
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
        m = (0, l4.A)(n, "voice"),
        h = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, i.jsx)("div", {
        className: dt.r,
        children: (0, i.jsxs)(lz.B, {
            gap: 12,
            children: [
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ev.intl.string(ex.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, i.jsx)(lv.Z, {
                          selectionMode: "single",
                          label: ev.intl.string(ex.default.peOi1H),
                          placeholder: ev.intl.string(ex.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? ev.intl.string(ex.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ev.intl.string(ex.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: dt.o,
                    children: [
                        (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ev.intl.string(ex.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: ev.intl.string(ex.default.FYI3qr),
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
function dr(e, t, n) {
    return (0, i.jsx)(c6.A, { userId: e, content: `@${t}` }, n);
}
function di(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, eE.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([j.default], () => (null == l ? null : j.default.getUser(l)), [l]),
                i = (0, eN.tx)(r),
                s = ci(e),
                u =
                    (0, c.bG)([rn.A], () => (null == t.guild_id ? null : rn.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ev.intl.string(ex.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([rn.A], () => (null == o ? null : rn.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? ev.intl.string(ex.default.R1tPlP);
                        return null == f
                            ? ev.intl.format(ex.default.NVM0sD, { app: s, server: u, newServer: e })
                            : ev.intl.format(ex.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? ev.intl.format(ex.default.Lwsrhg, { app: s, server: u })
                        : ev.intl.format(ex.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? ev.intl.format(ex.default.mT7EQG, { app: s, server: u })
                        : ev.intl.format(ex.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? ev.intl.format(ex.default["4LVIeo"], { app: s, server: u })
                        : ev.intl.format(ex.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? ev.intl.format(ex.default["4VQfid"], { channel: e, server: u })
                        : ev.intl.format(ex.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return ev.intl.format(ex.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return ev.intl.string(ex.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, dr),
        s = oO(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(dn, { projectId: t });
    let u = (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(lz.B, {
              gap: 8,
              children: [u, (0, i.jsx)(uy, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let da = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    ld.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, iv.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cZ, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(uw.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uF, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(c1, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, ib.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cJ, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(uw.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uC, {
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
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cJ, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(cu, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cJ, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(di, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uC, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oE, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uC, {
                            projectId: l,
                            steps: ds,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(c7, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, o9.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, o9.A)(e.row, t.row, ["message"]) &&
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
                (0, o9.A)(e.replyTo, t.replyTo) &&
                (0, o9.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    ds = [],
    du = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    dc = new WeakMap();
function dd(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function df(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let dm = ["wheel", "touchstart", "pointerdown", "keydown"];
function dh(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let dg = a.memo(function (e) {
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
        [S, I] = a.useState(null),
        N = a.useCallback((e) => {
            ((C.current = e), I(e));
        }, []),
        [E, _] = a.useState(null),
        M = a.useRef(0);
    a.useEffect(() => () => window.clearTimeout(M.current), []);
    let P = a.useCallback((e) => {
            (_(e), window.clearTimeout(M.current), (M.current = window.setTimeout(() => _(null), 1600)));
        }, []),
        R = (0, c.bG)([tH.A], () => tH.A.getPublishStatus(t)),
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
                                        let t = (0, nV.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = dc.get(r);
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
                                (0, nX.ST)(e) ||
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
                        let i = !(0, nX.BL)(e),
                            a = iA({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nV.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nV.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && du.test(n.prose.content)) f = !0;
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
                                        turnActive: nY(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = du.test(e.content ?? "");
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
                                        null != e.serverChange)) ||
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
                    (dc.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return sF(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sU.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sU.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        $ = a.useMemo(() => L.map((e) => e.key), [L]),
        [D, O] = a.useState(null),
        q = (function (e, t, n) {
            if (null == t) return dd(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : df(e, t.endKey, t.end - 1) + 1,
                i = df(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), dd(e, i, r));
        })($, D, v),
        F = a.useRef(q),
        G = a.useRef($),
        U = a.useRef(L),
        z = a.useRef(null),
        B = a.useRef(null),
        K = a.useRef(new Set()),
        W = a.useRef(null),
        H = a.useRef(!1),
        V = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = H.current ? dh(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    a.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == S) return;
        let t = () => {
            H.current = !1;
        };
        for (let n of dm) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dm) e.removeEventListener(n, t);
        };
    }, [g, S]);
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
            z.current = null != a && null != s ? { key: s, offset: a.getBoundingClientRect().top - n } : null;
        }, [g]),
        Y = a.useCallback(() => {
            let e = g.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), dd(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), dd(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? dd(e, a, t.end) : null;
            })(G.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: x.current,
            });
            "older" === n ? (0, eD.P6)(t) : null != n && O(n);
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
                    ((B.current = null), O(null), e?.());
                    return;
                }
                ((B.current = e ?? null), O(null));
            },
            snapshot() {
                let e = z.current;
                return null == e ? null : { window: F.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!G.current.includes(n.key)) return !1;
                (b(), (z.current = n));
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
                    (0, eD.P6)(t) && (Z.current = e);
                    return;
                }
                (b(),
                    (B.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), dd(n, (l = Math.max(0, i - 30)), l + 60))));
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
                let t = z.current,
                    n = -1;
                for (let e = L.length - 1; e >= 0; e--)
                    if (K.current.has(L[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? L.slice(n + 1) : [],
                    a = null != T && i.some((e) => "user" === e.kind && e.message.user_id === T),
                    s = H.current && i.some((e) => "user" === e.kind);
                if (r && x.current && null != dh(l)) (b(), O(F.current), (H.current = !0), V());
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
                let u = B.current;
                ((B.current = null), u?.(), X(), Y());
            }
            K.current = new Set($);
        }, [t, n, L, $, q.start, q.end, T, g, J, x, b, y, V, X, Y]));
    let et = a.useMemo(() => oS(n), [n]),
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
                : (0, nX.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        es = (0, c.bG)([r2.A], () => r2.A.getSettings(t)?.secrets, [t]),
        eu = (0, ok.WT)(t),
        eo = a.useMemo(() => (0, r1.Mv)(n, es), [n, es]);
    if (!(0, nX.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(oI.x7, oI.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: oI.Ub, children: (0, i.jsx)(n0.y, {}) }),
            });
        let e = "unavailable" === l ? ex.default.Td4Sf4 : ex.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: oI.x7,
            children: (0, i.jsx)(oE, { role: "assistant", children: (0, i.jsx)(cJ, { content: ev.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(oN.Provider, {
        value: K,
        children: (0, i.jsxs)("ol", {
            ref: N,
            className: oI.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            da,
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
                        da,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? er.get(n.in_reply_to) : void 0,
                            onJumpTo: Q,
                            planVersion: en.get(n.render_id),
                            pickedIdeaIds: el.get(n.render_id),
                            secretRequestAwaiting: l ? ea : void 0,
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
                          (0, i.jsx)(
                              oE,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(cJ, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(oC, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && ee
                    ? (0, i.jsx)(oE, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(cJ, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ev.intl.string(ex.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, i.jsx)(o6, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dp = n(731084),
    dx = n(336288),
    dv = n(187447);
function db(e) {
    let { activity: t, id: n } = e,
        l = (0, nH.j)(),
        { text: r, revealing: s } = c_(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: dv.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nz.Ch, {
                ref: u,
                onScroll: f,
                className: dv.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(uA.PT, dv.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: aq.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dj = n(53659);
function dy(e) {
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
        j = (0, dp.xu)({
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
        y = ev.intl.string(j),
        w = j === dp.kx["0"],
        [k, A] = a.useState(m ?? y),
        C = (0, nH.j)();
    (l || (0, dp.E4)(y, k) || (!C && !w)) && k !== y && A(y);
    let S = a.useRef(y);
    (a.useEffect(() => {
        S.current = y;
    }, [y]),
        a.useEffect(() => {
            h?.(k);
        }, [k, h]));
    let I = a.useRef(null),
        N = a.useRef(k);
    a.useEffect(() => {
        N.current = k;
    }, [k]);
    let E = a.useRef(w),
        _ = a.useRef(0);
    (a.useEffect(() => {
        ((E.current = w), !w && (0, dp.E8)(N.current) && A(S.current));
    }, [w]),
        a.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, dp.E8)(N.current) ? _.current + 1 : 0), A((0, dp.Ov)(_.current)))
                    : S.current !== N.current
                      ? A(S.current)
                      : I.current?.play();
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
    return (0, i.jsx)(tj.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: R,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(db, { id: x, activity: t }),
        children: () =>
            (0, i.jsxs)(eA.D, {
                innerRef: g,
                className: o()(dj.hF, M && dj.Xd),
                "aria-label": ev.intl.string(
                    r
                        ? ex.default.qqlUiW
                        : j === ex.default.j8tmjK
                          ? ex.default.j8tmjK
                          : w
                            ? dp.kx["0"]
                            : ex.default["Uuj/gh"],
                ),
                "aria-expanded": R,
                "aria-describedby": R ? x : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": ev.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dj.bl,
                        children: (0, i.jsx)(dx.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dj.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: C
                            ? (0, i.jsx)(uI.o, {
                                  ref: I,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dj.yE,
                              })
                            : (0, i.jsx)(p.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dj.yE,
                                  children: k,
                              }),
                    }),
                ],
            }),
    });
}
let dw = { second: 1e3, minute: 6e4 };
function dk(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dw[t];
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
var dA = n(719374);
function dC(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dk(t);
    return (0, i.jsx)(p.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dA.$,
        "data-conjure-turn-timer": !0,
        children: (0, iR.C7)(l),
    });
}
function dS(e) {
    let { startedAt: t } = e,
        n = dk(t, "minute");
    return (0, i.jsx)(n2.A, { role: "timer", children: (0, iR.Us)(n) });
}
var dI = n(885574),
    dN = n(242779),
    dE = n(436804);
function d_(e) {
    return e.toLocaleString();
}
function dM(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: dE.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: dE.mf,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [d_((0, dN.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(p.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    d_(n.input_tokens),
                    " in \xb7 ",
                    d_(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${d_(n.cache_creation_input_tokens)} cache write \xb7 ${d_(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dP(e) {
    let { project: t } = e,
        n = (0, dN.wU)(t.compaction),
        l = (0, dN.wU)(t.classifier),
        r = (0, dN.wU)(t.image),
        a = (0, dN.wV)(t.orchestrator, t.codegen),
        s = (0, dN.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: dE.si,
        role: "dialog",
        "aria-label": ev.intl.string(ex.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: dE.Q$,
                children: (0, i.jsxs)("div", {
                    className: dE.mf,
                    children: [
                        (0, i.jsxs)(p.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [d_((0, dN.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(p.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dM, { label: ev.intl.string(ex.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dM, { label: ev.intl.string(ex.default.ANCEo3), usage: n }),
            (0, i.jsx)(dM, { label: ev.intl.string(ex.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dM, { label: ev.intl.string(ex.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: dE.mf,
                children: [
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ev.intl.string(ex.default["8OUg09"]),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dN.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dN.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dR(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dP, { project: t }),
        children: (e) =>
            (0, i.jsx)(eA.D, {
                innerRef: n,
                className: dE.Y$,
                "aria-label": ev.intl.string(ex.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dI.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dT = n(990250);
function dL(e) {
    let { queued: t } = e,
        n = ev.intl.string(ex.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dT.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dT.wx,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(nz.Ch, {
                className: dT.XG,
                children: (0, i.jsx)("ul", {
                    className: dT.p_,
                    children: t.map((e) => (0, i.jsx)(d$, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function d$(e) {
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
              className: dT.AS,
              children: (0, i.jsx)(p.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: ev.intl.string(ex.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dT.AS,
              children: [
                  (0, i.jsx)(p.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dT.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(lG.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: ev.intl.string(l ? ex.default.nEMoeN : ex.default["W+la29"]),
                            "aria-expanded": l,
                            onClick: () => r((e) => !e),
                        })
                      : null,
              ],
          });
}
function dD(e) {
    let { queued: t, className: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dL, { queued: t }),
        children: (e) =>
            (0, i.jsx)(eA.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, i.jsx)(p.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: ev.intl.formatToPlainString(ex.default.REnNUn, { count: t.length }),
                }),
            }),
    });
}
var dO = n(997421);
function dq(e) {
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
        v = (0, eU.Zv)(t),
        b = (0, c.bG)([tH.A], () => tH.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, dp.E8)(e) || e === ev.intl.string(ex.default.mKK6wB) || e === ev.intl.string(ex.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, dp.uc)(h),
        A = null != s,
        C = s ?? (n ? l : void 0),
        S = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: dO.jf,
        children: [
            (0, i.jsxs)("div", {
                className: dO.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || u || v || b
                        ? (0, i.jsx)(dy, {
                              activity: d,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: A,
                              recalling: u,
                              controlling: v,
                              publishPending: b && S,
                              publishing: b,
                              spoken: j,
                              onSpokenChange: w,
                          })
                        : null,
                    null != C ? (0, i.jsx)(dC, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(dS, { startedAt: C }) : null,
            0 === x.length ? null : (0, i.jsx)(dD, { queued: x, className: o()(dO.BP, dO.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: dO.BP,
                      children: [
                          (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": k.aria,
                              children: k.text,
                          }),
                          (0, i.jsx)(dR, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ev.intl.formatToPlainString(ex.default["tCo+ZM"], { status: (0, dp.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: dO.XF,
                      children: (0, dp.Db)(g),
                  }),
        ],
    });
}
var dF = n(698638),
    dG = n(608711);
let dU = [ev.intl.string(ex.default["9w+Chc"]), ev.intl.string(ex.default.WAvmdq), ev.intl.string(ex.default.SKsrzl)];
function dz(e) {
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
        m = (0, c.bG)([r3.A], () => r3.A.getMessages(l), [l]),
        h = (0, c.bG)([eD.Ay], () => eD.Ay.getConnState(l), [l]),
        g = (0, c.bG)([r3.A], () => r3.A.getProjectUsage(l), [l]),
        v = (0, c.bG)([r3.A], () => r3.A.getThinkingActivity(l), [l]),
        b = (0, c.bG)([r3.A], () => r3.A.isCompacting(l), [l]),
        j = (0, c.bG)([r3.A], () => r3.A.isSaving(l), [l]),
        y = (0, c.bG)([rL.A], () => rL.A.getModelSettings(l), [l]),
        w = a.useRef(null),
        k = a.useRef(null),
        C = a.useRef(null),
        S = a.useRef(null),
        {
            stickToBottomRef: N,
            pinned: E,
            atBottom: _,
            unpin: M,
            pinToBottom: P,
            scrollToBottom: R,
            releasePinHold: T,
            showsLatest: L,
            showsLatestRef: $,
            handleShowsLatestChange: D,
            updatePin: q,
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
                    for (let e of dm) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dm) t.removeEventListener(e, f);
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
        })(k),
        F = a.useCallback(() => {
            (P(), C.current?.showLatest(R));
        }, [P, R]),
        G = a.useCallback(() => {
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
            (T(), $.current ? e() : C.current?.showLatest(e));
        }, [T, $]),
        z = a.useCallback(() => {
            (q(), C.current?.handleScroll());
            let e = S.current;
            null != e && (e.position = N.current ? null : (C.current?.snapshot() ?? null));
        }, [q, N]),
        B = a.useContext(eZ.A) === l;
    a.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eJ.A.getProjectView(l).chatScroll };
        return ((S.current = e), () => (0, eQ.g7)(l, { chatScroll: e.position }));
    }, [B, l]);
    let K = a.useRef(!B);
    (a.useLayoutEffect(() => {
        if (K.current || !(0, nX.i_)(m)) return;
        K.current = !0;
        let e = eJ.A.getProjectView(l).chatScroll;
        null != e && C.current?.restore(e) !== !0 && null != S.current && (S.current.position = null);
    }, [m, l]),
        a.useLayoutEffect(() => {
            let e = w.current;
            if (null == e) return;
            let t = k.current?.getScrollerNode(),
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
                    r && (N.current ? R() : C.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [R, N]),
        a.useEffect(() => {
            (0, eD.ensureConnection)(l);
        }, [l]),
        (0, ij.E1)(l, (0, nH.j)()));
    let W = U(l),
        H = (function (e) {
            let t = (0, ti.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([rn.A], () => (null == n ? null : (rn.A.getGuild(n)?.name ?? null))),
                [r, i] = a.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: ev.intl.format("channel" === s ? ex.default["1cm4fj"] : ex.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(l),
        V = (function (e) {
            let t = (0, c.bG)([ig.A], () => ig.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : ip.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = ih.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? ev.intl.format(ex.default["bw/n4C"], { helpdeskURL: e })
                            : ev.intl.format(ex.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: ev.intl.formatToPlainString(ex.default.GHgG2B, { percent: l, limit: n }) };
        })(l),
        X =
            ((t = (0, c.bG)([rJ.A], () => rJ.A.getFailure(l))),
            (n = a.useCallback(() => (0, r0.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: ev.intl.format(ex.default.Up6Ssw, { reason: t }),
                      retry: { text: ev.intl.string(ex.default["ywA+ET"]), onClick: n },
                  }),
        Y = (0, c.bG)([rJ.A], () => rJ.A.getSetupStartedAt(l), [l]),
        Z = a.useCallback(
            (e, t) => {
                (F(), (0, eD.dv)(l, e, t));
            },
            [F, l],
        ),
        Q = a.useCallback(
            (e, t, n) => {
                null != n && F();
                let r = n ?? Z;
                0 === W.annotations.length
                    ? r(e, t)
                    : (r(
                          (function (e) {
                              let { annotations: t, metaComment: n, context: l } = e,
                                  r = t.filter((e) => A(e.comment)),
                                  i = [];
                              if (
                                  (i.push(
                                      `My design feedback: ${1 === r.length ? "1 comment" : `${r.length} comments`} on the app.`,
                                  ),
                                  null != l)
                              ) {
                                  let e = l.title.trim(),
                                      t = "" !== e ? `${e} (${l.url})` : l.url;
                                  (i.push(`Page: ${t}, viewport ${l.viewport.width}x${l.viewport.height}.`),
                                      i.push(
                                          "Element coordinates below are viewport coordinates in that frame. The refs come from one snapshot taken when this feedback was collected, so re-snapshot before acting on them.",
                                      ));
                              }
                              r.forEach((e, t) => {
                                  let n;
                                  (i.push(""),
                                      i.push(`${t + 1}. ${I(e.target)}`),
                                      i.push(
                                          `   Feedback: ${(n = e.comment.trim()).length <= 1e3 ? n : `${n.slice(0, 1e3)}\u{2026}`}`,
                                      ));
                              });
                              let a = n.trim();
                              return ("" !== a && (i.push(""), i.push(`Note for the whole batch: ${a}`)), i.join("\n"));
                          })({ annotations: W.annotations, metaComment: e, context: W.context }),
                          t,
                      ),
                      O(l));
            },
            [W, F, Z, l],
        ),
        J = a.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of lc)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eD.re)(e, l.nonce),
                        (function (e) {
                            let t = lc.get(e);
                            (lc.delete(e), lf(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                r3.A.isThinking(l)) &&
                (0, eD.fu)(l);
        }, [l]),
        ee = a.useCallback(
            (e) => {
                (F(), (0, lh.RQ)(l, e.implementation_prompt));
            },
            [F, l],
        ),
        et = a.useCallback(
            (e) => {
                (F(), (0, lh.RQ)(l, e));
            },
            [F, l],
        ),
        [en, el] = (function (e) {
            let [t, n] = a.useState(() => iw(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? iw(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        er = a.useCallback(() => Z(ev.intl.string(ex.default["t5CN3+"])), [Z]),
        ei = a.useCallback(
            (e, t, n) => {
                (F(), (0, lh.RQ)(l, e, { clarificationAnswers: t, attachments: n }));
            },
            [F, l],
        ),
        ea = a.useCallback((e) => (0, r$.X)(l, e), [l]),
        es = a.useCallback((e) => (0, t8.vX)(l, e), [l]),
        eu = a.useCallback((e) => (0, ne.gn)(l, "chat", Array.from(e), es), [l, es]),
        eo = r?.status === "restoring",
        ec = "open" === h && !eo,
        ed = m[m.length - 1],
        ef = null != ed && "assistant" === ed.role && null != ed.proposal,
        em = ed?.role === "assistant" ? (ed.proposal ?? null) : null,
        eh = a.useCallback(() => {
            (F(), null != em && rK(l, em), (0, lh.RQ)(l, ev.intl.string(ex.default.Zc7gML)));
        }, [F, l, em]),
        [eg, ep] = a.useState(null),
        eb = a.useMemo(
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
        ej = null != eb && eb.id !== eg ? eb : null,
        ey = a.useCallback(() => {
            null != ej && ep(ej.id);
        }, [ej]),
        [ew, eA] = a.useState(null),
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
                                summary: ev.intl.string(ex.default["o2++BO"]),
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
        eS = ed?.appBuildRequest != null && (0, nX.BL)(ed) && ed.appBuildRequest.id !== ew ? ed.appBuildRequest : null,
        eI = eC.request ?? (null == ej ? eS : null),
        eN = null == eC.request ? ej : null,
        eE = null != eI && eI === eC.request,
        { close: e_, sent: eM } = eC,
        eP = eC.request?.id,
        eR = a.useCallback(() => {
            eE ? e_() : null != eI && eA(eI.id);
        }, [eI, eE, e_]),
        eT = a.useCallback(
            (e) => {
                (null != eP && eM(eP),
                    (0, d.P0)({
                        text: ev.intl.formatToPlainString(ex.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eP, eM],
        ),
        eL = (function (e, t) {
            let n = (0, c.bG)([r2.A], () => r2.A.getSettings(e), [e]),
                l = it(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : io;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nX.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, r1.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = il(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: ii(e.id, t, l),
                                              superseded: ir(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = iu(i, t);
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
        [e$, eO] = a.useState(null),
        eq = eN?.id ?? eI?.id,
        eF = null != ej || null != eI;
    a.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = e$?.firstElementChild;
        if (null == e$ || null == e || !(0, t5.vq)(t, HTMLElement) || null == eq) return;
        function n() {
            N.current && R();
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
    }, [e$, eq, k, R, N]);
    let eG = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([r3.A], () => r3.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([r3.A], () => r3.A.isHistoryUnavailable(l), [l]),
            connState: h,
        }),
        eU = !(0, nX.i_)(m),
        ez = "loading" === eG && eU,
        eB = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dU[e % dU.length];
        }, [l]),
        eK = ef ? ev.intl.string(ex.default.Zc7gML) : "greeting" === eG && eU ? eB : null,
        eW = a.useMemo(() => {
            for (let e = m.length - 1; e >= 0; e--) {
                let t = m[e];
                if ("assistant" === t.role && !(0, nX.BL)(t)) return t;
            }
        }, [m]),
        eH = null != eW,
        eV = (0, rW.XY)(l, f, eH, en),
        eX = a.useMemo(() => m.filter((e) => "user" === e.role && "queued" === e.disposition), [m]),
        eY = null != eW ? (0, ix.S)(eW) : void 0,
        e0 = ef && ec ? eh : void 0,
        e1 = a.useCallback(() => {
            (F(), (0, lh.RQ)(l, ev.intl.string(ex.default.EMgIuY)));
        }, [F, l]),
        [e2, e3] = a.useState(null),
        [e4, e5] = a.useState(eH);
    (e4 !== eH && (e5(eH), eH || e3(null)),
        a.useEffect(() => {
            if (!eH) return;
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
        }, [eH, eW?.steps, L]));
    let e7 = L ? e2 : "bottom",
        e8 = a.useMemo(() => (null != eW ? (0, nZ.b9)(eW.steps) : ""), [eW]),
        e6 = a.useMemo(() => (null != eW ? ((0, nV.lt)(eW.steps) ?? eW.todos) : void 0), [eW]),
        e9 = eW?.provisionalTodo,
        te = null != eW && nY(eW),
        tt = a.useMemo(() => {
            var e;
            return null != eW ? ((e = eW.steps), iO((0, nV.Jf)(e, !0).tasks)) : void 0;
        }, [eW]);
    return (0, i.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: dG.TE,
        children: [
            ec
                ? (0, i.jsx)(nW.A, {
                      title: ev.intl.string(ex.default.gy7byi),
                      description: ev.intl.string(ex.default["dkv/WO"]),
                      icons: dF.ir,
                      onDrop: eu,
                  })
                : null,
            (0, i.jsx)(lo, {
                onJumpToActivity: G,
                line: e8,
                placement: eH && "top" === e7 ? "top" : null,
                todos: e6,
                todosLive: te,
                provisionalTodo: e9,
                agents: tt,
            }),
            (0, i.jsxs)("div", {
                className: dG.JX,
                children: [
                    (0, i.jsx)(nz.Ch, {
                        ref: k,
                        onScroll: z,
                        scrollbarGutter: ez ? "both-edges" : "stable",
                        className: _ ? dG.N$ : `${dG.N$} ${dG.hB}`,
                        children: (0, i.jsx)(iv.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(dg, {
                                projectId: l,
                                messages: m,
                                emptyState: eG,
                                liveClarificationId: eN?.id,
                                onPickIdea: ec ? ee : void 0,
                                onAskForIdeas: ec ? er : void 0,
                                draftHasText: en,
                                onApprovePlan: ec ? e1 : void 0,
                                onRestoreVersion: eo || eH ? void 0 : s,
                                onCardReply: ec ? et : void 0,
                                scrollerRef: k,
                                stickToBottomRef: N,
                                pinned: E,
                                onUnpin: M,
                                onPinToBottom: P,
                                onScrollToBottom: R,
                                handleRef: C,
                                onShowsLatestChange: D,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: dG.NJ,
                        children: (0, i.jsx)(dq, {
                            projectId: l,
                            thinking: eH,
                            turnStartedAt: eY,
                            restoring: eo,
                            remixStartedAt: Y,
                            recalling: ez,
                            thinkingActivity: v,
                            compacting: b,
                            saving: j,
                            projectUsage: g,
                            connState: h,
                            queued: eX,
                        }),
                    }),
                    null == eN
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eO,
                              className: dG.B5,
                              children: (0, i.jsx)(
                                  rT,
                                  { projectId: l, clarification: eN, onSubmit: ec ? ei : void 0, onDismiss: ey },
                                  eN.id,
                              ),
                          }),
                    null == eI
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eO,
                              className: dG.B5,
                              children: (0, i.jsx)(
                                  lw,
                                  { projectId: l, request: eI, canSend: ec, onDismiss: eR, onSent: eE ? eT : void 0 },
                                  eI.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dG.Jx,
                children: [
                    (0, i.jsx)(lo, {
                        onJumpToActivity: G,
                        line: e8,
                        placement: eH && "bottom" === e7 ? "bottom" : null,
                        todos: e6,
                        todosLive: te,
                        provisionalTodo: e9,
                        agents: tt,
                    }),
                    0 === W.annotations.length
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dG.g0,
                              "data-testid": "conjure-design-pending",
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: ev.intl.formatToPlainString(ex.default["7b49dS"], {
                                          count: W.annotations.length,
                                      }),
                                  }),
                                  (0, i.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: ev.intl.string(ex.default["5zG+CR"]),
                                  }),
                                  (0, i.jsx)(x.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: ev.intl.string(ex.default["/zOv9+"]),
                                      onClick: () => O(l),
                                  }),
                              ],
                          }),
                    null == eV ? null : (0, i.jsx)(rQ, { pending: eV }, eV.publishTurnId),
                    null == X
                        ? null
                        : (0, i.jsx)("div", {
                              className: dG.qB,
                              children: (0, i.jsx)(nB.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: X.message,
                                  action: X.retry,
                              }),
                          }),
                    null == H
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dG.Db,
                              children: [
                                  (0, i.jsx)(nB.w, { type: "warning", role: "status", message: H.message }),
                                  (0, i.jsx)("div", {
                                      className: dG.jU,
                                      children: (0, i.jsx)(ek.m, {
                                          text: ev.intl.string(ev.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(ty.K, {
                                              "aria-label": ev.intl.string(ev.t.WAI6xu),
                                              icon: nK.XSmallIcon,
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
                              className: dG.qB,
                              children: (0, i.jsx)(nB.w, {
                                  type: V.blocked ? "critical" : "warning",
                                  role: V.blocked ? "alert" : "status",
                                  message: V.message,
                              }),
                          }),
                    null == eL.ask ? null : (0, i.jsx)(im, { projectId: l, ask: eL.ask, onDismiss: eL.dismiss }),
                    (0, i.jsx)(ov, {
                        projectId: l,
                        escapeScopeRef: o,
                        canSend: ec,
                        running: eH,
                        restoring: eo,
                        onSend: Q,
                        hasPendingContext: W.annotations.length > 0,
                        onInterrupt: ec ? J : void 0,
                        onUploadFile: es,
                        onImport: u,
                        onSendToOtherProjects: eF ? void 0 : eC.open,
                        onApprove: e0,
                        suggestion: eK,
                        questionOpen: eF,
                        secretPending: eL.ask?.form.kind === "keys",
                        modelSettings: y,
                        onModelSettingsChange: ea,
                        onDraftHasTextChange: el,
                        aiPaused: V?.blocked === !0,
                        visible: f,
                    }),
                ],
            }),
        ],
    });
}
var dB = n(283973);
function dK(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [tl.Ay],
            () => {
                let e = tl.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, tl.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = a.useRef(null);
    if (null == l) return null;
    let s = ev.intl.string(ex.default["08CnFY"]);
    return (0, i.jsx)(tj.Q, {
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
            return (0, i.jsx)(t2.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: dB.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var dW = n(761508),
    dH = n(209695),
    dV = n(207438),
    dX = n(683438),
    dY = n(564218),
    dZ = n(488412),
    dQ = n(667931);
function dJ(e, t) {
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
var d0 = n(36986),
    d1 = n(311540),
    d2 = n(747653),
    d3 = n(234096);
function d4(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var d5 = n(296032),
    d7 = n(872892);
let d8 = { running: d7.Vf, ok: d7.mo, error: d7.Sr };
function d6(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${d7.Om} ${d8[t]}`, role: "img", "aria-label": dZ.Pv[t] });
}
function d9(e, t) {
    (0, eW.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function fe(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(eA.D, {
        className: d7.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: d7.sU,
                children: [
                    (0, i.jsx)(d6, { status: (0, dQ.lQ)(t) }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: d7._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, dZ.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(p.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, dZ.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function ft(e) {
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
            (0, dY.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tj.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tv.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tb.rX, {
                    children: (0, i.jsx)(tb.Dr, {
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
            return (0, i.jsx)(ty.K, {
                ...e,
                buttonRef: l,
                icon: a3.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fn(e) {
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
            ((t = (0, c.yK)([c3.A], () => c3.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [tl.Ay],
                () => {
                    let e = tl.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([d2.A], () => d2.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, d3.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => dJ(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        dJ(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(d4(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(d4(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, d1.J)(d0.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return x.isEmpty
        ? (0, i.jsxs)("div", {
              className: d7.Ie,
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
              className: d7.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: d7.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: d7.fH,
                              children: (0, i.jsx)(dX.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(ft, { projectId: m, traces: x.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nz.Ch, {
                      className: d7.XG,
                      children: [
                          (0, i.jsx)(d5.A, { stats: x.workerStats }),
                          0 === x.entries.length
                              ? (0, i.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: d7.p_,
                                    "aria-label": "Traces",
                                    children: x.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(fe, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eW.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            d9(e, t.trace.id);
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
function fl(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fr(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fi(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fa(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fs(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fu(e) {
    return ev.intl.string("preview" === e ? ex.default["2yLYlG"] : ex.default.eiAi57);
}
let fo = ["all", "preview", "stable", "web"];
function fc(e) {
    switch (e.reason) {
        case "local":
            return ev.intl.string(ex.default.mUeKML);
        case "unconfigured":
            return ev.intl.string(ex.default.bGefb5);
        case "unauthorized":
            return ev.intl.string(ex.default.KLx6Bb);
        default:
            return null != e.detail
                ? ev.intl.formatToPlainString(ex.default.t09Q6q, { detail: e.detail })
                : ev.intl.string(ex.default["t+tG59"]);
    }
}
function fd(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ev.intl.formatToPlainString(ex.default["XO/bN4"], {
              p50: fl(e.memory_p50_bytes ?? 0),
              p999: fl(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let ff = {
    db: () => ex.default["7l+DFG"],
    db_preview: () => ex.default.FAuffi,
    runtime: () => ex.default["Gkl+ab"],
    runtime_preview: () => ex.default.ynpJzv,
    bot: () => ex.default["5/i0cj"],
    bot_preview: () => ex.default.m2jsnw,
};
var fm = n(911608),
    fh = n(177427);
function fg(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fh.KE,
        children: [
            (0, i.jsx)("div", {
                className: fh.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(n0.y, { type: n0.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: ev.intl.string(ex.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ev.intl.formatToPlainString(ex.default.INVO50, { time: fa(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(x.$, { variant: "secondary", size: "sm", text: ev.intl.string(ex.default.oKEgiu), onClick: l }),
        ],
    });
}
function fp(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: fh.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(p.E, { variant: "body-xs/semibold", color: "text-muted", className: fh.Gf, children: t }),
            n,
        ],
    });
}
function fx(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: fh.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fh.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: fh.kS,
                        children: [a, (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: fh.kS,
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
function fv(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: fh.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fh.x7,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fm.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fh.dh : void 0,
            }),
        ],
    });
}
function fb(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(fx, {
            label: ev.intl.string(ex.default.SXP7pD),
            value: ev.intl.string(ex.default.E5hKVi),
            hint: fc(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(fx, {
            label: ev.intl.string(ex.default.SXP7pD),
            value: "\u2014",
            hint: ev.intl.string(ex.default.AGvoMJ),
        });
    let l = fd(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fx, { label: ev.intl.string(ex.default["H/X+FI"]), value: fr(n.cpu_ms) }),
            null != l && (0, i.jsx)(fx, { label: ev.intl.string(ex.default.lmFmMO), value: l }),
        ],
    });
}
function fj(e) {
    let { analytics: t } = e,
        n = ev.intl.string(ex.default.LoZwWn);
    if ("ok" !== t.status)
        return (0, i.jsx)(fp, {
            title: n,
            children: (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: fc(t) }),
        });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? ff[t] : null) ? ev.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(fp, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ev.intl.string(ex.default.AGvoMJ),
                  })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          fx,
                          {
                              label: n,
                              value: ev.intl.formatToPlainString(ex.default["w/2voO"], { cpu: fr(t.cpu_ms) }),
                              hint: fd(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
var fy = n(678708),
    fw = n(414499),
    fk = n(714800),
    fA = n(81466),
    fC = n(424383),
    fS = n(816943),
    fI = n(268791),
    fN = n(514042),
    fE = n(738188),
    f_ = n(872351),
    fM = n(708988),
    fP = n(150934),
    fR = n(417270);
let fT = "Restart Agent",
    fL = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function f$(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fD(e, t) {
    return { label: e, value: null != t && "" !== t ? fa(t) : "Unknown", icon: "calendar" };
}
function fO(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fq(e, t, n, l) {
    let [r, i] = fL[n.status];
    return { label: e, value: `${fO(n.bytes)} of ${fO(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fF(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fa(e.at);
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
let fG = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fU(e) {
    let t = `container ${f$(e.local)} \xb7 remote ${f$(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fG[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fi(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fi(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fi(n)} Ahead, ${fi(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fz = ["main", "wip"];
var fB = n(400154);
let fK = {
        checkout: fy.FolderIcon,
        edit: lF.PencilIcon,
        remote: fw.CloudIcon,
        commits: fk.ListNumberedIcon,
        calendar: fA.CalendarIcon,
        save: fC.SaveIcon,
        objects: ur.ServerIcon,
        download: fS.CloudDownloadIcon,
        size: fI.SpeedometerIcon,
        file: fN.FileIcon,
    },
    fW = {
        ok: [uh.CircleCheckIcon, nm.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fE.WarningIcon, nm.A.colors.ICON_FEEDBACK_WARNING],
        error: [u$.CircleXIcon, nm.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [f_.ArrowSmallUpIcon, nm.A.colors.ICON_MUTED],
        behind: [fM.ArrowSmallDownIcon, nm.A.colors.ICON_MUTED],
    };
function fH(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([c3.A], () => c3.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, dV.DK)(t), [t]),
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
                    `Updated ${fa(r)}`,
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
    return (0, i.jsxs)(fp, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: fB.Lj,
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
                    if (!e.running || null != e.localError) return [fF(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fF(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fi(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fz.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fU))
                        : l.push(
                              { label: "Main", value: f$(e.heads.main), icon: "remote" },
                              { label: "WIP", value: f$(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fi(e.commits) : "Unknown", icon: "commits" },
                            fD("Oldest Commit", e.oldest),
                            fD("Newest Commit", e.newest),
                            fF(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fi(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fi(t.loose)} loose (${fl(t.looseBytes)}) \xb7 ${fi(t.packed)} packed in ${n} (${fl(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fi(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fi(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fq(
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
                                  fq("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = fK[r],
                        [u, o] = null != a ? fW[a] : [null, void 0];
                    return (0, i.jsx)(
                        fx,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nm.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fV(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([c3.A], () => c3.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, dV.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = c3.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, dV.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cc.h.dispatch({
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
            let u = a.useCallback(() => (0, dV.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fT,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, eh.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fB.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fB.nM,
                children: [
                    (0, i.jsx)(fP.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fR.RetryIcon,
                        text: fT,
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
                            return `Restarted \xb7 new instance since ${fa(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fa(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function fX(e, t) {
    return (0, i.jsx)(fx, {
        label: e,
        value: ev.intl.formatToPlainString(ex.default.yHJxuP, { count: fi((0, dN.aM)(t)) }),
        hint: `${fi(t.input_tokens)} in \xb7 ${fi(t.output_tokens)} out \xb7 ${fi(t.cache_read_input_tokens)} cache read`,
    });
}
function fY(e) {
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
            handleForceCompaction: S,
            handleForceCompactionOverride: I,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, c.bG)([c3.A], () => c3.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([c3.A], () => c3.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([c3.A], () => c3.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([c3.A], () => c3.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([c3.A], () => c3.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([r3.A], () => r3.A.isThinking(h), [h])),
        (o = a.useCallback(() => (0, dV.Lj)(h), [h])),
        (d = a.useCallback(() => (0, dV.Lj)(h, !0), [h])),
        (f = a.useCallback(() => (0, dV.bq)(h), [h])),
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
        className: fB.Mf,
        children: [
            (0, i.jsx)(fg, { generatedAt: g?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, i.jsx)(fp, {
                title: ev.intl.string(ex.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ev.intl.string(ex.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fx, {
                                      label: ev.intl.string(ex.default["9nqym2"]),
                                      value: fi((0, dN.a7)(E.cost_usd)),
                                      hint: ev.intl.formatToPlainString(ex.default.NCdUIh, { count: fi(E.turns) }),
                                  }),
                                  fX(ev.intl.string(ex.default.xtxP0e), E.orchestrator),
                                  fX(ev.intl.string(ex.default["9Sj3SX"]), E.codegen),
                                  fX(ev.intl.string(ex.default.ANCEo3), (0, dN.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(fx, {
                                          label: ev.intl.string(ex.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fi(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(fp, {
                title: ev.intl.string(ex.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ev.intl.string(ex.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  fX(ev.intl.string(ex.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(fx, {
                                      label: ev.intl.string(ex.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dN.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(fp, {
                title: ev.intl.string(ex.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fv, {
                                      label: ev.intl.string(ex.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: fi,
                                  }),
                                  (0, i.jsx)(fx, {
                                      label: ev.intl.string(ex.default.mRbSns),
                                      value: `${fi(y.tokensBefore)} \u{2192} ${fi(y.tokensAfter)}`,
                                      hint: ev.intl.formatToPlainString(ex.default.Vq3skS, {
                                          count: fi(y.retainedMessages),
                                          time: fa(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? ev.intl.formatToPlainString(ex.default.GMLCNv, { ceiling: fi(P) })
                                      : ev.intl.string(ex.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(fx, {
                            label: ev.intl.string(ex.default["4BX5KK"]),
                            value: `${fi(w.projected)} / ${fi(w.threshold)}`,
                            critical: !0,
                            hint: ev.intl.formatToPlainString(ex.default["6ngCax"], { time: fa(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fB.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ev.intl.string(ex.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: S,
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ev.intl.string(ex.default.wox6Ev);
                                    if ("pending" === e) return ev.intl.string(ex.default.OcPHQ1);
                                    let t = fa(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return ev.intl.formatToPlainString(ex.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ex.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ex.default.YZb4hK
                                              : ex.default.ZoUSVK;
                                    return ev.intl.formatToPlainString(n, {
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
                                            text: ev.intl.string(ex.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ev.intl.string(ex.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fB.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ev.intl.string(ex.default["5qCjBu"]),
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
                                    if ("idle" === e) return ev.intl.string(ex.default.mlok8D);
                                    if ("pending" === e) return ev.intl.string(ex.default["1ugSyK"]);
                                    let t = fa(e.observedAt);
                                    return ev.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ex.default["76mfqO"] : ex.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(fV, { projectId: h }),
                ],
            }),
            (0, i.jsx)(fH, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, i.jsxs)(fp, {
                    title: ev.intl.string(ex.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(fx, {
                                        label: ev.intl.string(ex.default.CLXHAs),
                                        value: fa(M.instance_since),
                                        hint: ev.intl.string(ex.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(fx, {
                                        label: ev.intl.string(ex.default["8V8e1Z"]),
                                        value: fi(M.sockets),
                                    }),
                                    (0, i.jsx)(fx, {
                                        label: ev.intl.string(ex.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ev.intl.string(ex.default.Wv025I)
                                            : ev.intl.string(ex.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(fx, {
                                            label: ev.intl.string(ex.default["3oUYnv"]),
                                            value: fi(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, i.jsx)(fb, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(fp, {
                    title: ev.intl.string(ex.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(fx, {
                            label: ev.intl.string(ex.default.IlDBN3),
                            value: fi(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(fx, {
                            label: ev.intl.string(ex.default["ZdzKR+"]),
                            value: ev.intl.formatToPlainString(ex.default.yHJxuP, {
                                count: fi(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(fx, {
                            label: ev.intl.string(ex.default.cIhN2W),
                            value: ev.intl.formatToPlainString(ex.default.yHJxuP, {
                                count: fi(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(fx, {
                            label: ev.intl.string(ex.default["+fOn/q"]),
                            value: fi(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(fx, { label: ev.intl.string(ex.default.kIHga0), value: fi(_.max_build_attempts) }),
                        (0, i.jsx)(fx, { label: ev.intl.string(ex.default.Iw03yW), value: fi(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var fZ = n(237528),
    fQ = n(629584),
    fJ = n(697361),
    f0 = n(531893);
function f1(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: f0.ut,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ev.intl.string(ex.default.h1SE6R),
              }),
          });
}
function f2(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: f0.qf,
              children: [
                  (0, i.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ev.intl.string(ex.default.h1SE6R),
                  }),
                  (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ev.intl.string(ex.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: f0.qf,
              children: [
                  (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function f3(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: f0.ps,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ev.intl.string(ex.default.V7Ri8H),
              }),
          })
        : null;
}
var f4 = n(109079);
let f5 = a.memo(function (e) {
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
        className: f4.vK,
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: f4.Mt,
                selectable: !0,
                children: (0, fJ.R)(n.ts) ?? n.ts,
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
                className: f4.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: f4.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: f4.Cq, children: (0, i.jsx)(fZ.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: f4.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(fZ.v, {
                                text: ev.intl.string(ex.default.TrC9c8),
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
                                  (0, i.jsxs)(eA.D, {
                                      className: f4.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ev.intl.string(ex.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(n3.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(n4.ChevronSmallRightIcon, {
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
                                                  ev.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? ex.default.kUhyUv
                                                          : ex.default["N+fphl"],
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
                                          className: f4.dF,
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
function f7(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([dH.A], () => dH.A.getLogs(t), [t]),
        l = (0, c.bG)([dH.A], () => dH.A.getHistoryState(t, "logs")),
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
                fo.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fu(e);
                            case "web":
                                return ev.intl.string(ex.default.IVzfVV);
                            default:
                                return ev.intl.string(ex.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: f4.$F,
        children: [
            (0, i.jsxs)("div", {
                className: f4.y4,
                children: [
                    (0, i.jsx)(fQ.I, {
                        look: "pill",
                        "aria-label": ev.intl.string(ex.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: f4.KT,
                        children: (0, i.jsx)(dX.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: ev.intl.string(ex.default["m2+37Y"]),
                            "aria-label": ev.intl.string(ex.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, i.jsx)(f1, { state: l }),
            (0, i.jsxs)(nz.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: f4.sx,
                children: [
                    (0, i.jsx)(f3, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(f2, {
                              state: l,
                              emptyTitle: ev.intl.string(ex.default.S7qlPG),
                              emptyBody: ev.intl.string(ex.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ev.intl.string(ex.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(f5, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
function f8(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(fp, {
            title: t,
            children:
                s.length > 0
                    ? s
                    : (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ev.intl.string(ex.default.umcjif),
                      }),
        })
    );
}
function f6(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(fx, {
                      label: ev.intl.formatToPlainString(ex.default["01ZMS4"], { env: fu(n) }),
                      value: ((t = l.connected), ev.intl.string(t ? ex.default.Wv025I : ex.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(fx, {
                      label: ev.intl.string(ex.default["z1dh+F"]),
                      value: fi(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fa(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(fx, { label: ev.intl.string(ex.default.Iz5GnJ), value: fi(l.guild_count) }),
                  (0, i.jsx)(fx, {
                      label: ev.intl.string(ex.default["7UqtNv"]),
                      value: fi(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ev.intl.formatToPlainString(ex.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fa(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0 &&
                      (0, i.jsx)(fx, {
                          label: ev.intl.string(ex.default["x3+JXJ"]),
                          value: fi(l.dispatch_errors),
                          critical: !0,
                      }),
              ],
          })
        : (0, i.jsx)(fx, { label: fu(n), value: ev.intl.string(ex.default.lTHQss) });
}
function f9(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(fx, {
        label: fu(t),
        value: ev.intl.formatToPlainString(ex.default["Xq+wHT"], {
            requests: fi(n.requests),
            failures: fi(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ev.intl.formatToPlainString(ex.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fa(n.last_failure.at),
                  })
                : ev.intl.formatToPlainString(ex.default["7KlGT6"], { time: fa(n.since) }),
    });
}
function me(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fx, {
                label: ev.intl.formatToPlainString(ex.default["92gVTm"], { env: fu(t) }),
                value: fi(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    fx,
                    {
                        label: ev.intl.formatToPlainString(ex.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? ev.intl.formatToPlainString(ex.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? ev.intl.formatToPlainString(ex.default.wxAWNv, { time: fa(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function mt(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(fx, {
        label: fu(t),
        value: ev.intl.formatToPlainString(ex.default.suAOj9, { calls: fi(n.calls), errors: fi(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function mn(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(fp, {
            title: t,
            children: (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: ev.intl.string(ex.default["Noami/"]),
            }),
        });
    let r = n.cpu_ms_total / n.requests,
        a = n.cpu_ms_total > 0;
    return (0, i.jsxs)(fp, {
        title: t,
        children: [
            (0, i.jsx)(fx, {
                label: ev.intl.string(ex.default.xtD4Zp),
                value: fi(n.requests),
                hint: ev.intl.formatToPlainString(ex.default["7KlGT6"], { time: fa(n.since) }),
            }),
            (0, i.jsx)(fx, { label: ev.intl.string(ex.default.gfRhR3), value: fi(n.errors), critical: n.errors > 0 }),
            a
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fv, {
                              label: ev.intl.string(ex.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fr,
                          }),
                          (0, i.jsx)(fx, {
                              label: ev.intl.string(ex.default.mSKImM),
                              value: fr(r),
                              hint: ev.intl.formatToPlainString(ex.default.JqMU05, {
                                  total: fr(n.cpu_ms_total),
                                  wall: fr(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(fx, {
                      label: ev.intl.string(ex.default.LEJ5r3),
                      value: ev.intl.string(ex.default["2Ekb2b"]),
                      hint: ev.intl.string(ex.default.G0aq7i),
                  }),
            !a &&
                n.wall_ms_total > 0 &&
                (0, i.jsx)(fx, { label: ev.intl.string(ex.default.xvmL1D), value: fr(n.wall_ms_total) }),
            n.exceeded_cpu > 0 &&
                (0, i.jsx)(fx, {
                    label: ev.intl.string(ex.default["4sQYwH"]),
                    value: fi(n.exceeded_cpu),
                    critical: !0,
                }),
            (0, i.jsx)(fx, {
                label: ev.intl.string(ex.default.bQenOy),
                value: fi(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ev.intl.formatToPlainString(ex.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build && (0, i.jsx)(fx, { label: ev.intl.string(ex.default.xgpn4Y), value: fs(n.build) }),
        ],
    });
}
function ml(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ev.intl.string(ex.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: ev.intl.string(ex.default["2yLYlG"]), metrics: l },
                  { key: "stable", label: ev.intl.string(ex.default.eiAi57), metrics: n },
              ];
    return (0, i.jsx)(fp, {
        title: ev.intl.string(ex.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(fx, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(fx, {
                                  label: ev.intl.formatToPlainString(ex.default.u7kJJ4, { env: n }),
                                  value: fl(l.r2_bytes),
                                  hint: ev.intl.formatToPlainString(
                                      l.r2_truncated ? ex.default.lH0oQw : ex.default.m9h02S,
                                      { count: fi(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes &&
                                  (0, i.jsx)(fv, {
                                      label: ev.intl.formatToPlainString(ex.default.mnbPqt, { env: n }),
                                      used: l.db_bytes,
                                      max: s.db_bytes,
                                      formatValue: fl,
                                  }),
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mr(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fB.Mf,
        children: [
            (0, i.jsx)(fg, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(mn, {
                            title: ev.intl.string(ex.default.o5xzvl),
                            metrics: t.worker.preview,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(mn, {
                            title: ev.intl.string(ex.default.n2X3ZK),
                            metrics: t.worker.stable,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(ml, { status: t }),
                        null != t.bot &&
                            (0, i.jsx)(f8, {
                                title: ev.intl.string(ex.default["7mahem"]),
                                preview: t.bot.preview,
                                stable: t.bot.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f6, { env: e, bot: t }),
                            }),
                        null != t.outbound &&
                            (0, i.jsx)(f8, {
                                title: ev.intl.string(ex.default.THneIO),
                                preview: t.outbound.preview,
                                stable: t.outbound.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f9, { env: e, metrics: t }),
                            }),
                        null != t.runtime &&
                            (0, i.jsx)(f8, {
                                title: ev.intl.string(ex.default.vboq04),
                                preview: t.runtime.preview,
                                stable: t.runtime.stable,
                                renderEnv: (e, t) => (0, i.jsx)(me, { env: e, runtime: t }),
                            }),
                        null != t.ai &&
                            (0, i.jsx)(f8, {
                                title: ev.intl.string(ex.default.UzhuEq),
                                preview: t.ai.preview,
                                stable: t.ai.stable,
                                renderEnv: (e, t) => (0, i.jsx)(mt, { env: e, metrics: t }),
                            }),
                        null != t.analytics && (0, i.jsx)(fj, { analytics: t.analytics }),
                        (0, i.jsxs)(fp, {
                            title: ev.intl.string(ex.default.fQMpFp),
                            children: [
                                (0, i.jsx)(fx, {
                                    label: ev.intl.string(ex.default["2yLYlG"]),
                                    value:
                                        null != t.deployments.preview_build
                                            ? fs(t.deployments.preview_build)
                                            : "\u2014",
                                }),
                                (0, i.jsx)(fx, {
                                    label: ev.intl.string(ex.default.eiAi57),
                                    value:
                                        null != t.deployments.stable_build ? fs(t.deployments.stable_build) : "\u2014",
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var mi = n(592465);
function ma(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eG.BQ)(),
        [r, s] = a.useState(() => (l && eq?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([c3.A], () => c3.A.getStatus(t), [t]),
        o = (0, c.bG)([c3.A], () => c3.A.getFetchState(t), [t]),
        f = a.useCallback(() => {
            ((0, dV.R7)(t), (0, dV.DK)(t));
        }, [t]);
    (a.useEffect(() => f(), [f]), a.useEffect(() => (0, eD.Rw)(t), [t]));
    let m = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eq || eq.projectId !== e) return null;
            let { traceId: t } = eq;
            return ((eq = null), t);
        })(t);
        return null != e && (d9(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        m();
    }, [m]),
        eF(t, () => {
            m() && s("trace");
        }));
    let h = a.useCallback(() => {
            (0, cT.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: c3.A.getStatus(t),
                        last_turn_usage: c3.A.getLastTurnUsage(t),
                        last_compaction: c3.A.getLastCompaction(t),
                        last_compaction_decline: c3.A.getLastCompactionDecline(t),
                        timing_traces: c3.A.getTimingTraces(t),
                        logs: dH.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: ev.intl.string(ex.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = ev.intl.string(ex.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: mi.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(t2.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t2.Ay.Icon, {
                            icon: cM.CopyIcon,
                            tooltip: ev.intl.string(ex.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(t2.Ay.Icon, {
                            icon: nK.XSmallIcon,
                            tooltip: ev.intl.string(ev.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(t2.Ay.ChannelIcon, { icon: cR.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(t2.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: mi.rf,
                children: [
                    (0, i.jsxs)(dW.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ev.intl.string(ex.default.RvvWIh),
                        className: mi.vR,
                        children: [
                            (0, i.jsx)(dW.V.Item, { id: "logs", children: ev.intl.string(ex.default["+VRYCm"]) }),
                            (0, i.jsx)(dW.V.Item, { id: "worker", children: ev.intl.string(ex.default["50D0FZ"]) }),
                            (0, i.jsx)(dW.V.Item, { id: "agent", children: ev.intl.string(ex.default.UkbTK1) }),
                            l ? (0, i.jsx)(dW.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(f7, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(mr, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, i.jsx)(fn, { projectId: t })
                            : (0, i.jsx)(fY, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var ms = n(365912),
    mu = n(873715);
function mo(e) {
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
}
n(884868);
let mc = Object.freeze({ x: -1, y: -1 });
function md(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = mo(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var mf = n(192888);
function mm(e, t) {
    return (0, mf.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(md, () => ({ status: "failed" }));
}
var mh = n(108308);
let mg = { x: 25, y: 21 };
function mp(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mx(e, t, n, l) {
    let r = mp(e, n, l);
    return { x: r.left + r.width * t.x, y: r.top + r.height * t.y };
}
function mv(e, t) {
    return {
        left: Math.min(Math.max(e.x - 12, t.left), t.left + t.width - 24),
        top: Math.min(Math.max(e.y - 12, t.top), t.top + t.height - 24),
    };
}
function mb(e) {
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
function mj(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o, annotations: d } = U(u),
        f = (0, eU.Zv)(u),
        m = (0, eW.Rv)(),
        h = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        g = h?.id ?? null,
        [v, b] = a.useState(null),
        [y, w] = a.useState(!1),
        [_, M] = a.useState(!1),
        [P, R] = a.useState(null),
        [$, D] = a.useState(!1),
        G = a.useRef(null),
        z = a.useRef(null),
        B = a.useRef(null),
        [K, W] = a.useState(null),
        [H, V] = a.useState(!1),
        [X, Y] = a.useState(null),
        [Z, Q] = a.useState(null),
        J = a.useRef(!1),
        [ee, et] = a.useState(!1),
        [en, el] = a.useState(null),
        ei = o && !f && !m;
    null == X || (ei && X.projectId === u) || Y(null);
    let ea = X?.projectId ?? null;
    a.useEffect(() => {
        if (null != ea) return () => (0, lh.xJ)(ea, "design");
    }, [ea]);
    let es = ni(r, ei);
    a.useEffect(() => {
        if (!ei || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void M(!0);
        (w(!0), M(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mu.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    w(!1);
                    let n = "completed" === t.status ? mb(t.response) : null;
                    null == n ? M(!0) : (b(n), q(u, { url: n.url, title: n.title, viewport: n.viewport }));
                },
                () => {
                    e && (w(!1), M(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [ei, r, u]);
    let eo = a.useRef(null);
    (a.useEffect(() => {
        if (!ei || null == es || null == u) return;
        if (null == v) {
            eo.current = es;
            return;
        }
        if (nr(eo.current, es)) return;
        let e = window.setTimeout(() => {
            let e = r();
            if (null == e) return;
            eo.current = es;
            let t = [];
            for (let e = 0; e < d.length; e += 24) t.push(d.slice(e, e + 24));
            (0 === t.length && t.push([]),
                t.forEach((t, n) => {
                    let l = t.map((e) => ({
                        action: "locate",
                        target: { ref: e.target.ref, selector: e.target.path },
                    }));
                    (0, mu.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                        steps: l.length > 0 ? l : [{ action: "snapshot" }],
                        snapshot: 0 === n && l.length > 0,
                        timeoutMs: 8e3,
                        passive: !0,
                    }).then((e) => {
                        let n;
                        if ("completed" !== e.status || !em.current) return;
                        let l = mb(e.response);
                        null != l && (b(l), q(u, { url: l.url, title: l.title, viewport: l.viewport }));
                        let r = new Map();
                        (e.response.results.forEach((e, n) => {
                            let l = t[n];
                            if (null == l || "locate" !== e.action || !e.ok) return;
                            let i = mo(e.element);
                            null != i && r.set(l.id, i);
                        }),
                            (n = T(u)).active &&
                                0 !== r.size &&
                                L(u, {
                                    ...n,
                                    annotations: n.annotations.map((e) => {
                                        let t = r.get(e.id);
                                        return null == t ? e : { ...e, target: t };
                                    }),
                                }));
                    });
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [ei, es, v, d, u, r]),
        a.useEffect(() => {
            if (!ei)
                return () => {
                    (R(null), Y(null), el(null), b(null));
                };
        }, [ei]));
    let ec = a.useRef(null),
        ed = a.useRef(null),
        ef = a.useRef(!1),
        em = a.useRef(!1);
    a.useEffect(() => {
        ((em.current = ei), ei || ((ec.current = null), (ed.current = null), (B.current = null), D(!1)));
    }, [ei]);
    let eh = a.useCallback(
            function e() {
                if (ef.current) return;
                let t = ec.current;
                if (null == t) return;
                ec.current = null;
                let n = r();
                null != n &&
                    ((ef.current = !0),
                    mm(n, t).then((t) => {
                        if (((ef.current = !1), em.current)) {
                            if ("picked" !== t.status || mS(t.target, ey.current.rect, ey.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? R(null)
                                    : "unsupported" === t.status && V(!0);
                            else {
                                let e = C(t.target);
                                (W((t) => (mC(t, e) ? t : e)),
                                    R((e) => {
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
        eg = a.useCallback(() => {
            if (null == X) return;
            let e = !J.current;
            (Q({ at: X.at, label: X.label, draft: X.draft, instant: e }), et(e), Y(null));
        }, [X]);
    (a.useEffect(() => {
        if (!ee) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => et(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [ee]),
        a.useEffect(() => {
            if (null == Z) return;
            let e = setTimeout(() => Q(null), mk);
            return () => clearTimeout(e);
        }, [Z]));
    let ep = null == v || null == es || v.viewport.width < 1 ? 1 : es.width / v.viewport.width,
        eb = null != v || _,
        ej = a.useMemo(() => v?.elements ?? [], [v]),
        ey = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        ey.current = { rect: es, scale: ep };
    }, [es, ep]);
    let ew = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lh.xJ)(u, "design"),
                    el(null),
                    (J.current = !1),
                    Y({ projectId: u, target: e, anchor: t, draft: "", at: n, label: C(e) }));
            },
            [u],
        ),
        ek = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / ep, y: (e.clientY - t.top) / ep }), [ep]),
        eA = a.useCallback(() => {
            let e = B.current;
            if (null == e) return;
            let t = G.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = z.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(eA);
    let eC = a.useCallback(
            (e) => {
                if (null == es || null != en) return;
                if (((B.current = { x: e.clientX, y: e.clientY }), eA(), D(!0), null != X)) {
                    (Math.abs(e.clientX - X.at.x) > mA || Math.abs(e.clientY - X.at.y) > mA) && (J.current = !0);
                    return;
                }
                if (!eb) return void R(null);
                let t = ek(e, es);
                if (H) {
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
                        })(ej, t.x, t.y),
                        n = null != e && mS(e, es, ep) ? null : e;
                    if (null != n) {
                        let e = C(n);
                        W((t) => (mC(t, e) ? t : e));
                    }
                    R((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = ed.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((ed.current = n), (ec.current = n), eh());
            },
            [es, ep, eb, ek, H, ej, X, en, eA, eh],
        ),
        eS = null == en ? null : d.find((e) => e.id === en.id),
        eI = ei && ($ || X?.target.marker != null || eS?.target.marker != null);
    a.useEffect(() => {
        if (eI)
            return () => {
                let e = r();
                null != e && mm(e, mc);
            };
    }, [eI, r]);
    let eN = a.useCallback(() => {
        (D(!1), R(null), (ed.current = null), (ec.current = null));
    }, []);
    a.useEffect(() => {
        if (!ei || !$ || !eb || H || null != X || null != en) return;
        let e = B.current,
            { rect: t, scale: n } = ey.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((ed.current = l), (ec.current = l), eh());
    }, [ei, $, eb, H, X, en, eh]);
    let eE = a.useCallback(
            (e) => {
                if (null != X || null != en) {
                    (eg(), el(null));
                    return;
                }
                if (null == P || null == es) return;
                let t = ek(e, es);
                ew(
                    P,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? k
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(P, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [P, es, ek, X, en, ew, eg],
        ),
        e_ = a.useCallback(() => {
            null != u && (R(null), er(u)?.active === !0 ? eu(u) : O(u));
        }, [u]),
        eM = a.useCallback(() => {
            null != u &&
                (null != X
                    ? eg()
                    : en?.confirmingRemove === !0
                      ? el({ ...en, confirmingRemove: !1 })
                      : null != en
                        ? el(null)
                        : e_());
        }, [u, X, en, eg, e_]),
        eP = a.useRef(eM),
        eR = a.useRef(u),
        eT = a.useRef(e_);
    a.useLayoutEffect(() => {
        ((eP.current = eM), (eR.current = u), (eT.current = e_));
    });
    let eL = a.useRef(null);
    a.useEffect(() => {
        if (ei)
            return (
                t7.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t7.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eP.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t5.vq)(t) ||
                eL.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, ms.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == eR.current || er(eR.current)?.active !== !0) && eT.current());
        }
    }, [ei, s]);
    let e$ = a.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), eM());
                    return;
                }
                if (null != X || null != en || 0 === ej.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == P ? -1 : ej.findIndex((e) => e.ref === P.ref);
                    R(ej[(n + (t ? 1 : -1) + ej.length) % ej.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != P &&
                    (e.preventDefault(),
                    ew(P, k, { x: (es?.left ?? 0) + P.rect.x * ep, y: (es?.top ?? 0) + P.rect.y * ep }));
            },
            [u, X, en, ej, P, ew, eM, es, ep],
        ),
        eO = a.useCallback(
            (e) => {
                null == u ||
                    null == X ||
                    ((A(X.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eD.dv)(
                            u,
                            (function (e, t) {
                                let { kind: n, name: l } = C(e),
                                    r = [n, l].filter((e) => "" !== e).join(": ");
                                return `${N}${r}${E}${I(e)}
${t.trim()}`;
                            })(X.target, X.draft),
                            e,
                        ),
                        eg(),
                        R(null)));
            },
            [u, X, eg],
        ),
        eq = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t8.vX)(u, e)), [u]),
        eF = a.useCallback(() => {
            if (null != u && null != en && null != g && A(en.draft)) {
                var e, t;
                let n, l;
                ((e = en.id),
                    (t = en.draft.trim()),
                    null != (l = (n = T(u)).annotations.find((t) => t.id === e)) &&
                        F(l, g) &&
                        L(u, { ...n, annotations: n.annotations.map((n) => (n.id === e ? { ...n, comment: t } : n)) }),
                    el({ ...en, editing: !1 }));
            }
        }, [u, en, g]),
        eG = a.useCallback(() => {
            if (null != u && null != en && null != g) {
                var e;
                let t, n;
                ((e = en.id),
                    null != (n = (t = T(u)).annotations.find((t) => t.id === e)) &&
                        F(n, g) &&
                        L(u, { ...t, annotations: t.annotations.filter((t) => t.id !== e) }),
                    el(null));
            }
        }, [u, en, g]),
        ez = o
            ? y
                ? ev.intl.string(ex.default["Eb/YV9"])
                : _
                  ? ev.intl.string(ex.default.FD30bh)
                  : ev.intl.formatToPlainString(ex.default.dTSqLF, { count: d.length })
            : "",
        eB = ei && null != es,
        eK = $ && null == en,
        eH = X?.target ?? eS?.target ?? null,
        eV = X ?? Z,
        eX = X ?? (Z?.instant === !0 ? null : Z),
        eY =
            null != eS && null != es
                ? (function (e, t) {
                      let { left: n, top: l } = mv(e, t);
                      return { x: n + 12, y: l + 12 };
                  })(mx(eS.target, eS.anchor, es, ep), es)
                : null;
    return (
        a.useEffect(() => {
            let e = r();
            if (eS?.target.marker == null || null == e) return;
            let { target: t, anchor: n } = eS;
            mm(e, { x: Math.round(t.rect.x + t.rect.width * n.x), y: Math.round(t.rect.y + t.rect.height * n.y) });
        }, [eS, r]),
        (0, t4.createPortal)(
            (0, i.jsxs)("div", {
                ref: eL,
                className: mh.Li,
                children: [
                    (0, i.jsx)(n2.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-design-announcer",
                        children: ez,
                    }),
                    eB
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)("div", {
                                      className: mh.MT,
                                      style: { left: es.left, top: es.top, width: es.width, height: es.height },
                                      "data-plain-cursor": eK ? void 0 : "",
                                      "data-testid": "conjure-design-surface",
                                      role: "application",
                                      "aria-label": ev.intl.string(ex.default["speb/9"]),
                                      tabIndex: 0,
                                      onMouseMove: eC,
                                      onMouseLeave: eN,
                                      onClick: eE,
                                      onKeyDown: e$,
                                  }),
                                  null != P && null == P.marker && null == X && null == en
                                      ? (0, i.jsx)(mI, { box: mp(P, es, ep) })
                                      : null,
                                  (0, i.jsx)("div", {
                                      ref: G,
                                      className: mh.aZ,
                                      children: (0, i.jsx)("div", {
                                          className: mh.xz,
                                          "data-shown": null != P && null == en && null == X ? "" : void 0,
                                          "data-instant": ee ? "" : void 0,
                                          children: (0, i.jsxs)(p.E, {
                                              variant: "body-xs/medium",
                                              className: mh.Ux,
                                              children: [
                                                  null == K
                                                      ? null
                                                      : (0, i.jsx)("span", { className: mh.Tl, children: K.kind }),
                                                  null == K || "" === K.name
                                                      ? null
                                                      : (0, i.jsxs)("span", {
                                                            className: mh.kh,
                                                            children: [" ", K.name],
                                                        }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  (0, i.jsx)("div", {
                                      ref: z,
                                      className: mh.Y,
                                      children: eK ? (0, i.jsx)("div", { className: mh.u }) : null,
                                  }),
                                  null == eX
                                      ? null
                                      : (0, i.jsx)("div", {
                                            className: mh.aZ,
                                            style: {
                                                transform: `translate3d(${eX.at.x + 20}px, ${eX.at.y + 20}px, 0)`,
                                            },
                                            children: (0, i.jsx)("div", {
                                                className: mh.xz,
                                                "data-shown": "",
                                                "data-locked": "",
                                                "data-closing": null == X ? "" : void 0,
                                                children: (0, i.jsxs)(p.E, {
                                                    variant: "body-xs/medium",
                                                    className: mh.Ux,
                                                    children: [
                                                        (0, i.jsx)("span", {
                                                            className: mh.Tl,
                                                            children: eX.label.kind,
                                                        }),
                                                        "" === eX.label.name
                                                            ? null
                                                            : (0, i.jsxs)("span", {
                                                                  className: mh.kh,
                                                                  children: [" ", eX.label.name],
                                                              }),
                                                    ],
                                                }),
                                            }),
                                        }),
                                  null != eH && null == eH.marker
                                      ? (0, i.jsx)("div", {
                                            className: mh.D0,
                                            style: mp(eH, es, ep),
                                            "aria-hidden": !0,
                                        })
                                      : null,
                                  d.map((e, t) => {
                                      let n = mx(e.target, e.anchor, es, ep),
                                          l = { id: e.id, editing: !1, draft: e.comment, confirmingRemove: !1 };
                                      return (0, i.jsx)(
                                          "button",
                                          {
                                              type: "button",
                                              className: mh.xL,
                                              style: { ...mv(n, es), width: 24, height: 24 },
                                              "aria-label": ev.intl.formatToPlainString(ex.default.SxaIQA, {
                                                  index: t + 1,
                                                  target: S(e.target),
                                              }),
                                              "aria-expanded": en?.id === e.id,
                                              "data-testid": "conjure-design-marker",
                                              onMouseEnter: () => {
                                                  null == X && el(l);
                                              },
                                              onFocus: () => {
                                                  null == X && el(l);
                                              },
                                              onClick: (e) => {
                                                  (e.stopPropagation(), eg(), el(l));
                                              },
                                              children: (0, i.jsx)(my, { authorId: e.authorId }),
                                          },
                                          e.id,
                                      );
                                  }),
                                  null == eV || null == u
                                      ? null
                                      : (0, i.jsx)(nn, {
                                            projectId: u,
                                            at: { x: eV.at.x + 20, y: eV.at.y + 20 },
                                            bounds: es,
                                            kind: eV.label.kind,
                                            value: eV.draft,
                                            canSubmit: null != X && A(eV.draft),
                                            onChange: (e) => {
                                                null != X && Y({ ...X, draft: e });
                                            },
                                            onSubmit: eO,
                                            onDismiss: eg,
                                            onUploadFile: eq,
                                            closing: null == X,
                                        }),
                                  null != eS && null != en && null != eY
                                      ? (0, i.jsxs)(mw, {
                                            point: eY,
                                            frame: es,
                                            authorId: eS.authorId,
                                            title: S(eS.target),
                                            testId: "conjure-design-popout",
                                            onDismiss: () => {
                                                en.confirmingRemove ? el({ ...en, confirmingRemove: !1 }) : el(null);
                                            },
                                            onMouseLeave: () => {
                                                en.editing || en.confirmingRemove || el(null);
                                            },
                                            children: [
                                                en.editing
                                                    ? (0, i.jsx)(lb.f, {
                                                          autoFocus: !0,
                                                          label: ev.intl.string(ex.default.KCYqWL),
                                                          hideLabel: !0,
                                                          value: en.draft,
                                                          maxLength: 1e3,
                                                          rows: 3,
                                                          onChange: (e) => el({ ...en, draft: e }),
                                                          onKeyDown: (e) => {
                                                              "Enter" !== e.key ||
                                                                  e.shiftKey ||
                                                                  (e.preventDefault(), eF());
                                                          },
                                                      })
                                                    : (0, i.jsx)(p.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-default",
                                                          className: mh.aC,
                                                          children: eS.comment,
                                                      }),
                                                F(eS, g)
                                                    ? (0, i.jsx)("div", {
                                                          className: mh.eB,
                                                          children: en.confirmingRemove
                                                              ? (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(p.E, {
                                                                            variant: "body-xs/normal",
                                                                            color: "text-muted",
                                                                            className: mh.nv,
                                                                            children: ev.intl.string(ex.default.wOHvts),
                                                                        }),
                                                                        (0, i.jsx)(x.$, {
                                                                            variant: "secondary",
                                                                            size: "sm",
                                                                            text: ev.intl.string(ex.default["W/HWvP"]),
                                                                            onClick: () =>
                                                                                el({ ...en, confirmingRemove: !1 }),
                                                                        }),
                                                                        (0, i.jsx)(x.$, {
                                                                            variant: "critical-primary",
                                                                            size: "sm",
                                                                            text: ev.intl.string(ex.default.friIzR),
                                                                            "data-testid":
                                                                                "conjure-design-remove-confirm",
                                                                            onClick: eG,
                                                                        }),
                                                                    ],
                                                                })
                                                              : (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(x.$, {
                                                                            variant: "critical-secondary",
                                                                            size: "sm",
                                                                            text: ev.intl.string(ex.default.friIzR),
                                                                            onClick: () =>
                                                                                el({
                                                                                    ...en,
                                                                                    editing: !1,
                                                                                    confirmingRemove: !0,
                                                                                }),
                                                                        }),
                                                                        en.editing
                                                                            ? (0, i.jsx)(x.$, {
                                                                                  variant: "primary",
                                                                                  size: "sm",
                                                                                  disabled: !A(en.draft),
                                                                                  text: ev.intl.string(
                                                                                      ex.default.iicRP9,
                                                                                  ),
                                                                                  onClick: eF,
                                                                              })
                                                                            : (0, i.jsx)(x.$, {
                                                                                  variant: "secondary",
                                                                                  size: "sm",
                                                                                  text: ev.intl.string(
                                                                                      ex.default["6eW9lg"],
                                                                                  ),
                                                                                  onClick: () =>
                                                                                      el({
                                                                                          ...en,
                                                                                          editing: !0,
                                                                                          draft: eS.comment,
                                                                                      }),
                                                                              }),
                                                                    ],
                                                                }),
                                                      })
                                                    : null,
                                            ],
                                        })
                                      : null,
                              ],
                          })
                        : null,
                ],
            }),
            document.body,
        )
    );
}
function my(e) {
    let { authorId: t } = e,
        n = (0, c.bG)([j.default], () => j.default.getUser(t), [t]);
    return (0, i.jsx)(eC.eu, {
        src: null == n ? null : aO.Ay.getUserAvatarURL(n),
        size: ew._3.SIZE_16,
        "aria-hidden": !0,
    });
}
function mw(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        { point: o, frame: c, authorId: d, title: f, testId: m, onDismiss: h, onMouseLeave: g, children: x } = e,
        v = a.useRef(null),
        b = a.useRef(null),
        [j, y] = a.useState(mg);
    a.useLayoutEffect(() => {
        let e = v.current?.getBoundingClientRect(),
            t = b.current?.getBoundingClientRect();
        if (null == e || null == t || e.width < 1 || t.width < 1) return;
        let n = { x: t.left + t.width / 2 - e.left, y: t.top + t.height / 2 - e.top };
        y((e) => (0.5 > Math.abs(e.x - n.x) && 0.5 > Math.abs(e.y - n.y) ? e : n));
    }, []);
    let {
            left: w,
            top: k,
            originX: A,
            originY: C,
        } = ((n = Math.max((t = c.left + 8), c.left + c.width - 300 - 8)),
        (r = Math.max((l = c.top + 8), c.top + c.height - 160 - 8)),
        (s = Math.min(Math.max(o.x - j.x, t), n)),
        { left: s, top: (u = Math.min(Math.max(o.y - j.y, l), r)), originX: o.x - s, originY: o.y - u }),
        S = { left: w, top: k, "--custom-conjure-card-origin-x": `${A}px`, "--custom-conjure-card-origin-y": `${C}px` };
    return (0, i.jsxs)("div", {
        ref: v,
        className: mh.Nr,
        style: S,
        "data-testid": m,
        onMouseLeave: g,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), h());
        },
        children: [
            (0, i.jsxs)("div", {
                className: mh.MY,
                children: [
                    (0, i.jsx)("span", { ref: b, className: mh.ip, children: (0, i.jsx)(my, { authorId: d }) }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        className: mh.Qc,
                        children: f,
                    }),
                ],
            }),
            (0, i.jsx)("div", { className: mh.zI, children: x }),
        ],
    });
}
let mk = 300,
    mA = 2;
function mC(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mS(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mI(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: mh.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mN = n(318774),
    mE = n(91242),
    m_ = n(253932),
    mM = n(697744),
    mP = n(130324);
function mR(e) {
    let t = (0, mM.c)(),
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
    let r = (0, nH.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mT(e) {
    let { className: t } = e,
        { Component: n, events: l } = mR(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, mP.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: mP.ol,
                children: ev.intl.string(ex.default.AyiQEp),
            }),
        ],
    });
}
var mL = n(251363),
    m$ = n(944142),
    mD = n(532247),
    mO = n(501628);
function mq(e) {
    let { progress: t } = e,
        { Component: n } = mR(1500),
        l = m_.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mO.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mO.PM,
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
function mF(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([m$.A], () => (s ? m$.A.getLiveReload(t) : null), [s, t]),
        o = (0, tB.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mD.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mD.QP)(e, s)));
            let f = (0, c.bG)(
                    [mE.A],
                    () => {
                        let e = mE.A.getFrame(n);
                        return (0, tW.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, mL.ow)(null, n) && e();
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
        h = f ? null : (0, mD.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n2.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mO.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mq, { progress: h }),
                  })
                : null,
        ],
    });
}
let mG = 0;
var mU = n(782134),
    mz = n(878014),
    mB = n(357858),
    mK = n(343030),
    mW = n(759829),
    mH = n(11411),
    mV = n(206600),
    mX = n(240666);
function mY() {
    return (0, i.jsx)(n2.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: ev.intl.string(ev.t.ZTNur7),
    });
}
let mZ = { width: 1 / 0, height: 1 / 0 };
function mQ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mZ;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var mJ = n(685364),
    m0 = n(944100);
function m1(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let m2 = { opacity: "", visibility: "", clipPath: "" };
var m3 = n(178630),
    m4 = n(924464);
function m5(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tK.A], () => ({
            mobile: tK.A.isBuilderPreviewMobile(),
            landscape: tK.A.isBuilderPreviewLandscape(),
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
            r = m2;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, m2), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = m0.A.getFrameEntry(n)?.container ?? null,
                        u = m0.A.getWinningTarget(n),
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
                                        null != l && ((n *= m1(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, m1(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = m0.A.subscribe(s);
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
                    s || (p.current = (0, mJ.Tr)(e)),
                    () => {
                        e.classList.contains(m3.I0) || (0, mJ.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, mJ.eh)(e) });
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
            null != e && null != t && null != x && ((p.current = null), (0, mJ.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        C = b.mobile
            ? mQ(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        S = null == C ? void 0 : { width: C.width + (A?.borderWidth ?? 0), height: C.height + (A?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: m4.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(m4.hq, { [m3.Gt]: l, [m3.kH]: !s, [m3.I0]: r, [m3.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: S,
            children: (0, i.jsx)("div", { ref: g, className: o()(m4.R9, m3.hv), children: t }),
        }),
    });
}
var m7 = n(347927);
function m8(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(m7.Bf, l && m7.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: m7.Ux,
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
var m6 = n(332383),
    m9 = n(957272);
let he = o()(m9.qs, m3.Gt);
function ht(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.moved ? (0, i.jsx)(hn, { ...e, onRetry: l }, t) : (0, i.jsx)(hl, { ...e, onRetry: l }, t);
}
function hn(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, tW.VA)(t, n),
        o = null != (0, mW.A)(u),
        { data: c, isLoading: d } = (0, to.YY)(t),
        f = null != c && !(0, mz.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, tG.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && s());
        }, [t, s]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != mE.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tz.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(hl, { ...e })
        : f
          ? (0, i.jsx)(hi, { state: mV.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(hi, { state: h ? mV.n.Error : mV.n.Loading, framed: r, onRetry: s });
}
function hl(e) {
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
        { frame: d, state: f } = (0, mV.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = a.useState(!1),
        g = a.useCallback(async () => {
            h(!0);
            let e = !1;
            try {
                (await (0, tG.$N)(t), (e = !0));
            } catch {}
            (h(!1), e && c());
        }, [t, c]);
    if (((0, mX.A)(t, n), f === mV.n.Launched)) {
        let e = (0, i.jsx)(mH.A, { frameId: d.id, level: mK.A.WithinAppContent, className: m9.Z7, overlay: r });
        return (0, th.Q5)(n) ? (0, i.jsx)(hr, { frame: d, framed: s, children: e }) : e;
    }
    return u && f === mV.n.DoesNotSupportSurface
        ? (0, i.jsx)(hi, { state: mV.n.Error, framed: s, onRetry: g, retrying: m })
        : (0, i.jsx)(hi, { state: f, framed: s, isAutomod: o, onRetry: c });
}
function hr(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, m6.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mY, {}),
            (0, i.jsx)(m5, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function hi(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: a = !1 } = e,
        s = n ? he : m9.qs;
    switch (t) {
        case mV.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m8, {
                    title: ev.intl.string(ex.default["9kpdo7"]),
                    body: ev.intl.string(ex.default.iIA8Nj),
                }),
            });
        case mV.n.NoApplication:
            return (0, i.jsx)(mT, { className: n ? m9.Fw : m9.qs });
        case mV.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m8, {
                    wide: l,
                    title: ev.intl.string(l ? ex.default.JZvIcM : ex.default["7k4GyN"]),
                    body: ev.intl.string(l ? ex.default.VXcQmF : ex.default.zdIy3R),
                }),
            });
        case mV.n.Error:
            return (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: ev.intl.string(ex.default.lTPbnG),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: m9.tj,
                        children: ev.intl.string(ex.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: m9.pb,
                        children: (0, i.jsx)(x.$, {
                            size: "sm",
                            variant: "secondary",
                            text: ev.intl.string(ex.default["WFJ/vb"]),
                            onClick: r,
                            loading: a,
                        }),
                    }),
                ],
            });
        case mV.n.AwaitingLaunch:
        case mV.n.Loading:
            return n ? (0, i.jsx)(mY, {}) : (0, i.jsx)("div", { className: s, children: (0, i.jsx)(n0.y, {}) });
    }
}
var ha = n(308528),
    hs = n(334738),
    hu = n(5206),
    ho = n(365971);
let hc = null,
    hd = new Map();
var hf = n(703462);
function hm(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(hf.fB, m3.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, i.jsx)(tk.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hh(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, mJ.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(hf.gK, m3.Gt, m3.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, i.jsx)("div", {
                className: o()(hf.$w, m3.hv),
                children: (0, i.jsx)(hu.A, { channel: t, guild: null, chatInputType: u7.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hg(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, ez.f)("ConjureDmPreview"),
        [u, o] = a.useState(null),
        d = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, c.bG)(
            [lA.A, tf.default],
            () =>
                null != d
                    ? lA.A.getChannel(d)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== hc) return null;
                            let l = hd.get(`${t}:${n}`),
                                r = null != l ? lA.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tf.default.getId(), l, r)
                      : null,
            [d, s, l, r],
        );
    ((t = f?.id ?? null),
        a.useEffect(() => {
            null != t && ha.A.preload(lN.ME, t);
        }, [t]),
        (n = (0, c.bG)([cC.A], () => cC.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, ho.Xg)();
            return (
                (0, hs.yl)(t, e),
                () => {
                    (0, hs.dm)(t, e);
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
                      let n = tf.default.getId(),
                          l = await (0, e0.CN)(e);
                      if (null == n || tf.default.getId() !== n) return l;
                      hc !== n && (hd.clear(), (hc = n));
                      let r = `${e}:${t}`;
                      (hd.delete(r), hd.set(r, l));
                      let i = hd.keys().next();
                      return (hd.size > 8 && !0 !== i.done && hd.delete(i.value), l);
                  })(l, r)
                : (0, e0.CN)(l)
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
        ? (0, i.jsx)(hm, { message: ev.intl.string(ex.default["VP/O8s"]) })
        : null == f
          ? (0, i.jsx)(mY, {})
          : (0, i.jsx)(hh, { channel: f });
}
var hp = n(765671),
    hx = n(596977),
    hv = n(921853),
    hb = n(582063);
function hj(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, e0.vX)(t, n?.id ?? null);
    }
    let u = ev.intl.string(ex.default.Gl3XtE),
        o = ev.intl.string(ex.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: hb.aF,
        children: [
            (0, i.jsx)(ek.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(ty.K, {
                    icon: hv.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hb.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: ev.intl.formatToPlainString(ex.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: ev.intl.string(ex.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(ek.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(ty.K, {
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
var hy = n(666476);
let hw = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hk() {
    (0, d.P0)({ text: ev.intl.string(ex.default.jj3abP), variant: "critical" });
}
function hA(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = ev.intl.string(ex.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tj.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hC, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hb.m2,
                        children: (0, i.jsx)(ek.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(ty.K, {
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
                accept: hw.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hw.includes(n.type)
                                ? n.size > hy.aI
                                    ? (0, d.P0)({ text: ev.intl.string(ex.default.T8Spiu), variant: "critical" })
                                    : (0, i7.M$)(t, n).catch(hk)
                                : (0, d.P0)({ text: ev.intl.string(ex.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hC(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([i5.A], () => i5.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tv.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ev.intl.string(ex.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(tb.rX, {
                children: [
                    (0, i.jsx)(tb.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ev.intl.string(ex.default.uQpDky),
                        icon: rv.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(tb.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ev.intl.string(ex.default.AiAz8J),
                        icon: fR.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i7.Og)(t).catch(hk));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(tb.rX, {
                children: (0, i.jsx)(tb.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ev.intl.string(ex.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, i7.Y1)(t, !a) || hk();
                    },
                }),
            }),
        ],
    });
}
function hS(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, hp.Ay)(),
        { captures: d, selected: f } = i4(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: e5({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = e5({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: c }, f, l),
        h = a.useRef(null);
    return (
        (0, mJ.Tf)(h),
        a.useEffect(() => (0, hx.L0)(), []),
        (0, i.jsxs)("div", {
            ref: h,
            className: o()(hb.JH, m3.Gt),
            children: [
                (0, i.jsx)(i6, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: hb.dw,
                    children: (0, i.jsx)("div", {
                        className: hb.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(ht, {
                            applicationId: t,
                            surface: th.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                        }),
                    }),
                }),
                null != n ? (0, i.jsx)(hA, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(hj, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hI = n(869146),
    hN = n(187645);
let hE = [],
    h_ = o()(hN.t, hN.L);
function hM(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hE } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mE.A], () => (0, th.Mm)(e, mE.A.getAllFrames()), [e]),
            r = (0, m6.Fh)(l, t),
            i = (0, c.bG)([hI.A], () => hI.A.getWindowOpen(lN.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tW.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tW.VA)(e, u),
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
                        await tz.A.launchFrame({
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
        [mE.A],
        () =>
            (0, th.Mm)(t, mE.A.getAllFrames())
                .filter((e) => (0, tW.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t4.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mH.A, { frameId: e, level: mK.A.Backstage, className: h_ }, e)),
        }),
        document.body,
    );
}
function hP(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(m8, {
        title: ev.intl.string(ex.default.xlEjZ8),
        body: ev.intl.string(ex.default["4ByPbd"]),
        children: (0, i.jsx)(x.$, {
            size: "sm",
            variant: "primary",
            text: ev.intl.string(ex.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hR = n(187097),
    hT = n(388664),
    hL = n(384739);
function h$(e) {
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
                        await (0, tG.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, hT.A)(await (0, hL.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(m8, {
        wide: !0,
        title: ev.intl.string(ex.default.HSmn1d),
        body: ev.intl.string(ex.default["5ptUPz"]),
        children: [
            (0, i.jsx)(x.$, {
                size: "sm",
                variant: "primary",
                text: ev.intl.string(ex.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: ev.intl.string(ex.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hD = n(652227);
let hO = o()(hD.qs, m3.Gt);
function hq(e) {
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
            overlayWidgetSize: g = e3,
            projectId: x,
            renderFrameOverlay: v,
            paused: b = !1,
            onResume: j,
        } = e,
        y = (0, c.bG)([rJ.A], () => null != x && null != rJ.A.getSetupStartedAt(x), [x]),
        w = (0, c.bG)([rJ.A], () => null != x && rJ.A.isStarting(x), [x]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, to.YY)(n ? t : null),
                i = null != l && (0, mz.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && cc.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            cc.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cc.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tG.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (y || w) && "frame" === m && f.modes.includes("frame")),
        A = (0, c.bG)(
            [tl.Ay, tH.A],
            () => {
                if (null == x) return !1;
                let e = tH.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : tl.Ay.getProject(x)?.preview_supported_surfaces?.includes(e2.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        C = (0, s8.ss)(x),
        S = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mY, {});
    if (d?.type === "bot_install" && !S)
        return (0, i.jsx)("div", {
            className: hO,
            children: (0, i.jsx)(hP, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return y ? (0, i.jsx)(mY, {}) : (0, i.jsx)(mT, { className: hD.qs });
    if (null == t) return null;
    if (S)
        return (0, i.jsxs)("div", {
            className: o()(hO, hD.Lk),
            role: "status",
            children: [
                (0, i.jsx)(n0.y, {}),
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ev.intl.string(ex.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, i.jsx)(mY, {});
    let I = (0, e6.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hD.RG,
        children: [
            (0, th.Q5)(l) && !b
                ? (0, i.jsx)(hM, {
                      applicationId: t,
                      shownFrameId: I ? (0, tW.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            I
                ? b
                    ? (0, i.jsx)(hF, { projectId: x, onResume: j })
                    : (0, i.jsx)(ht, {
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
                          className: hO,
                          children: (0, i.jsx)(m8, {
                              wide: !0,
                              title: ev.intl.string(ex.default["08U+YO"]),
                              body: ev.intl.string(ex.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, i.jsx)("div", {
                            className: hD.qs,
                            children: (0, i.jsx)(h$, { projectId: x, applicationId: h }),
                        })
                      : (0, i.jsx)(hR.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hS, { applicationId: t, projectId: x, size: g, frameOverlay: v?.(tW.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, i.jsx)(hg, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function hF(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mB.Pu)(t),
        (0, i.jsx)("div", {
            className: hO,
            children: (0, i.jsx)(m8, {
                wide: !0,
                title: ev.intl.string(ex.default.MMWEH2),
                body: ev.intl.string(ex.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(x.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mU.PlayIcon,
                              text: ev.intl.string(ex.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hG = n(175841),
    hU = n(156548),
    hz = n(750506),
    hB = n(867193),
    hK = n(539197),
    hW = n(977020);
function hH(e) {
    let { projectId: t } = e,
        n = (0, hK.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hK.Ie)(e);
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
        className: hW.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hK.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hW.hN, hW.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hW.hN, hW.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hW.UE, { [hW.SP]: n.shown, [hW.Vq]: n.pressed, [hW.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hV = n(417760);
function hX(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([r3.A], () => null != e && r3.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, eD.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        u = (0, eU.CU)(n),
        d = "controlling" === t,
        f = ev.intl.string(d ? (u ? ex.default["VJW/5P"] : ex.default["+hD2Iz"]) : ex.default["h+i1r9"]),
        m =
            null != r
                ? (0, i.jsx)(x.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: ev.intl.string(ex.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: o()(hV.M0, hV.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(dx.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(hG.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "none", className: hV.ID, children: f }),
                  d ? (0, i.jsx)(n2.A, { children: ev.intl.string(ex.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hV.lC, children: m }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hV.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hV.sp,
                      children: [
                          (0, i.jsx)(hG.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(dx.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hV.f4,
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hV.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, i.jsx)(p.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hV.Rb,
                                            children: ev.intl.string(ex.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hV.lC, children: m }) : null,
              ],
          });
}
function hY(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eU.Zv)(null != n && n === l ? t : null),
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
        c = (0, eW.Rv)(),
        d = (0, hU.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, hU.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nl(r());
            m((t) => (nr(t, e) ? t : e));
            let t = null == h ? null : nl(h);
            (x((e) => (nr(e, t) ? e : t)), null != h && (0, hB.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hB.C)(0));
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
            let [e] = a.useContext(hz.uY),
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
                      className: hV.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hV.QF,
                          children: (0, i.jsx)(hX, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t4.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(n2.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? ev.intl.string(ex.default.oWcemF)
                                : "handoff" === o
                                  ? ev.intl.string(ex.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t4.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hV.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uU, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: hV.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(hH, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var hZ = n(621884),
    hQ = n(853555),
    hJ = n(327152);
let h0 = { width: 1280, height: 720 },
    h1 = new Map(),
    h2 = !1;
function h3() {
    let e = new Map();
    for (let t of new Set([...r3.A.getActivityOrderedProjectIds(), ...(0, eU.T7)()])) {
        if (!(r3.A.isThinking(t) || (0, eU.wK)(t)) || e1.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = tl.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, th.Rc)(t), (0, th.Th)(t)].find(tW.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...h1]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            h1.delete(t),
            n.unregisterLookup(),
            m0.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, hJ.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        h1.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hN.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    h4(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (h1.set(e, l),
                    (l.unregisterLookup = (0, hQ.Ng)(e, () => (0, mL.n5)(n, t))),
                    m0.A.registerFrameTarget(t, n, mK.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of h1) h4(t.element, e, t.frameId);
}
function h4(e, t, n) {
    if (mE.A.getFrame(n)?.surface.type === e9.U.OVERLAY) {
        let l = e7(tl.Ay.getProject(t));
        (e.classList.remove(hN.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, hJ.Pn)(n, l));
        return;
    }
    let l = tK.A.isBuilderPreviewMobile();
    e.classList.toggle(hN.L, !l);
    let r = l ? mQ(tK.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, hJ.Pn)(n, r ?? h0));
}
var h5 = n(873727),
    h7 = n(47671),
    h8 = n(418842),
    h6 = n(413599);
let h9 = 0;
var ge = n(487887);
let gt = null;
var gn = n(780338),
    gl = n(782603),
    gr = n(189714);
function gi(e) {
    let { projectId: t } = e,
        n = (0, gr.iI)(t),
        l = a.useRef(null),
        r = ev.intl.string(ev.t.h850Ss);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: l,
        animation: tj.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tv.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tb.rX, {
                    children: (0, i.jsx)(tb.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ev.intl.string(n ? ex.default.s9rCuH : ex.default["a+i/As"]),
                        action: () => (0, gr.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(t2.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? gn.BellSlashIcon : gl.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var ga = n(541940);
function gs(e) {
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
        w = (0, tB.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([h6.A], () => (0, h5.x4)(h6.A.theme)),
            l = (0, c.bG)([h7.A], () => h7.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([a$.Ay], () => ({
                reducedMotion: a$.Ay.useReducedMotion,
                fontScale: (0, h5.U0)(),
                highContrast: a$.Ay.isHighContrastModeEnabled,
                forcedColors: a$.Ay.useForcedColors,
                underlineLinks: a$.Ay.alwaysShowLinkDecorations,
            })),
            d = m_.hH.useSetting(),
            f = (0, c.bG)([u0.A], () => u0.A.hidePersonalInformation),
            m = (0, h8.C)(),
            h = (0, c.bG)(
                [mE.A, tK.A],
                () =>
                    tK.A.isBuilderPreviewMobile() &&
                    mE.A.getFrame(t)?.applicationId === tK.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, mL.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++h9,
                    baseTheme: n,
                    customTheme: (0, h5.Lq)(),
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
                (0, mf.W)(l, "set-env", a, {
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
                let n = (0, mL.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, mL.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, hQ.Ng)(t, () => (0, mL.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, mL.ow)(j, k), [j, k]),
        C = a.useCallback(() => (v ? (0, mL.ow)(j, k) : j), [v, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(ga.Mh, u),
                children: [
                    d,
                    m ? f : null,
                    (0, i.jsxs)("div", {
                        className: o()(ga.Ji, { [ga.g3]: m }),
                        "data-conjure-full-bleed-canvas": m ? "" : void 0,
                        children: [
                            (0, i.jsx)("div", { className: ga.qj }),
                            (0, i.jsx)("div", { className: ga.p0, children: (0, i.jsx)("div", { className: ga.RB }) }),
                            m ? null : f,
                            (0, i.jsxs)("div", {
                                className: ga.jN,
                                children: [
                                    b
                                        ? null
                                        : (0, i.jsx)(hY, {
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
                                        className: ga.fm,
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
                          (0, i.jsx)(mj, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nF, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function gu(e) {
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
            onCloseDebug: S,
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
    (0, hZ.k)(s, P);
    let $ = m.type === e9.U.MAIN || (0, th.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tK.A], () => ({
            mobile: tK.A.isBuilderPreviewMobile(),
            landscape: tK.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? ge.aX.LANDSCAPE : ge.aX.PORTRAIT), (gt = e));
                else {
                    if (gt !== e) return;
                    ((l = ge.aX.UNHANDLED), (gt = null));
                }
                cc.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nU.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nU.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, e6.yf)(_, M),
        G = null != d && (0, th.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, tW.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, th.Mm)(t)) e.id !== l.current && (0, tc.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mG), (0, e0.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mG && (0, e0.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            if (null != s)
                return (
                    h2 ||
                        ((h2 = !0),
                        r3.A.addChangeListener(h3),
                        tl.Ay.addChangeListener(h3),
                        mE.A.addChangeListener(h3),
                        tK.A.addChangeListener(h3),
                        e1.A.addChangeListener(h3),
                        (0, eU.W3)(h3),
                        h3()),
                    (0, eD.y5)(s)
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
        z = (0, t3.P)({ maxWidth: U, minWidth: 450 }),
        B = y || $;
    return (0, i.jsx)("div", {
        className: ga.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: ga.LB,
            children: (0, i.jsx)(gs, {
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
                mainClassName: null == p ? void 0 : o()(ga.ez, { [ga.zt]: y }),
                content: (0, i.jsx)(hq, {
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
                        (0, i.jsx)(mF, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && B
                        ? (0, i.jsx)("div", {
                              className: y ? o()(ga.v7, { [ga.z4]: z, [ga.iu]: z && null != x }) : ga.LL,
                              children: (0, i.jsx)(t1.A, {
                                  sidebarType: t1.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: ga.cO,
                                      children: C
                                          ? (0, i.jsx)(ma, { projectId: s, onClose: S ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mN.Ay, { projectId: s }),
                                                    (0, i.jsx)(go, { projectId: s, onClose: w }),
                                                    (0, i.jsx)("div", {
                                                        className: ga.cb,
                                                        children: (0, i.jsx)(
                                                            dz,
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
function go(e) {
    let { projectId: t, onClose: n } = e,
        l = ev.intl.string(ex.default.vLoFRs),
        r = ev.intl.string(ex.default.JD6Oit);
    return (0, i.jsx)(t2.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(dK, { projectId: t }),
                (0, i.jsx)(gi, { projectId: t }),
                (0, i.jsx)(t2.Ay.Icon, { icon: t0.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(t2.Ay.Title, { children: l }),
    });
}
var gc = n(473935),
    gd = n(785389),
    gf = n(889558),
    gm = n(860402);
let gh = new Set();
var gg = n(530165),
    gp = n(127139),
    gx = n(167483),
    gv = n(256616),
    gb = n(719588),
    gj = n(273569);
function gy(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function gw(e) {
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
        g = (0, gb.A)(t, n),
        p = (0, s5.CU)(t),
        x = (0, s5.nO)(t),
        v = (0, gg.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = a.useState(gh),
                r = a.useRef(gh),
                i = a.useCallback((e) => {
                    ((r.current = (0, gd.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, gd.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, gm.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gf.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gd.rq)(l.error)
                                              ? ev.intl.string(ex.default["jCQ/1B"])
                                              : ev.intl.string(ex.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gy),
        y = (0, c.bG)([r2.A], () => r2.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: ev.intl.string(ex.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: ev.intl.formatToPlainString(ex.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: ev.intl.formatToPlainString(ex.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, gd.Xl)(y), [y]), connectPending: b }),
        k = a.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, i.jsxs)(tv.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ev.intl.string(ev.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(tb.rX, {
                      children: (0, i.jsx)(tb.Dr, { id: "remix", label: ev.intl.string(ex.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(tb.rX, {
                children: [
                    r
                        ? (0, i.jsx)(tb.Dr, {
                              id: "move",
                              label: ev.intl.string(ex.default.J9OF2X),
                              action: () => (0, gj.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(tb.Dr, { id: "export", label: ev.intl.string(ex.default.WsEEP7), action: s }),
                    (0, i.jsx)(tb.Dr, { id: "history", label: ev.intl.string(ex.default["3hIVou"]), action: u }),
                ],
            }),
            cT.p5 || null != d
                ? (0, i.jsxs)(tb.rX, {
                      children: [
                          cT.p5
                              ? (0, i.jsx)(tb.Dr, {
                                    id: "copy-link",
                                    label: ev.intl.string(ev.t.WqhZss),
                                    icon: rb.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rb.LinkIcon },
                                    action: () => (0, gp.V)(l, t),
                                })
                              : null,
                          cT.p5
                              ? (0, i.jsx)(tb.Dr, {
                                    id: "copy-project-id",
                                    label: ev.intl.string(ex.default["nm/zuU"]),
                                    icon: gc.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gc.IdIcon },
                                    action: () => (0, gp.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(tb.sL, {
                                    id: "debug",
                                    label: ev.intl.string(ex.default.Mt5k9d),
                                    leftIcon: cR.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cR.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, i.jsxs)(tb.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(tb.Dr, {
                                    id: "connect-tool",
                                    label: ev.intl.string(ex.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, i.jsx)(
                                  tb.Dr,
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
                ? (0, i.jsxs)(tb.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(tb.Dr, {
                                    id: "unpublish",
                                    label: ev.intl.string(ex.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = tl.Ay.getProject(t);
                                        null != e && (0, gv.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, i.jsx)(tb.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: ev.intl.string(ex.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = tl.Ay.getProject(t);
                                        null != e && (0, gv.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(tb.Dr, {
                              id: "delete",
                              label: ev.intl.string(ev.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, i.jsx)(tb.rX, {
                      children: (0, i.jsx)(tb.Dr, {
                          id: "unpublish-from-server",
                          label: ev.intl.string(ex.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = tl.Ay.getProject(t);
                              null != e && (0, gx.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gk(e) {
    let t = a.useRef(null),
        n = ev.intl.string(ev.t["UKOtz+"]);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gw, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(b.A.Icon, {
                ref: t,
                icon: a3.MoreHorizontalIcon,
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
n(270544);
var gA = n(663417),
    gC = n(31300),
    gS = n(646270),
    gI = n(831453),
    gN = n(358618),
    gE = n(70688),
    g_ = n(80291),
    gM = n(64656),
    gP = n(100663),
    gR = n(152916),
    gT = n(65051),
    gL = n(51906),
    g$ = n(851767),
    gD = n(318176),
    gO = n(150981),
    gq = n(113494),
    gF = n(86147),
    gG = n(729475),
    gU = n(12470),
    gz = n(811893),
    gB = n(387758),
    gK = n(715482),
    gW = n(429582),
    gH = n(475815);
function gV(e) {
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
            let n = (0, hU.cR)(e?.id ?? null),
                l = (0, eU.Zv)(t),
                r = (0, c.bG)(
                    [hI.A, mE.A],
                    () => null != e && hI.A.getWindowOpen(lN.MLl.ACTIVITY_POPOUT) && mE.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tW.x1)(e) || r || l) return null;
            let i = (0, hU.fl)(e.id);
            return null != i && (0, gH.Ub)(i) ? { active: n, toggle: () => (0, hU.U8)(e.id) } : null;
        })(s, t),
        m = n ? mU.PlayIcon : gq.PauseIcon,
        h = f?.active === !0 ? gF.FullscreenExitIcon : gG.FullscreenEnterIcon,
        g = o ? gU.WindowReturnIcon : gz.WindowLaunchIcon,
        p = ev.intl.string(ex.default.WjdaFw),
        x = (0, hQ.UJ)(t),
        v = null != x ? (0, gW.FO)(x) : null;
    return (0, i.jsx)(tv.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ev.intl.string(ev.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(tb.rX, {
            children: [
                (0, i.jsx)(tb.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ev.intl.string(n ? ex.default.ZKd2Cw : ex.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(tb.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ev.intl.string(f.active ? ev.t.Z7MyNB : ev.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(tb.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: ev.intl.string(o ? ev.t["NKV/MO"] : ev.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(tb.Dr, {
                          id: "open-devtools",
                          icon: gB.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gB.AngleBracketsIcon },
                          label: ev.intl.string(ex.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gX(e) {
    let t = a.useRef(null),
        n = ev.intl.string(ev.t["UKOtz+"]);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gV, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: a } = l,
                { isShown: s } = r;
            return (0, i.jsx)(t2.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? n3.ChevronSmallDownIcon : gK.ChevronLargeDownIcon,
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
var gY = n(705609);
function gZ(e) {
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
function gQ(e) {
    if ("app_channel" === e.type) return void (0, cr.pX)(lN.BVt.CHANNEL(e.guildId, e.channelId));
    let t = j.default.getCurrentUser()?.id;
    null != t && (0, gP.openUserProfileModal)({ userId: t, appContext: lN.BRT.APP });
}
function gJ(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(t2.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function g0(e) {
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
            toolbar: S,
            activeMode: I,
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
            handleSelectPreviewTarget: z,
            previewFrame: B,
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
        et = (0, gM.A)(B?.id),
        { pending: en, refresh: el } = (0, g_.A)(M),
        er = em(C.id) && !P,
        ei =
            ((n = (0, tV.A)(C)),
            (l = (0, s0.fL)(C)),
            (r = C?.application_id ?? null),
            (s = C?.id ?? null),
            (f = null != (u = N?.mode === "frame" && N.surface === e9.U.APP_CHANNEL ? N : null)),
            (m = u?.view?.id ?? null),
            (h = u?.appChannel ?? null),
            (g = (0, c.bG)(
                [lA.A, cn.A, j.default, lC.A, tH.A],
                () => {
                    if (!n || !f || null == l || null == r || null == s) return null;
                    let e = tH.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lA.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lN.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    cn.A.can(lN.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lk.m1)(e, j.default, lC.A) === (0, gT.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, gT.A)(h);
                        return t.find((t) => (0, lk.m1)(t, j.default, lC.A) === e)?.id ?? null;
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
        ea =
            ((t = N?.mode === "widget"),
            (p = (0, tV.A)(C)),
            (v = (0, c.bG)([tf.default], () => tf.default.getId())),
            (b = t && ("guild" === C.install_scope || C.owner_user_id === v)),
            (y = p && C.supported_surfaces?.includes(e2.q7.PROFILE_WIDGET) === !0),
            (w = (0, c.bG)(
                [tl.Ay, tU.A],
                () =>
                    "user" === C.install_scope &&
                    (tl.Ay.getIntegrationStatus(C.id) ?? tU.A.getIntegrationStatus(C.id))
                        ?.owner_authorization_revoked === !0,
                [C.id, C.install_scope],
            )),
            (k = b && y && !w),
            a.useEffect(() => {
                k && (0, gL.yO)((0, aI.eO)(v));
            }, [k, v]),
            (A = (0, c.bG)(
                [g$.A],
                () => {
                    let e = g$.A.getUserProfile(v);
                    return (
                        !!k &&
                        null != e &&
                        null == e.fetchError &&
                        !(e.widgets ?? []).some((e) => (0, sA.E)(e, C.application_id))
                    );
                },
                [k, v, C.application_id],
            )),
            t ? (b && !k ? "publish_first" : p ? (A ? "add" : "open") : null) : null),
        es = a.useRef(!1),
        eu = ee ? (0, gR.A)(B) : null,
        eo = ev.intl.string(ex.default.B6hJQC),
        ec = null;
    if ("publish_first" === ea) {
        let e = ev.intl.string(ex.default.kDnsfQ);
        ec = (0, i.jsx)(ek.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, i.jsx)(x.$, {
                variant: "primary",
                size: "sm",
                text: eo,
                "aria-label": `${eo}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ea
            ? (ec = (0, i.jsx)(x.$, {
                  variant: "primary",
                  size: "sm",
                  text: eo,
                  onClick: async function () {
                      if (es.current || (0, gD.mV)(C.application_id)) return;
                      function e() {
                          es.current = !1;
                      }
                      function t() {
                          gQ({ type: "profile" });
                      }
                      if (((es.current = !0), "guild" === C.install_scope))
                          return void (0, gO.A)(C.application_id, t, C.id, e);
                      let n = !1;
                      try {
                          n = await (0, gD.iD)(C.application_id);
                      } catch {
                          (0, d.P0)({ text: ev.intl.string(ex.default.to9Sp4), variant: "critical" });
                          return;
                      } finally {
                          e();
                      }
                      n
                          ? t()
                          : (0, d.P0)({
                                text: ev.intl.formatToPlainString(ev.t.PnKwcR, { maxWidgets: 10 }),
                                variant: "critical",
                            });
                  },
              }))
            : "open" === ea
              ? (ec = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ev.intl.string(ex.default["+W6q0F"]),
                    onClick: () => gQ({ type: "profile" }),
                }))
              : ei?.type === "app_channel" &&
                (ec = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ev.intl.string(ex.default.BNaTA3),
                    onClick: () => gQ(ei),
                }));
    let ed = null;
    "widget" === I
        ? null != M &&
          (ed = (0, i.jsx)(gJ, {
              icon: gA.RefreshIcon,
              label: ev.intl.string(ex.default["/nOi5n"]),
              disabled: en,
              onClick: el,
          }))
        : (0, tW.x1)(K) &&
          (ed = (0, i.jsx)(gJ, {
              icon: gA.RefreshIcon,
              label: ev.intl.string(ex.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ef = O(X),
        eh = O(Q),
        eg =
            null != F || null != ed || ee || et
                ? (0, i.jsxs)("div", {
                      className: G ? gY.RL : gY.Io,
                      children: [
                          F,
                          ee
                              ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(gJ, {
                                            icon: V ? gC.ScreenIcon : gS.MobilePhoneIcon,
                                            label: ef,
                                            disabled: D,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, i.jsx)(t2.Ay.Icon, {
                                                  icon: gI.RotateIcon,
                                                  tooltip: eh,
                                                  "aria-label": eh,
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
                          ed,
                          null != eu
                              ? (0, i.jsx)(gJ, {
                                    icon: eu.muted ? gN.VoiceXIcon : tA.VoiceNormalIcon,
                                    label: eu.label,
                                    onClick: eu.toggle,
                                })
                              : null,
                          et
                              ? (0, i.jsx)(gJ, {
                                    icon: gE.DoorExitIcon,
                                    label: ev.intl.string(ex.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, i.jsx)(gX, {
                                    projectId: C.id,
                                    previewPaused: P,
                                    pauseDisabled: !P && $,
                                    onTogglePreviewPaused: R,
                                    drawing: er,
                                    fullscreenFrame: P ? null : B,
                                    onTogglePopout: T,
                                    poppedOut: L,
                                    smallChevron: G,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(gY.M0, { [gY.fR]: G }),
        onFocus: G ? gZ : void 0,
        children: [
            (0, i.jsx)(tq, {
                targets: U,
                activeTarget: N,
                projectName: C.name,
                onSelect: z,
                onAdd: _,
                panelId: q,
                solid: G,
            }),
            (0, i.jsxs)("div", { className: gY.o1, children: [G ? null : ec, eg, G ? ec : null] }),
        ],
    });
}
var g1 = n(962998),
    g2 = n(278416),
    g3 = n(456106),
    g4 = n(995273),
    g5 = n(580342),
    g7 = n(134431),
    g8 = n(118512),
    g6 = n(78921),
    g9 = n(98329);
let pe = {
        ...g6.P,
        name: g2.TagIcon,
        description: dI.CircleInformationIcon,
        icon: uL.ImageIcon,
        cover: g3.ImageTextIcon,
        permission: sc.ShieldIcon,
    },
    pt = [
        { group: "added", label: () => ev.intl.string(ex.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => ev.intl.string(ex.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => ev.intl.string(ex.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => ev.intl.string(ex.default.TK2mQq), color: "text-feedback-warning" },
    ];
function pn(e) {
    let { change: t } = e,
        n = pe[t.icon];
    if ("cant_add" === t.group)
        return (0, i.jsxs)("li", {
            className: g9.ml,
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g9.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: g9.xZ,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, i.jsx)("div", {
                          className: g9.qn,
                          children: (0, i.jsx)(p.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: t.detail,
                          }),
                      })
                    : null,
            ],
        });
    let l = "modified" === t.group && "app_channel" === t.icon;
    return (0, i.jsxs)("li", {
        className: g9.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: g9.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: l ? g9.fE : g9.xZ,
                children: (0, i.jsx)(p.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, i.jsx)("div", {
                      className: l ? g9.yb : g9.qn,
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
function pl(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, ti.Ay)(l, r),
        { changes: u, pendingBotPermissions: o, viewPlacement: c, appChannelsLimitCaption: f } = (0, g7._k)(l),
        m = u.length > 0,
        h = u.some((e) => "cant_add" !== e.group) || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        v = a.useId(),
        b = a.useRef(null);
    ((0, g5.A)(l),
        a.useEffect(() => {
            b.current?.focus({ preventScroll: !0 });
        }, []));
    let j = s?.status?.publishedAt,
        y = null == j ? 0 / 0 : Date.parse(j);
    return (0, i.jsxs)("div", {
        ref: b,
        className: g9.SW,
        role: "dialog",
        "aria-labelledby": v,
        tabIndex: -1,
        children: [
            (0, i.jsxs)("div", {
                className: g9.Qs,
                children: [
                    (0, i.jsxs)("div", {
                        className: g9.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: v,
                                variant: "heading-md/semibold",
                                children: ev.intl.string(ex.default.XhR1Pu),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: ev.intl.string(ex.default.VkrhaO),
                            }),
                        ],
                    }),
                    m
                        ? (0, i.jsx)("div", {
                              className: g9.TN,
                              children: pt.map((e) => {
                                  let { group: t, label: n, color: l } = e,
                                      r = u.filter((e) => e.group === t);
                                  if (0 === r.length) return null;
                                  let a = `${v}-${t}`;
                                  return (0, i.jsxs)(
                                      "section",
                                      {
                                          className: g9.Os,
                                          "aria-labelledby": a,
                                          children: [
                                              (0, i.jsx)(p.E, {
                                                  id: a,
                                                  variant: "body-sm/medium",
                                                  color: l,
                                                  children: n(),
                                              }),
                                              (0, i.jsx)("ul", {
                                                  className: g9.Ge,
                                                  children: r.map((e) => (0, i.jsx)(pn, { change: e }, e.key)),
                                              }),
                                              "cant_add" === t && null != f
                                                  ? (0, i.jsx)(p.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-feedback-warning",
                                                        children: f,
                                                    })
                                                  : null,
                                          ],
                                      },
                                      t,
                                  );
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("div", {
                className: g9.qr,
                children: [
                    (0, i.jsxs)("div", {
                        className: g9.Ub,
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-strong",
                                children: ev.intl.string(h ? ex.default["+0zXcl"] : ex.default.gzWSCE),
                            }),
                            Number.isNaN(y)
                                ? null
                                : (0, i.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      children: ev.intl.formatToPlainString(ex.default.NuKw7I, { time: (0, g4.jb)(y) }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)(x.$, {
                        variant: h ? "primary" : "secondary",
                        text: ev.intl.string(ex.default["120EFN"]),
                        disabled: null == s || s.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n) {
                                    let { projectId: l, publishOptions: r, entryPoint: i } = e;
                                    (0, g8.zv)(l, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tG.rj)(l, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, d.P0)({
                                                    text: ev.intl.string(ex.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, ti.FZ)(l, i, r, null == n ? void 0 : { viewMounts: n });
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", l, e);
                                    } finally {
                                        (0, g8.zv)(l, !1);
                                    }
                                })(t, o, c));
                        },
                    }),
                ],
            }),
        ],
    });
}
function pr(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, g8.d8)(t),
        s = a.useCallback(() => {
            ((0, g8.GC)(), n.current?.focus());
        }, [n]);
    return (0, i.jsx)(tj.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, t5.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, g8.GC)();
        },
        renderPopout: () => (null == r ? null : (0, i.jsx)(pl, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var pi = n(323140);
function pa() {
    return (0, i.jsx)(n0.y, { type: n0.t.SPINNING_CIRCLE_SIMPLE, className: pi.Hv, itemClassName: pi.C5 });
}
function ps(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: u, text: o, hint: c } = n,
        d = (0, sz.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, g7._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, g8.sB)(t.id),
        h = (0, g8.ZJ)(t.id),
        g = (0, gg.UC)(t.id),
        p = a.useRef(null),
        v = m || "publishing" === s;
    return null != r && ("guild" === t.install_scope || "secondary" !== f || v || h)
        ? (0, i.jsx)("div", {
              className: pi.As,
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, g1.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, c2.jA)(e, () =>
                                (0, i.jsx)(tv.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": ev.intl.string(ev.t.ogxXGq),
                                    onClose: c2.Z_,
                                    onSelect: c2.Z_,
                                    children: (0, i.jsx)(tb.Dr, {
                                        id: "unpublish-from-server",
                                        label: ev.intl.string(ex.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gx.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, i.jsx)(pr, {
                  projectId: t.id,
                  buttonRef: p,
                  children: (e) =>
                      (0, i.jsx)(ek.m, {
                          text: c,
                          targetElementRef: p,
                          children: (0, i.jsx)(x.$, {
                              buttonRef: p,
                              size: "sm",
                              variant: v ? "primary" : f,
                              icon: v ? pa : void 0,
                              text:
                                  m && "publishing" !== s
                                      ? ev.intl.string(ex.default.Rhx0rn)
                                      : "secondary" === u
                                        ? ev.intl.string(ex.default["120EFN"])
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
var pu = n(845079),
    po = n(631417);
function pc(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = ev.intl.string(ex.default.FzfmQ8);
    return (0, i.jsx)(b.A, {
        hideSearch: !0,
        toolbar: n,
        className: po.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: po.QF,
            children: [
                null == r
                    ? (0, i.jsx)(ul.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nm.A.colors.ICON_STRONG,
                          className: po.Kk,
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
                    ? (0, i.jsx)(ek.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(eA.D, {
                              className: po.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(pu.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(b.A.Title, { className: po.Qw, wrapperClassName: po.DD, children: t }),
                s
                    ? (0, i.jsxs)(p.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: po.qY,
                          children: [
                              (0, i.jsx)(lF.PencilIcon, {
                                  size: "xxs",
                                  color: nm.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              ev.intl.string(ex.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var pd = n(606128);
function pf(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: w, guildId: k } = e,
        A = a.useContext(eZ.A),
        [C] = a.useState(() => (null != A ? eJ.A.getProjectView(A) : null)),
        [S, I] = a.useState(C?.chatOpen ?? !0),
        [N, E] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != A && (0, eQ.g7)(A, { chatOpen: S, debugOpen: N });
    }, [A, S, N]);
    let _ = a.useCallback(
            (e) => {
                null != A && (0, eQ.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        M = (0, eG.Qy)(),
        P = (0, ez.f)("ConjureSelectedProjectScreen"),
        R = a.useCallback(() => I(!0), []),
        T = a.useCallback(() => {
            (E(!1), I(!0));
        }, []),
        { restoreState: L, handleRestoreVersion: D } = (function (e, t) {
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
                                (0, eV.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: ev.intl.formatToPlainString(ex.default.Z4n6LX, {
                                                            title: (0, eH.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eX.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: ev.intl.string(ex.default["PSdo+w"]),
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
        })(s, T),
        q = s?.id ?? null,
        F = (0, eY.bP)(),
        G = F?.blocking === !0 && F.projectId === q,
        {
            integrationStatus: z,
            isPreviewApplicationLoading: B,
            checkingIntegration: K,
            previewReady: W,
            hasFrame: H,
        } = (function (e) {
            let [t, n] = a.useState(null),
                l = e?.id ?? null,
                r = a.useRef(l),
                i = a.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [tl.Ay, tU.A],
                    () => (null == l ? null : (tl.Ay.getIntegrationStatus(l) ?? tU.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, to.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, e6.Qg)({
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
                            await (0, to.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tG.CG)(l)?.catch(() => (0, tG.U1)(l, e.signal)) ?? (0, tG.U1)(l, e.signal));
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
        V =
            (0, c.bG)([tH.A], () => (null == q ? void 0 : tH.A.getPublishStatus(q)?.previewAppChannels), [q]) ??
            z?.preview_app_channels,
        X = (0, c.bG)([tH.A], () => (null == q ? void 0 : tH.A.getPublishStatus(q)?.views?.views), [q]),
        Y = (0, c.bG)([tH.A], () => (null == q ? null : (tH.A.getPublishStatus(q)?.publishState ?? null)), [q]),
        Z = (0, c.bG)(
            [eD.Ay],
            () => {
                if (null == q) return !1;
                let e = eD.Ay.getConnState(q);
                return "failed" === e || "closed" === e;
            },
            [q],
        ),
        Q = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
        J = (0, c.bG)([eD.Ay], () => null != q && eD.Ay.isAccessRefused(q, Q), [q, Q]),
        {
            availability: ee,
            activeMode: et,
            setMode: ea,
            frameSurface: es,
            frameSurfaceOptions: ed,
            setFrameSurface: ef,
            appChannel: ey,
            setAppChannel: ew,
            view: ek,
            setView: eA,
            frameLaunchParams: eC,
            widgetApplicationId: eS,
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
                    previewAppChannels: f = tg,
                    previewViews: m = tp,
                    initialSelection: h,
                    onSelectionChange: g,
                } = e,
                [p, x] = a.useState(h?.mode ?? null),
                [v, b] = a.useState(h?.frameSurface ?? null),
                [j, y] = a.useState(h?.appChannel ?? null),
                [w, k] = a.useState(h?.view ?? null),
                [A, C] = a.useState(t);
            A !== t && (C(t), null != A && (x(null), b(null), y(null), k(null)));
            let S = a.useRef(g);
            (a.useLayoutEffect(() => {
                S.current = g;
            }),
                a.useEffect(() => {
                    S.current?.({ mode: p, frameSurface: v, appChannel: j, view: w });
                }, [p, v, j, w]));
            let I = null != n && n === t ? n : null,
                N = (0, c.bG)([tf.default], () => tf.default.getId()),
                { applicationWidgetConfig: E } = (0, tu.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, e6.yZ)({
                    widgetTop: _?.[ts.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[ts.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[ts.m.MINI_PROFILE] != null,
                }),
                P = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, to.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: $ } = (0, to.YY)(t ?? void 0),
                D = l || (0, td.X)(L),
                O = null != t && $ && null == L,
                q = (0, e6.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, e6.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = a.useMemo(() => (0, tm.ku)(r, m), [r, m]),
                {
                    frameSurface: z,
                    view: B,
                    appChannel: K,
                } = (0, tm.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = B?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, th.sY)(t, z, W);
                }, [t, z, W]),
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
                        n = U.map(tm.BR),
                        l = !F && (0 === e.length || U.includes(e9.U.MAIN));
                    for (let r of (0, th.Mm)(t)) {
                        let t = (0, th._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e9.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, tc.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, e6.Qs)(p, G),
                    setMode: x,
                    frameSurface: z,
                    frameSurfaceOptions: U,
                    setFrameSurface: b,
                    appChannel: K,
                    setAppChannel: y,
                    view: B,
                    setView: k,
                    frameLaunchParams: H,
                    widgetApplicationId: I,
                }
            );
        })({
            applicationId: s?.preview_application_id ?? null,
            previewApplicationId: s?.preview_application_id ?? null,
            declaredActivity: H,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: z?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: z?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(e2.q7.OVERLAY) === !0,
            previewAppChannels: V,
            previewViews: X,
            initialSelection: C?.previewSelection,
            onSelectionChange: _,
        }),
        eI = e7(s);
    ((0, e8.x)(q, (e) => {
        ee.modes.includes(e) && ea(e);
    }),
        eF(q, () => {
            (I(!0), E(!0));
        }));
    let eN = ee.modes.includes("frame"),
        eE = (0, c.bG)([e1.A], () => e1.A.isPaused(q), [q]),
        e_ = (function (e) {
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
                                          surface: e9.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === e9.U.APP_CHANNEL && n.length > 1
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
                x = (0, c.bG)([tK.A], () => tK.A.isBuilderPreviewMobile()),
                v = ev.intl.string(x ? ex.default.tKGF0Q : ex.default.peqEOY),
                b = a.useCallback(() => (0, e0.GG)(!x), [x]),
                j = (0, c.bG)([tK.A], () => tK.A.isBuilderPreviewLandscape()),
                y = ev.intl.string(j ? ex.default.tunI2l : ex.default.DoNdjA),
                w = a.useCallback(() => (0, e0.Lw)(!j), [j]),
                k = (0, th.jS)(t),
                A = o?.customId,
                C = a.useMemo(() => (0, th.Op)(k, r, A), [k, r, A]),
                S = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, th.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tB.A)(t?.preview_application_id ?? null, C),
                N = (0, tB.A)(t?.preview_application_id ?? null, tW.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, tW.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, th.Mm)(E.applicationId))
                            (0, tW.x1)(e) && !e.data.proxyTicketRefreshing && tz.A.refreshProxyTicket(e.id);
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
                backgroundPreviewSurfaces: S,
                previewFrame: I,
                refreshFrame: E,
                isRefreshing: _,
                handleRefresh: M,
            };
        })({
            project: s,
            modes: ee.modes,
            activeMode: et,
            frameSurface: es,
            frameSurfaceOptions: ed,
            previewAppChannels: V,
            previewViews: X,
            frameLaunchParams: eC,
            setMode: ea,
            setFrameSurface: ef,
            setAppChannel: ew,
            setView: eA,
        }),
        { previewSurface: eM, backgroundPreviewSurfaces: eP, previewFrame: eR } = e_,
        eL = (0, v.A)(eR),
        e$ = eN && !eE,
        eO = em(q),
        eq = eL.isPoppedOut ? ex.default.pmkK8i : eE ? ex.default.Yet11p : null,
        e3 = null != eq;
    function e4(e) {
        return null == eq ? e : ev.intl.formatToPlainString(eq, { label: e });
    }
    let e5 = a.useCallback(() => I(!1), []),
        {
            designFeedbackActive: te,
            designFeedbackToggleRef: tt,
            agentDrivingPreview: tn,
            designFeedbackLabel: tx,
            handleToggleDesignFeedback: tv,
        } = (function (e, t, n) {
            let { active: l } = U(e);
            a.useEffect(() => {
                null != e && l && !t && O(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eU.Zv)(e),
                s = ev.intl.string(i ? ex.default.Sme0T0 : l ? ex.default.vn5Rzu : ex.default["cl/Jyl"]),
                u = a.useCallback(() => {
                    if (null != e) {
                        if (l) return void O(e);
                        (n(), $(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(q, e$ && (!eL.isPoppedOut || eO), T),
        [tb] = a.useState(() => y.isPlatformEmbedded && (0, tF.qM)());
    a.useEffect(() => {
        null != q && eO && !e$ && eo(q);
    }, [q, eO, e$]);
    let tj = a.useCallback(() => {
            null != q &&
                (T(),
                (function (e) {
                    let t = er(e);
                    if (null != t) {
                        t.active || ei(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = en.getState();
                    en.setState({ byProject: { ...n, [e]: el } });
                })(q),
                ec(q, "marker"));
        }, [q, T]),
        ty = a.useCallback(
            (e) => {
                if (null != q) {
                    T();
                    for (let t of ((eb = { projectId: q, text: e }), ej)) t();
                }
            },
            [q, T],
        ),
        tw = a.useCallback(() => {
            null != q && eu(q);
        }, [q]),
        tk =
            e3 && !eO
                ? e4(ev.intl.string(ex.default["XWU+XF"]))
                : ev.intl.string(eO ? ex.default.tuQ5f3 : tn ? ex.default.agwlrD : ex.default["XWU+XF"]),
        tA = e3 ? e4(ev.intl.string(ex.default["cl/Jyl"])) : tx,
        tC = a.useCallback(() => {
            E((e) => !e && (I(!0), !0));
        }, []),
        tS = a.useCallback(() => E(!1), []),
        tI = a.useCallback(() => {
            null != q && (0, e0._j)(q);
        }, [q]),
        tN = a.useCallback(() => {
            null != q && (eE ? (0, e0._j)(q) : (0, e0.di)(q, eR?.id));
        }, [q, eE, eR?.id]),
        tE = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = eR?.id), (0, eD.Bn)(e), (0, tc.r)(t), (0, e0.rO)(e)), w());
        }, [s, eR?.id, w]),
        t_ =
            ((t = (0, ep.z)(s)),
            (l = a.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, eg.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, eh.A)({
                              title: ev.intl.formatToPlainString(ex.default["Gm+u1+"], { name: s.name }),
                              subtitle: ev.intl.string(ex.default.M7H3sJ),
                              confirmText: ev.intl.string(ex.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  R();
                                  try {
                                      await (0, eg.Hj)(t, e, ev.intl.string(ex.default.Owerd3));
                                  } catch {
                                      (0, d.P0)({ text: ev.intl.string(ex.default["Q+l4Hv"]), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, R],
            )),
            { onExport: t, onImport: (r = (0, eg.yN)(l)).open, importInput: r.input }),
        tM = a.useCallback(async () => {
            null == q ||
                (await (async function (e, t) {
                    return (0, tr.Qq)(tl.Ay.getIntegrationStatus(e))
                        ? (await (0, ta.b)(e), tl.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, ti.vL)(e, t)) !== "failed";
                })(q, k)) ||
                (0, d.P0)({ text: ev.intl.string(ex.default.ThLkCA), variant: "critical" });
        }, [q, k]),
        tP = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, e2._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && i && t?.preview_ready === !0 && (0, tr.Qq)(t),
                u = (0, c.bG)([eD.Ay], () => null != l && eD.Ay.isPreviewBotReady(l), [l]),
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
        })(s, z, et)
            ? (0, e6.aN)(et, {
                  installScope: s?.install_scope ?? null,
                  previewReady: W,
                  integrationInstalled: z?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: tM, loading: B }
                : K && null == z
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        tR = (0, c.bG)([tl.Ay], () => null != q && tl.Ay.isProjectDeleting(q), [q]);
    a.useEffect(() => {
        ((null == s && u) || tR) && w();
    }, [s, u, tR, w]);
    let tT = (0, tX.A)(q, k, K || B),
        { publishOptions: tL, pendingChanges: t$ } = tT,
        tO = (0, tV.A)(s),
        tq = a.useCallback(() => {
            null != s && (0, tY.A)(s, k);
        }, [s, k]),
        tQ = "frame" === et && !eE && (0, tW.x1)(eR) && (eL.isPoppedOut || eL.canPopout),
        t0 = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: L?.status === "restoring",
                    onRestoreVersion: (e, t) => D(e, t, !0),
                }),
                    (0, eW.mM)(async () => {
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
        }, [s, L?.status, D]);
    (0, eK.z)(q, t0);
    let t1 = null == s || J ? void 0 : () => (0, tZ.A)(s.id, { guildId: k, isPreview: !0 }),
        t2 = ee.modes.includes("widget") && "available" === ee.profileState ? eS : null,
        t3 = null == s ? null : (0, i.jsx)(ps, { project: s, button: tT }),
        t4 = ev.intl.string(ex.default.FzfmQ8),
        t5 = ev.intl.string(ex.default.xjJAQm),
        t7 = (0, i.jsx)(pc, {
            title: s?.name ?? ev.intl.string(ex.default.G1WwgK),
            project: s,
            onOpenProjectSettings: t1,
            draft: t$,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: pi.FO,
                          children: [
                              (0, i.jsx)(eT, { projectId: s.id, guildId: k }),
                              null != t1
                                  ? (0, i.jsx)(b.A.Icon, {
                                        icon: f.SettingsIcon,
                                        tooltip: t4,
                                        "aria-label": t4,
                                        onClick: t1,
                                    })
                                  : null,
                              (0, i.jsx)(gk, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, tl.PV)(s),
                                  onExport: t_.onExport,
                                  onHistory: t0,
                                  onConnectTool: P ? () => (0, eB.A)(s.id) : void 0,
                                  onToggleDebug: M ? tC : void 0,
                                  debugOpen: N,
                                  onRemix: tO && (0, tl.H_)(s) ? tq : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: pi.Cl,
                                  children: [(0, i.jsx)(tJ, { projectId: s.id }), t3],
                              }),
                              S || J
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: pi.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(b.A.Icon, {
                                                icon: m.PanelOpenIcon,
                                                tooltip: t5,
                                                "aria-label": t5,
                                                onClick: R,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        t8 = a.useId(),
        t6 = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: e9.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(et, es, ey, ek),
        t9 = eN
            ? tb
                ? (0, i.jsx)(b.A.Icon, {
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tk,
                      "aria-label": tk,
                      role: "switch",
                      "aria-checked": eO,
                      selected: eO,
                      disabled: (e3 || tn) && !eO,
                      onClick: eO ? tw : tj,
                  })
                : (0, i.jsx)(b.A.Icon, {
                      ref: tt,
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tA,
                      "aria-label": tA,
                      role: "switch",
                      "aria-checked": te,
                      selected: te,
                      disabled: e3 || tn,
                      onClick: tv,
                  })
            : null,
        ne =
            null != s && (null == Y ? Z : "nothing_built" !== Y)
                ? (0, i.jsx)(g0, {
                      solid: P,
                      editToggle: t9,
                      project: s,
                      toolbar: e_,
                      activeMode: et,
                      activeTarget: t6,
                      onCloseApp: tE,
                      onAdd: ty,
                      widgetRefreshApplicationId: t2,
                      previewPaused: eE,
                      onTogglePreviewPaused: tN,
                      onTogglePopout: tQ ? (eL.isPoppedOut ? eL.popIn : eL.popOut) : void 0,
                      poppedOut: eL.isPoppedOut,
                      agentDrivingPreview: tn,
                      previewControlsBlocked: e3,
                      blockedPreviewControlLabel: e4,
                      previewPanelId: t8,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(pi.nj, pd.T),
        children: [
            t_.importInput,
            (0, i.jsx)("main", {
                className: pi.JX,
                children: G
                    ? (0, i.jsx)("div", {
                          className: pi.j5,
                          children: (0, i.jsx)("div", {
                              className: pi.sD,
                              children: (0, i.jsx)(g.D, {
                                  variant: "heading-lg/semibold",
                                  children: ev.intl.string(ex.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: pi.j5,
                            children: [
                                t7,
                                (0, i.jsxs)("div", {
                                    className: pi.sD,
                                    children: [
                                        (0, i.jsx)(g.D, {
                                            variant: "heading-lg/semibold",
                                            children: ev.intl.string(ex.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: ev.intl.string(ex.default.fINulo),
                                        }),
                                        (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: ev.intl.string(ex.default["WFJ/vb"]),
                                            onClick: () => (0, tG.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : J
                        ? (0, i.jsxs)("div", {
                              className: pi.j5,
                              children: [
                                  t7,
                                  (0, i.jsx)("div", {
                                      className: pi.sD,
                                      children: (0, i.jsx)(g.D, {
                                          variant: "heading-lg/semibold",
                                          children: ev.intl.string(ex.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(ti.bI.Provider, {
                              value: tL,
                              children: (0, i.jsx)(
                                  gu,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tt,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: eM,
                                      frameLaunchParams: eC,
                                      backgroundPreviewSurfaces: eP,
                                      header: t7,
                                      controlBar: ne,
                                      solidToolbar: P,
                                      previewPanelId: null == ne ? void 0 : t8,
                                      previewPanelLabelledBy: null == ne || null == t6 ? void 0 : tD(t8, t6),
                                      chatOpen: S,
                                      onCloseChat: e5,
                                      debugOpen: M && N,
                                      onCloseDebug: tS,
                                      onRestoreVersion: D,
                                      onImportProject: (0, tl.PV)(s) ? t_.onImport : void 0,
                                      restoreState: L,
                                      previewReady: W,
                                      previewGate: tP,
                                      availability: ee,
                                      activeMode: et,
                                      widgetApplicationId: eS,
                                      overlayWidgetSize: eI,
                                      previewPaused: eE,
                                      onResumePreview: tI,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
