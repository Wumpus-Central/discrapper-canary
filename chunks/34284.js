n.d(t, { A: () => pm });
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
    eg = n(716594),
    ep = n(949757),
    ex = n(800202),
    ev = n(258576),
    eb = n(792996);
let ej = null,
    ey = new Set();
function ew(e) {
    return (
        ey.add(e),
        () => {
            ey.delete(e);
        }
    );
}
var ek = n(778712),
    eA = n(866665),
    eC = n(939249),
    eS = n(97808),
    eI = n(573435),
    eN = n(342296),
    eE = n(427262),
    e_ = n(503275),
    eM = n(315780),
    eP = n(497147);
let eR = ek._3.SIZE_24,
    eT = (0, ek.FT)(eR);
function eL(e) {
    let { projectId: t, guildId: n } = e,
        l = (0, c.bG)([eM.A], () => eM.A.getActiveUserIds(t), [t]),
        r = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id);
    a.useEffect(() => {
        for (let e of l) e !== r && (0, e_.Y_)(e);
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
        className: eP.WM,
        role: "group",
        "aria-label": eb.intl.string(ev.default.pQZqMA),
        children: [
            u.map((e, t) => {
                let l = t < u.length - 1 || o > 0;
                return (0, i.jsx)(
                    eI.Ay,
                    {
                        className: l ? eP.RO : void 0,
                        width: eT,
                        height: eT,
                        mask: l ? eI.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                        children: (0, i.jsx)(e$, { user: e, guildId: n }),
                    },
                    e.id,
                );
            }),
            o > 0
                ? (0, i.jsxs)(p.E, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: eP.OS,
                      children: ["+", o],
                  })
                : null,
        ],
    });
}
function e$(e) {
    let { user: t, guildId: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(eN.A, {
        targetElementRef: l,
        user: t,
        guildId: n,
        position: "bottom",
        clickTrap: !0,
        children: (e, r) => {
            let { isShown: a } = r;
            return (0, i.jsx)(eD, { user: t, guildId: n, buttonRef: l, popoutProps: e, profileOpen: a });
        },
    });
}
function eD(e) {
    let { user: t, guildId: n, buttonRef: l, popoutProps: r, profileOpen: a } = e,
        s = (0, eE.mG)(t);
    return (0, i.jsx)(eA.m, {
        text: a ? null : s,
        position: "bottom",
        ariaHidden: !0,
        children: (0, i.jsx)(eC.D, {
            ...r,
            innerRef: l,
            className: eP.KI,
            "aria-label": s,
            "aria-haspopup": "dialog",
            children: (0, i.jsx)(eS.eu, { src: t.getAvatarURL(n, (0, ek.FT)(eR)), size: eR, "aria-hidden": !0 }),
        }),
    });
}
var eO = n(596556);
let eq = new Set(),
    eF = null;
function eG(e, t) {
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
                eq.add(t),
                () => {
                    eq.delete(t);
                }
            );
        }, [e]));
}
var eU = n(400421),
    ez = n(573083),
    eB = n(971079),
    eK = n(61577),
    eW = n(686507),
    eH = n(192308),
    eV = n(128761),
    eX = n(503922),
    eY = n(967008),
    eZ = n(777847),
    eQ = n(227007),
    eJ = n(398773),
    e0 = n(735769),
    e1 = n(513845),
    e2 = n(802905),
    e3 = n(951178);
let e4 = { width: 320, height: 240 };
function e5(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : e4;
}
function e7(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function e8(e) {
    return e5(e?.preview_overlay_widget ?? null);
}
var e6 = n(855859),
    e9 = n(238490),
    te = n(991690);
function tt(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var tn = n(696645);
function tl(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var tr = n(260498),
    ti = n(814662),
    ta = n(738604),
    ts = n(378749),
    tu = n(598748),
    to = n(294323),
    tc = n(627363),
    td = n(457827),
    tf = n(25451),
    tm = n(46653),
    th = n(373677),
    tg = n(754027);
let tp = [],
    tx = [];
var tv = n(52724),
    tb = n(165862),
    tj = n(477782),
    ty = n(265872),
    tw = n(408278),
    tk = n(499373),
    tA = n(323384),
    tC = n(983851),
    tS = n(794083),
    tI = n(861004),
    tN = n(687966),
    tE = n(430392);
let t_ = { [te.U.APP_CHANNEL]: tA.AppsIcon, [te.U.VOICE_CHANNEL]: tC.VoiceNormalIcon, [te.U.MAIN]: tS.ActivitiesIcon };
function tM(e) {
    switch (e.mode) {
        case "frame":
            return t_[e.surface];
        case "widget":
            return tI.UserSquareIcon;
        case "overlay":
            return tN.GameControllerIcon;
        case "bot":
            return tE.RobotIcon;
    }
}
var tP = n(989171);
let tR = [
    {
        id: "app-channel",
        icon: tM({ mode: "frame", surface: te.U.APP_CHANNEL }),
        label: ev.default.giV2I7,
        prompt: ev.default.cmSEup,
    },
    { id: "bot", icon: tM({ mode: "bot" }), label: ev.default.hPEQqZ, prompt: ev.default.we48he },
    { id: "profile-widget", icon: tM({ mode: "widget" }), label: ev.default.UZRBAV, prompt: ev.default.fQjSfg },
    { id: "overlay-widget", icon: tM({ mode: "overlay" }), label: ev.default.SvQFfA, prompt: ev.default["2mTz98"] },
];
function tT(e) {
    return eb.intl.string(!0 === e ? ev.default.SWSZlt : ev.default.h2z6Lc);
}
function tL(e) {
    let { onAdd: t, panelId: n, solid: l, onCloseMenu: r } = e;
    return (0, i.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": tT(l),
        onClose: r,
        onSelect: r,
        children: (0, i.jsx)(tj.rX, {
            children: tR.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    tj.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eb.intl.string(r),
                        action: () => t(`${eb.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function t$(e) {
    let t = a.useRef(null),
        n = tT(e.solid);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tL, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tP.W,
                children: (0, i.jsx)(eA.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(tw.K, {
                        icon: tk.PlusMediumIcon,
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
var tD = n(388155);
function tO(e, t) {
    return `${e}-tab-${tl(t).replace(/\s+/g, "-")}`;
}
function tq(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tF(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: u, solid: c = !1 } = e,
        d = null == n ? null : tl(n),
        f = t.some((e) => tl(e) === d) ? d : t.length > 0 ? tl(t[0]) : null,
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tD.Mf}`))) a.observe(e);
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
        let t = m.current,
            n = e.currentTarget.closest(`.${tD.Mf}`);
        null != t && null != n && tq(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = m.current,
                t = g.current;
            null != e && null != t && tq(e, t);
        }, [d]),
        (0, i.jsxs)("div", {
            className: o()(tD.Os, { [tD.F$]: c }),
            children: [
                (0, i.jsx)("div", {
                    ref: m,
                    className: o()(tD.vR, { [tD.e$]: x.left, [tD.Rh]: x.right }),
                    children: (0, i.jsx)("div", {
                        ref: h,
                        className: tD.gj,
                        role: "tablist",
                        "aria-label": eb.intl.string(ev.default.I2ucou),
                        children: t.map((e) => {
                            let t = tl(e),
                                n = t === d,
                                a = (function (e, t) {
                                    if ("bot" === e.mode) return eb.intl.string(ev.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === te.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? tt(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, tn.X)(e.surface)
                                                : eb.intl.formatToPlainString(ev.default["6xVl+N"], {
                                                      surface: (0, tn.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return eb.intl.string(ev.default.y5GiL1);
                                        case "overlay":
                                            return eb.intl.string(ev.default["2940LX"]);
                                        case "bot":
                                            return eb.intl.string(ev.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tM(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? g : void 0,
                                    className: o()(tD.Mf, { [tD.yR]: n, [tD.Vh]: c }),
                                    children: (0, i.jsxs)(eC.D, {
                                        id: tO(u, e),
                                        className: tD.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? u : void 0,
                                        tabIndex: t === f ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: v,
                                        onFocus: b,
                                        children: [
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: tD.Ll }),
                                            (0, i.jsx)(p.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tD.Gn,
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
                (0, i.jsx)(t$, { onAdd: s, panelId: u, solid: c }),
            ],
        })
    );
}
var tG = n(27184),
    tU = n(233470),
    tz = n(153207),
    tB = n(625180),
    tK = n(672929),
    tW = n(111534),
    tH = n(165610),
    tV = n(722701),
    tX = n(533835),
    tY = n(719593),
    tZ = n(95264),
    tQ = n(616334),
    tJ = n(811587);
function t0(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [tr.Ay, tV.A],
            () => {
                let e = tr.Ay.getProject(t),
                    n = tV.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, tr.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tJ.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(ty.Q, {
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
                      text: eb.intl.string(eb.t.RDE0Sc),
                  }),
          })
        : null;
}
var t1 = n(450030),
    t2 = n(812771),
    t3 = n(58736),
    t4 = n(743898),
    t5 = n(333007),
    t7 = n(621466),
    t8 = n(775121),
    t6 = n(989145),
    t9 = n(81369),
    ne = n(826745),
    nt = n(34595),
    nn = n(470779);
function nl(e) {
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
        } = (0, nt.FM)({ projectId: t, surface: "design", onUploadFile: h }),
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
        className: o()(nn.M0, { [nn.ho]: N && !m, [nn.ET]: m }),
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
                              className: nn.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(eA.m, {
                              position: "bottom",
                              text: eb.intl.string(ev.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: nn.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": eb.intl.string(ev.default.lgvqSB),
                                  children: (0, i.jsx)(t9.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: nn.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(ne.y, {
                autoFocus: !0,
                rows: 1,
                className: nn.hF,
                value: s,
                placeholder: x ?? ("" === r ? eb.intl.string(ev.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eb.intl.string(ev.default.KCYqWL),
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
                      className: nn.ZO,
                      children: b.map((e) => (0, i.jsx)(nt.Nl, { draft: e, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function nr(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function ni(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function na(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? nr(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nr(e());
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
var ns = n(876798),
    nu = n(48507),
    no = n(193885),
    nc = n(744898),
    nd = n(803656),
    nf = n(241326),
    nm = n(972213),
    nh = n(646514);
function ng(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function np(e, t, n) {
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
let nx = np("red", ng(nh.A.unsafe_rawColors.RED_400), () => eb.intl.string(ev.default.tvXfjt)),
    nv = [
        nx,
        np("yellow", ng(nh.A.unsafe_rawColors.YELLOW_300), () => eb.intl.string(ev.default.FYuaJ1)),
        np("green", ng(nh.A.unsafe_rawColors.GREEN_360), () => eb.intl.string(ev.default["Vv+paS"])),
        np("blue", ng(nh.A.unsafe_rawColors.BLUE_345), () => eb.intl.string(ev.default.k9b1QJ)),
        np("white", ng(nh.A.unsafe_rawColors.WHITE), () => eb.intl.string(ev.default["1sOXwH"])),
    ];
function nb(e) {
    return nv.find((t) => t.id === e) ?? nx;
}
var nj = n(39416);
function ny(e) {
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
function nw(e) {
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
function nk(e) {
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
function nA(e) {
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
let nC = J.map((e) => nA(Math.min(16, e + 3))),
    nS = ee.map((e) => nA(Math.min(16, e / 2.5))),
    nI = [ev.default.jZtZUr, ev.default.cTQdD0, ev.default.J3ucEg],
    nN = {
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
            label: () => eb.intl.string(ev.default.oIZQbm),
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
            label: () => eb.intl.string(ev.default.ARNVr7),
        },
    };
function nE(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(eA.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nj.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(ns.k, {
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
function n_(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(eA.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(tw.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nM(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nj.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: nj.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nP(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nb(n.colorId),
        h = nN[o],
        g = eb.intl.string(ev.default.hUm825),
        p = eb.intl.string(ev.default.n5IA3a),
        x = eb.intl.string(ev.default.r5dX6t),
        v = eb.intl.string(ev.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nj.t$,
        children: [
            (0, i.jsx)("div", {
                className: nj.NT,
                children: (0, i.jsx)(nE, {
                    icon: nw,
                    label: eb.intl.string(ev.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ec(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nj.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eb.intl.string(ev.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nE, {
                        icon: ny,
                        label: eb.intl.string(ev.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ec(t, "move"),
                    }),
                    (0, i.jsx)(nE, {
                        icon: nu.LettersIcon,
                        label: eb.intl.string(ev.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ec(t, "text"),
                    }),
                    (0, i.jsx)(nM, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nE, {
                                icon: no.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ec(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nC.map((n, l) =>
                                (0, i.jsx)(
                                    nE,
                                    {
                                        icon: n,
                                        label: eb.intl.string(nI[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (ei(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nM, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nE, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ec(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nN).map((n) =>
                                (0, i.jsx)(
                                    nE,
                                    {
                                        icon: nN[n].icon,
                                        label: nN[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ec(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nM, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nE, {
                                icon: nk,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ec(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nS.map((n, l) =>
                                (0, i.jsx)(
                                    nE,
                                    {
                                        icon: n,
                                        label: eb.intl.string(nI[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (ei(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nM, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(n_, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nv.map((n) =>
                                (0, i.jsx)(
                                    nE,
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
                    (0, i.jsx)("div", { className: nj.Gz, role: "separator" }),
                    (0, i.jsx)(n_, {
                        icon: nc.UndoIcon,
                        label: eb.intl.string((0, y.cX)() ? ev.default["j/XmBQ"] : ev.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(n_, {
                        icon: nd.RedoIcon,
                        label: eb.intl.string((0, y.cX)() ? ev.default.C7jhpn : ev.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(n_, {
                        icon: nf.TrashIcon,
                        label: eb.intl.string(ev.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nj.Gz, role: "separator" }),
                    (0, i.jsx)(n_, { icon: nm.XLargeIcon, label: eb.intl.string(ev.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nR = nh.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nT = nh.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nL = nh.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function n$(e, t, n) {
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
                    (e.strokeStyle = nL),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nD(e) {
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
let nO = { dx: 0, dy: 0 },
    nq = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nF = 1;
function nG(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = en.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = U(s),
        c = (0, eH.Rv)(),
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
        let t = await (0, tG.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, t5.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tG.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (ea(s, h), () => ea(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nU, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function nU(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = na(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nO),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = nb(n.colorId),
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
                                  i(n, `fill="none" stroke="${nT}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nR}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nR}" stroke="${nT}" stroke-width="1"`),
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
        n$(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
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
                id: `mark-${nF++}`,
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
                                id: `mark-${nF++}`,
                                kind: "erase",
                                width: ee[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nF++}`,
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
                                id: `mark-${nF++}`,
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
                ((b.current = null), g(nO), ed(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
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
                    (0, t7.Cw)((0, t7.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nq[s];
                null != u && (e.preventDefault(), ec(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (t8.A.disable(), () => t8.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let U = Math.max(8, s.left - c - 8),
        z = null == N ? null : Z(null == b.current ? N : W(N, h.dx, h.dy), s);
    return (0, t5.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nj.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nj.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: nj.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eb.intl.string(ev.default["qlgN+X"]),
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
                                  className: nj.r1,
                                  style: { left: z.x, top: z.y, width: z.width, height: z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nj.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nj.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nj.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nj.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(nl, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: eb.intl.string(ev.default["8gX1lw"]),
                          label: eb.intl.string(ev.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, t6.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nj.ej,
                    style: { left: U, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nP, { projectId: t, state: n, onExit: D, onUndo: O, onRedo: q, onClear: F }),
                }),
            ],
        }),
        document.body,
    );
}
var nz = n(308081),
    nB = n(516521),
    nK = n(683071),
    nW = n(789645),
    nH = n(65593),
    nV = n(218394),
    nX = n(115982),
    nY = n(886540);
function nZ(e) {
    return !(0, nY.BL)(e) && !0 !== e.stopRequested;
}
var nQ = n(104317),
    nJ = n(643278),
    n0 = n(566424),
    n1 = n(289873),
    n2 = n(683063),
    n3 = n(140735),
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
                ? (0, i.jsx)(eC.D, { className: c, ...s, children: d })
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
        x = null != n || l;
    return (0, i.jsxs)(n7, {
        ...c,
        title: t,
        trailing: x
            ? (0, i.jsxs)("span", {
                  className: n8.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(n4.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: o()(n8.vg, f && n8.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: o()(l && n8.y6, !f && n8.RG),
        headerButtonProps: l ? { onClick: p, "aria-expanded": f, "aria-controls": d } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            s,
            (0, i.jsx)("div", {
                id: d,
                className: o()(l && n8.PH, !f && n8.yB),
                inert: !f,
                children: (0, i.jsx)("div", {
                    className: n8.p7,
                    children: (0, i.jsx)("div", { className: r, children: u }),
                }),
            }),
        ],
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
                    return eb.intl.string(ev.default.KvBdun);
                case "in_progress":
                    return eb.intl.string(ev.default["m5G9+S"]);
                case "unfinished":
                    return eb.intl.string(ev.default.lRpwhD);
                default:
                    return eb.intl.string(ev.default.sPGeWi);
            }
        })(t),
        children: [
            (0, i.jsx)(n1.y, {
                type: n1.y.Type.SPINNING_CIRCLE_SIMPLE,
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
                    n2.u,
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
    let c = eb.intl.formatToPlainString(ev.default["P/I+JW"], { completed: u, total: o }),
        d = eb.intl.formatToPlainString(ev.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(n9, {
        title: eb.intl.string(ev.default.RtzECX),
        meta: (0, i.jsx)(n6, { children: c }),
        superseded: s,
        className: le.Nr,
        bodyClassName: le.rf,
        beforeBody: r && !s ? (0, i.jsx)(n3.A, { role: "status", "aria-live": "polite", children: d }) : null,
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
                                    children: (0, i.jsx)(n0.A, {
                                        glyph: (0, i.jsx)(la.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(eC.D, {
                                    className: lu.pZ,
                                    onClick: c,
                                    "aria-label": eb.intl.string(ev.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(lu.Rk, ls.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(n0.A, {
                                            glyph: (0, i.jsx)(la.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, i.jsx)(eA.m, {
                                    text: eb.intl.string(ev.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(eC.D, {
                                        className: lu.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eb.intl.string(ev.default.RtzECX),
                                        children: (0, i.jsx)(nJ.ClipboardListIcon, {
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
                                                          eb.intl.formatToPlainString(ev.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = eb.intl.formatToPlainString(ev.default.jZlNst, { targets: l });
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
                        ((t = tr.Ay.getProject(e)?.name ?? e),
                        (n = eb.intl.formatToPlainString(ev.default.ScoZLp, { name: t, projectId: e })),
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
                    (0, i.jsx)(tw.K, {
                        icon: nW.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": eb.intl.string(ev.default.KQUuAZ),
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
                              children: eb.intl.string(ev.default.TbbzW5),
                          })
                        : (0, i.jsx)(lv.Z, {
                              label: eb.intl.string(ev.default["29gr8j"]),
                              placeholder: eb.intl.string(ev.default.twlOb6),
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
                        label: eb.intl.string(ev.default.XZNsDA),
                        value: u.prompt,
                        onChange: u.setPrompt,
                        maxLength: 4e3,
                        disabled: u.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: u.failed ? eb.intl.string(ev.default.kMZz8G) : null,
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
                        text: eb.intl.string(ev.default.gG4j6o),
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
        channel: [ev.default["9+dfPT"], ev.default.pGSJqE],
        role: [ev.default["2VkCoD"], ev.default.c8YlX8],
        user: [ev.default.GZIAxl, ev.default["4bptbQ"]],
        project: [ev.default.twlOb6, ev.default.twlOb6],
        server: [ev.default.ZWXDeI, ev.default.ZWXDeI],
    };
function lO(e, t) {
    return eb.intl.string(lD[e][+!!t]);
}
var lq = n(658675),
    lF = n(22231),
    lG = n(123292),
    lU = n(900797),
    lz = n(847374),
    lB = n(331322),
    lK = n(771871),
    lW = n(700915),
    lH = n(985965),
    lV = n(831819);
function lX(e) {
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
            className: lV.Nz,
            children: (0, i.jsxs)(lB.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(lW.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(lH.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lV.em,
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
                                                    text: eb.intl.string(ev.default.I5F6YX),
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
                              className: lV.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lK.z, {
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
var lY = n(344587),
    lZ = n(155078);
function lQ(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lJ = [];
function l0(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eb.intl.string(ev.default.ZZ641e)
          : eb.intl.string(1 === e.options.length ? ev.default["2g3gk9"] : ev.default.dkzChE);
}
var l1 = n(762026);
function l2(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function l3(e, t) {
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
var l4 = n(682163),
    l5 = n(300344),
    l7 = n(614733),
    l8 = n(904363),
    l6 = n(950902),
    l9 = n(136722),
    re = n(778858),
    rt = n(808728),
    rn = n(696451),
    rl = n(71393),
    rr = n(488926),
    ri = n(426035),
    ra = n(246338);
let rs = l9.kg(lN.xBc.VIEW_CHANNEL, lN.xBc.SEND_MESSAGES);
var ru = n(384017);
function ro(e) {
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
        className: ru.YX,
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
function rc(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, l5.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [tr.Ay],
                    () => {
                        let e = t ? tr.Ay.getProject(l) : null;
                        return null == e ? null : (0, ri.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || rn.Ay.isMember(r, n) || re.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [rt.A, rn.Ay, rl.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = rl.A.getGuild(r)?.safetyAlertsChannelId,
                            l = rt.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, ra.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && rn.Ay.isMember(r, n))
                            return rr.$3({ permission: rs, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? l9.BY;
                        return l9.X8(s, rs) ? null : a;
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
        : (0, i.jsx)(ro, { ...r, guildId: n, options: s, placeholder: lO("channel", !0 === r.question.multi_select) });
}
function rd(e) {
    let { guildId: t, ...n } = e,
        l = (0, l8.A)(t);
    return (0, i.jsx)(ro, { ...n, guildId: t, options: l, placeholder: lO("role", !0 === n.question.multi_select) });
}
function rf(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, l7.A)(t);
    return (0, i.jsx)(ro, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lO("user", !0 === n.question.multi_select),
    });
}
function rm(e) {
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
    return 0 === s.length ? n : (0, i.jsx)(ro, { ...l, options: s, placeholder: lO("project", !1) });
}
function rh(e) {
    let t = e.target;
    (0, t7.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rg(e) {
    let { fallback: t, ...n } = e,
        l = (0, lg.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(l4.Ay, { guild: e, size: l4.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: rh,
              onMouseUp: rh,
              children: (0, i.jsx)(ro, { ...n, options: r, placeholder: lO("server", !1) }),
          });
}
function rp(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, l6.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(rm, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rg, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(rc, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(rd, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(rf, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rx = n(87221),
    rv = n(26430),
    rb = n(750943),
    rj = n(173936),
    ry = n(95477),
    rw = n(256905),
    rk = n(490707),
    rA = n(800284),
    rC = n(907702);
function rS(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rk._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(rC.Gt, rC.b6),
              children: [
                  (0, i.jsx)(rx.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eb.intl.string(ev.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(rC.Gt, { [rC.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rC.Sl,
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
function rI(e) {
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
        v = eb.intl.formatToPlainString(ev.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: o()(rC.Vs, { [rC.Q9]: s, [rC.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(eC.D, {
                className: o()(rC.Up, { [rC.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": eb.intl.formatToPlainString(ev.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rC.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rS, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: g,
                                  })
                                : (0, i.jsx)("span", { className: rC.Gt }),
                            (0, i.jsx)("span", {
                                className: rC.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lq.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lK.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(p.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rC.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lZ.E)(t) : "")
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
                      className: rC.B4,
                      children: (0, i.jsx)(eA.m, {
                          text: eb.intl.string(ev.default.HQEXJM),
                          children: (0, i.jsx)(tw.K, {
                              icon: nf.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: x,
                              disabled: u,
                              "aria-label": eb.intl.string(ev.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: rC.B4,
                        children: (0, i.jsx)(eA.m, {
                            text: eb.intl.string(ev.default["4/eeDD"]),
                            children: (0, i.jsx)(tw.K, {
                                icon: rv.MaximizeIcon,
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
function rN(e) {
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
                      label: eb.intl.string(ev.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = a.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t6.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rw.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rA.B)(t, n[l].image.attachment_id),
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
        className: rC.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(rC.fF, "gallery" === m ? rC.nV : rC.nM, { [rC.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rI,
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
                                    rI,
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
            (0, i.jsx)(rE, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: eb.intl.string(/\bicons?\b/i.test(n.question) ? ev.default.qU4WN6 : ev.default.cbMDDB),
            }),
        ],
    });
}
function rE(e) {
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
        className: rC.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rC.QJ,
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rb.ImagePlusIcon,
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
                              icon: rj.LinkIcon,
                              text: eb.intl.string(ev.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rC.Fg,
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
                      className: rC.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rC.Hs,
                              children: (0, i.jsx)(ry.k, {
                                  label: eb.intl.string(ev.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eb.intl.string(ev.default.AVhvn8),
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
                              className: rC.gd,
                              children: [
                                  (0, i.jsx)(x.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eb.intl.string(ev.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: g,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(lG.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eb.intl.string(ev.default.eXZL4X),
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
function r_(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(eC.D, {
        className: o()(ru.uK, { [ru.ue]: l, [ru.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eb.intl.formatToPlainString(d ? ev.default["2p6UFz"] : ev.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, i.jsx)("span", { className: ru.dy, children: (0, i.jsx)(lq.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: ru.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: ru.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: ru.l8,
                        children: (0, i.jsx)(p.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: ru.ed,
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
                      className: ru.rM,
                      children: eb.intl.string(ev.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rM(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lQ(n)
        ? (0, i.jsx)(rN, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      r_,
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
let rP = [],
    rR = [];
function rT(e) {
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
        f = !0 === n.multi_select ? eb.intl.string(ev.default.tE8qbz) : l0(n);
    return (0, i.jsxs)("div", {
        className: o()(ru.Ge, ru.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: ru.aK,
                      children: f,
                  }),
            (0, i.jsx)(rM, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: l3(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lQ(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: ru.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: ru.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lF.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(ru.Pu, ru.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: ru.$0,
                      children: (0, i.jsx)(lG.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eb.intl.string(ev.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function rL(e) {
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
                [tr.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, tr.Ay.getProject(e)])),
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
                                callerHasPreview: null == h || (0, e3._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = s[a.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: d[a.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, l1.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, l1.Bw)(g, p),
                            value: p,
                            aria: (0, l1.sr)(g),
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
        el = lQ(X),
        er = en ? eb.intl.string(ev.default.tE8qbz) : l0(X),
        ei = en
            ? (y[X.id] ?? rP)
            : ((t = g[X.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lJ),
        ea = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = eb.intl.string(ev.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : l2(t[e.id])),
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
                        if (u) return l3(h, f(a));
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
                                    null != l && (0, t6.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t6.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !l2(e[d])) return e;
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
                                                error: { source: "upload", text: eb.intl.string(ev.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, t6.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eb.intl.string(ev.default.l79PMc),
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
        { text: eo, phase: ec } = (0, lY.Q)(X.question),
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
    let em = eb.intl.string(Q ? eb.t.iTcuma : eb.t.dcl9MQ),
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
    let ex = R?.moves;
    a.useEffect(() => {
        if (null == ex) return;
        let e = setTimeout(() => $(null), 400),
            t = setTimeout(() => F(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ex]);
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
        ek = 0 !== V || W ? void 0 : d,
        eS = (V > 0 && !W) || null != ek,
        eI = a.useCallback(
            (e) => {
                j((e) => ({ ...e, [X.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                el ? W || v((e) => ({ ...e, [X.id]: t })) : ey(t);
            },
            [W, el, X.id, ey],
        ),
        eN = a.useCallback(() => {
            (j((e) => ({ ...e, [X.id]: "" })), ey({ kind: "custom", text: eb.intl.string(ev.default.zxSq2q) }));
        }, [X.id, ey]),
        { multiPartFor: eE } = ea,
        e_ = a.useMemo(() => (en ? lR(X, ei, et, eE(X)) : null), [et, en, eE, X, ei]),
        eM = k[X.id] ?? rR,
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
                        return { kind: "image", attachment: t.attachment, text: eb.intl.string(ev.default.wTsP5l) };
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
                    (0, t7.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t7.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t7.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && eS
                            ? (e.preventDefault(), (ek ?? ew)())
                            : "ArrowRight" === e.key && eX && (e.preventDefault(), eZ())));
            },
            [ek, eS, eX, ew, eZ],
        ),
        eJ =
            el && !0 !== X.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: ru.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: ru.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lF.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(ne.y, {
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
                              placeholder: eb.intl.string(lE(X) ? ev.default.yLN1x6 : ev.default["tOC+tn"]),
                              "aria-label": eb.intl.formatToPlainString(ev.default["4JeYPB"], { question: X.question }),
                              disabled: W,
                              rows: 1,
                              className: ru.Pu,
                              "data-conjure-clarification-other": X.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(ru.$O, { [ru.fI]: eG && !ez, [ru.Oh]: ez }),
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
                className: ru.rf,
                style: null == D ? void 0 : { height: D.heading + D.rows },
                "data-moving": q ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: G,
                        className: ru.wx,
                        children: [
                            (0, i.jsx)(p.E, {
                                ref: z,
                                tag: "span",
                                id: `${X.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: Q ? void 0 : h,
                                className: o()(lj.TK, ru.R_, { [ru.TB]: "exit" === ec, [ru.JU]: "enter" === ec }),
                                children: eo,
                            }),
                            ef || Q
                                ? (0, i.jsx)("div", {
                                      className: lj.Q7,
                                      children: (0, i.jsx)(eA.m, {
                                          text: em,
                                          children: (0, i.jsx)(tw.K, {
                                              icon: Q ? lU.ChevronSmallUpIcon : lz.ChevronSmallDownIcon,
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
                                : (0, i.jsx)(eC.D, {
                                      className: o()(lj.gb, lj.Q7),
                                      onClick: eK,
                                      "aria-label": eb.intl.string(ev.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(nW.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: ru.Cg,
                        style: null == D ? void 0 : { insetBlockStart: D.heading },
                        children: (0, i.jsxs)("div", {
                            className: ru.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: B,
                                    className: ru.Ge,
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
                                                  className: ru.aK,
                                                  children: er,
                                              }),
                                        (0, i.jsx)(rM, {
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
                                                                  ((n = t[X.id] ?? rP),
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
                                            ? (0, i.jsx)(rp, {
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
                                        null != eP ? (0, i.jsx)(lX, { link: eP, disabled: W }) : null,
                                        null != X.note
                                            ? (0, i.jsx)(p.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: ru.aK,
                                                  children: X.note,
                                              })
                                            : null,
                                        l_(X) ? eJ : null,
                                        !0 === X.upload
                                            ? (0, i.jsx)("div", {
                                                  className: ru.$0,
                                                  children: (0, i.jsx)(lG.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eb.intl.string(ev.default.zxSq2q),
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
                                          rT,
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
                                      ? eb.intl.formatToPlainString(ev.default.yzYUjq, { index: V + 1, total: H })
                                      : null,
                          }),
                          (0, i.jsxs)("div", {
                              className: lj.zt,
                              children: [
                                  eS
                                      ? (0, i.jsx)(lG.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: f ?? eb.intl.string(ev.default.Pk5lfA),
                                            onClick: ek ?? ew,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  m
                                      ? null
                                      : (0, i.jsx)(x.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: eY
                                                ? (u ?? eb.intl.string(eb.t.geKm7t))
                                                : eb.intl.string(eV ? ev.default.ZcrbKz : ev.default.w1nRmT),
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
var r$ = n(557744),
    rD = n(223347),
    rO = n(611599);
n(205816);
var rq = n(155718),
    rF = n(886094);
function rG(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let rU = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function rz(e) {
    let t = Object.hasOwn(rU, e) ? rU[e] : e;
    return Object.hasOwn(lN.xBc, t) ? lN.xBc[t] : null;
}
function rB(e) {
    return e.type === rq.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === rq.kc.USER || e.type === rq.kc.MESSAGE
          ? ""
          : "/";
}
let rK = new rO.Vy("allowConjurePlanPermissions");
async function rW(e, t) {
    let n = (function (e, t) {
        let n = t.bot_permissions ?? [],
            l = tr.Ay.getProject(e),
            r = l?.guild_id == null ? null : rl.A.getGuild(l.guild_id),
            i = tr.Ay.getIntegrationStatus(e);
        if (0 === n.length || null == l || null == r || !(0, ti.Qq)(i)) return null;
        let a = l9.WQ(l9.iu(i?.approved_bot_permissions ?? "0"), l9.iu(i?.pending_bot_permissions ?? "0")),
            s = n.reduce((e, t) => {
                let n = rz(t);
                return null == n || l9.aI(n, lN.xBc.ADMINISTRATOR) || l9.X8(a, n) ? e : l9.WQ(e, n);
            }, l9.BY);
        return l9.aI(s, l9.BY) ? null : (0, ri.sD)(l, r, s.toString());
    })(e, t);
    if (null != n)
        try {
            await (0, tU.rj)(e, n);
        } catch (e) {
            rK.warn("Could not allow the plan permissions", e);
        }
}
var rH = n(890698),
    rV = n(27232),
    rX = n(505930);
let rY = [1, 2, 3, 4, 5];
n(786986);
var rZ = n(693654);
function rQ(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rZ.zm,
        children: [
            (0, i.jsx)(p.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, rH.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rZ.uf,
                children: rY.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rV.StarIcon : rX.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rZ.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rZ.hF,
                                    "aria-label": (0, rH.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rZ.d4, { [rZ.cO]: a }),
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
function rJ(e) {
    let { pending: t } = e,
        n = (0, rH.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rZ.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rZ.X8,
                children: (0, i.jsx)(eA.m, {
                    text: eb.intl.string(eb.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(tw.K, {
                        "aria-label": eb.intl.string(eb.t.WAI6xu),
                        icon: nW.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(lB.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(lB.B, {
                        gap: 4,
                        className: rZ.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eb.intl.string(ev.default.GVLtfq),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eb.intl.string(ev.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(lB.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rQ,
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
                                children: eb.intl.string(ev.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lb.f, {
                        label: eb.intl.string(ev.default.d28g0o),
                        placeholder: eb.intl.string(ev.default.EBB7lL),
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
                    (0, i.jsx)(lB.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(x.$, {
                            variant: "primary",
                            size: "sm",
                            text: eb.intl.string(ev.default.CYQood),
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
var r0 = n(894443),
    r1 = n(525530),
    r2 = n(564963),
    r3 = n(442331),
    r4 = n(513425);
function r5(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eb.intl.string(ev.default.F2yVHg) };
}
var r7 = n(512976),
    r8 = n(661095);
let r6 = new Set(),
    r9 = new Set();
function ie(e) {
    return (
        r9.add(e),
        () => {
            r9.delete(e);
        }
    );
}
function it(e) {
    if (!r6.has(e)) for (let t of ((r6 = new Set([...r6, e])), r9)) t();
}
function il() {
    return a.useSyncExternalStore(ie, () => r6);
}
function ir(e) {
    if ("assistant" !== e.role) return null;
    let t = r5(e.projectEvent);
    return null != t ? t : (0, nY.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function ii(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? ir(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ia(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eb.intl.string(ev.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != ir(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let is = [];
function iu(e, t, n) {
    let l = il(),
        r = (0, c.bG)([r4.A], () => null != n && ia(n, r4.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([r4.A], () => null != n && ii(r4.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [r3.A, lA.A],
            () => {
                var n;
                let l = r3.A.getSettings(e);
                return null == t || null == l
                    ? is
                    : ((n = (e) => lA.A.getChannel(e)?.name ?? null),
                      (0, r7.f8)(t, l).flatMap((e) => {
                          let t = (0, r7.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eb.intl.formatToPlainString(ev.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eb.intl.string(ev.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eb.intl.string(
                                                                      !0 === t
                                                                          ? ev.default.nXtpn3
                                                                          : ev.default["0vfaMW"],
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
                                                                              : eb.intl.string(ev.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eb.intl.string(ev.default.nEv677)
                                                                      : eb.intl.string(ev.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eb.intl.string(ev.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, r8.MQ)(l, t.def), n),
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
function io(e, t) {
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
            let l = (0, r7.f8)(e, t);
            return l.length > 0 && 0 === (0, r7.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, r7.xn)(n, t),
        needed: (0, r7.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let ic = new Set();
function id(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eH.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tQ.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => it(a) : void 0,
    });
}
var im = n(694264);
function ih(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => id(t, n.form), [n, t]),
        s = eb.intl.string(ev.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: im.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: im.P,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eb.intl.formatToPlainString(ev.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(x.$, { variant: "primary", size: "sm", text: eb.intl.string(ev.default.OCzOAI), onClick: r }),
            (0, i.jsx)(eA.m, {
                text: eb.intl.string(ev.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(tw.K, {
                    "aria-label": eb.intl.string(ev.default["920tul"]),
                    icon: nW.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var ig = n(975571),
    ip = n(427123);
let ix = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var iv = n(874421),
    ib = n(932111),
    ij = n(940874),
    iy = n(404373),
    iw = n(89222);
function ik(e) {
    return "" !== iw.A.getDraft(e).trim();
}
var iA = n(29080);
function iC(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nX.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nX.Lf)(r) }),
    };
}
var iS = n(62617),
    iI = n(182368);
let iN = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    iE = {
        snail: () => ev.default.ABeVsS,
        goat: () => ev.default.dhXay8,
        frog: () => ev.default.SHeweG,
        bunny: () => ev.default.FytFE1,
        cat: () => ev.default["5c+sHs"],
        caterpillar: () => ev.default["/FYcne"],
        butterfly: () => ev.default["Ib/AxK"],
        dog: () => ev.default.zDjBR1,
        spider: () => ev.default["6sxyrN"],
        bee: () => ev.default.cVtefg,
        bot: () => ev.default.MjCw0v,
    },
    i_ = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, iS.Z)(),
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
                        () => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, iS.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: iI.u, tint: "var(--illo-purple-40)" },
    };
function iM(e) {
    return { ...i_[e], name: eb.intl.string(iE[e]()) };
}
function iP(e) {
    return iN.includes(e) ? iM(e) : void 0;
}
function iR(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % iN.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, iN[(t + n) % iN.length]);
            }),
            l
        );
    })(e))
        t.set(n, iM(l));
    return t;
}
var iT = n(615839);
function iL(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eb.intl.string(ev.default.KcFvbo);
}
var i$ = n(60160),
    iD = n(101147);
function iO(e) {
    let t = (0, nX.SY)(e.steps);
    return null != t ? (0, nX.WQ)(t) : iL(e.task);
}
function iq(e) {
    let t = iR(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? iP(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: iL(e.task),
                      todoId: e.task.todoId,
                      line: iO(e),
                  },
              ];
    });
}
function iF(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nX.SY)(n.steps),
        d = o
            ? iO(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(iL(e));
                  switch (e.status) {
                      case "failed":
                          return eb.intl.formatToPlainString(ev.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eb.intl.formatToPlainString(ev.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eb.intl.formatToPlainString(ev.default["++9woZ"], {
                                  task: t,
                                  duration: (0, iT.MB)(e.durationMs),
                              });
                          return eb.intl.formatToPlainString(ev.default.nmI9Uh, { task: t });
                      default:
                          return eb.intl.formatToPlainString(ev.default.nmI9Uh, { task: t });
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
                                            iD.A,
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
                                      children: (0, i.jsx)(i$.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(n0.A, {
        glyph: (0, i.jsx)(n2.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: iL(u),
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
var iG = n(998445),
    iU = n(643210),
    iz = n(648127),
    iB = n(372795),
    iK = n(163897);
let iW = "conjure-browser-viewer";
function iH(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [iU.A],
            () =>
                n.flatMap((e) => {
                    let n = iU.A.getTab(t, e);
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
        className: iK.kR,
        "aria-label": eb.intl.string(ev.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(iV, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iV(e) {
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
        c = (0, eH.Ry)(iW),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iz.i)(l.session);
    return (0, i.jsxs)(eC.D, {
        innerRef: s,
        className: o()(iK.Nr, h && iK.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eH.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iW },
                )
            );
        },
        "aria-label": eb.intl.formatToPlainString(ev.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: iK.Gt,
                children: [
                    (0, i.jsx)(iB.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: iK.Ji,
                        "aria-label": eb.intl.formatToPlainString(ev.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: iK.qf,
                              children: (0, i.jsx)(iG.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: iK.HS,
                              children: (0, i.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eb.intl.string(ev.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: iK.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(iK.W9, h && iK.oM) }),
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
var iX = n(268409);
let iY = new WeakMap(),
    iZ = new WeakMap();
function iQ(e) {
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
            [r4.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iY.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iZ.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iZ.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iY.set(e, n), n);
                })(r4.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iX.h, children: (0, i.jsx)(iH, { projectId: t, sessionIds: u }) });
}
var iJ = n(469393);
function i0(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eV.lG)(t.authored_at);
    return (0, i.jsx)(n7, {
        title: eb.intl.string(ev.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: iJ.r,
            children: [
                (0, i.jsxs)("div", {
                    className: iJ.z,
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
                          text: eb.intl.string(ev.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var i1 = n(288610),
    i2 = n(493490),
    i3 = n(17742);
let i4 = [];
function i5(e) {
    let t = (0, c.bG)([i2.A], () => (null != e ? i2.A.getCaptures(e) : i4)),
        n = (0, c.bG)([i2.A], () => (null != e ? i2.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, i3._F)(e, n);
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
var i7 = n(714917),
    i8 = n(463660),
    i6 = n(970211);
function i9(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([i7.A], () => (null != e ? i7.A.getBackground(e) : null)),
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
                                r = await (0, i8.Mg)(e, l);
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
        u = i5(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: i6.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(i6.LO, { [i6.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function ae(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let at = ["command", "user_command", "message_command", "message"],
    an = new Set([rq.kc.CHAT, rq.kc.USER, rq.kc.MESSAGE]);
function al(e) {
    return e.type ?? rq.kc.CHAT;
}
function ar(e) {
    return an.has(al(e));
}
function ai(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function aa(e, t) {
    let n = at.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !ai(e)), ...n.filter(ai)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || ai(r) || l.push(r);
    }
    return at.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function as(e, t, n) {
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
    let s = e.commands.filter(ar).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (al(e)) {
                    case rq.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case rq.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(ai),
        o = i.length > 0 ? aa([...i, ...u], !0) : aa("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var au = n(377941),
    ao = n.n(au);
let ac = {
        [e3.q7.APP_CHANNEL]: ev.default["3/aHX6"],
        [e3.q7.VOICE_CHANNEL]: ev.default["3/aHX6"],
        [e3.q7.ACTIVITY]: ev.default["3/aHX6"],
        [e3.q7.OVERLAY]: ev.default["rPpf5/"],
        [e3.q7.PROFILE_WIDGET]: null,
        [e3.q7.AUTOMOD]: null,
        [e3.q7.BOT]: null,
        [e3.q7.APPLICATION_COMMANDS]: null,
    },
    ad = [e3.q7.ACTIVITY, e3.q7.APP_CHANNEL, e3.q7.VOICE_CHANNEL, e3.q7.OVERLAY];
function af(e) {
    return ad.find((t) => ae(e, t)) ?? null;
}
let am = 1920 / 1018;
function ah(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let ag = ah(24, 1018),
    ap = ah(24, 1920);
function ax(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var av = n(90947),
    ab = (((l = {}).IMAGE = "image"), l),
    aj = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    ay = n(773669);
let aw = [],
    ak = {},
    aA = {};
function aC(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function aS(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: ab.IMAGE,
        visibility: aj.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var aI = n(127258),
    aN = n(803306),
    aE = n(587895),
    a_ = n(432005),
    aM = n(963852),
    aP = n(95701),
    aR = n(619019);
let aT = new aP.nA({ id: "1337", guild_id: "1337", type: lN.rbe.GUILD_TEXT, name: "preview" });
function aL(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([j.default], () => j.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, aN.nj)(new aR.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let a$ = /^@\S+/;
var aD = n(775602);
let aO = [ev.default["3eTjcV"], ev.default.l3j5nS];
var aq = n(486020),
    aF = n(46054),
    aG = n(200700);
let aU = {
        alert: { label: () => eb.intl.string(ev.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => eb.intl.string(ev.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => eb.intl.string(ev.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => eb.intl.string(ev.default.RGzFNK), blockedStyle: !1 },
    },
    az = {
        blocked: { label: () => eb.intl.string(ev.default.YdnZ8q), tone: "red" },
        alert: { label: () => eb.intl.string(ev.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => eb.intl.string(ev.default.RGzFNK), tone: "green" },
    },
    aB = ["blocked", "alert", "allowed"],
    aK = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aW(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : eb.intl.formatToPlainString(eb.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aG.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? eb.intl.formatToPlainString(eb.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? eb.intl.formatToPlainString(eb.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? eb.intl.formatToPlainString(eb.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? eb.intl.formatToPlainString(eb.t.opVZ9q, { mins: n / 60 })
                                      : eb.intl.formatToPlainString(eb.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var aH = n(984097),
    aV = n(13673);
let aX = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aY(e) {
    let { example: t } = e,
        n = aW(t);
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
let aZ = ["glazedgamer", "sprinkles", "donutking"];
function aQ(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = aU[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(aH.nM, { [o()(aH.HV, aV.DX)]: s }),
        children: [
            (0, i.jsx)(n3.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: aH.my,
                children: (0, i.jsx)(eS.eu, {
                    src: (0, aq.AE)(void 0, void 0),
                    size: ek._3.SIZE_24,
                    "aria-label": eb.intl.string(ev.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: aH.fw,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aF.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(aY, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aJ(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = az[t.section],
        s = new Set(t.examples.map(aW)),
        u = 1 === s.size ? t.examples.map(aW)[0] : null;
    return (0, i.jsxs)("div", {
        className: aH.UO,
        children: [
            (0, i.jsxs)("div", {
                className: aH.RZ,
                children: [
                    (0, i.jsx)(p.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aX[r.tone],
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
                                      className: aH.IQ,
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
                className: aH.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(aQ, { example: e, username: aZ[(n + t) % aZ.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function a0(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aB
                .map((e) => ({ section: e, examples: t.filter((t) => aK[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: aH.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: aH.hk,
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
                    aJ,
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
var a1 = n(276293),
    a2 = n(460905),
    a3 = n(110384),
    a4 = n(365199),
    a5 = n(633018),
    a7 = n(763754),
    a8 = n(267508),
    a6 = n(194085),
    a9 = n(20851),
    se = n(692508),
    st = n(798819);
function sn(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(st.item, st.labelContainer, st.colorDefault, {
            [st.focused]: !0 === t.highlighted,
            [st.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: st.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: st.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(st.label, se.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: st.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: st.icon }),
                  })
                : null,
        ],
    });
}
function sl(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, se.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: eb.intl.string(eb.t["5IEsGx"]), icon: a3.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: eb.intl.string(eb.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(st.menu, se.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: st.scroller,
            children: [
                (0, i.jsx)(sn, { item: s }),
                (0, i.jsx)("div", { className: st.separator }),
                (0, i.jsx)(sn, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sr() {}
function si(e) {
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
        (n = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(x))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([aE.A], () => aE.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? eb.intl.string(ev.default.JEYq8M)),
        (u = (0, c.bG)([j.default], () => (null != l ? j.default.getUser(l) : void 0), [l])),
        (f = aL("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = aL("31338", eb.intl.string(ev.default["9iAOsw"]), { discriminator: "0003" })),
        (g = aL("31339", (0, eE.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, a_.rh)({
                                          ...(0, aM.Ay)({
                                              channelId: aT.id,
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
                                                        type: aI.G.APPLICATION_COMMAND,
                                                        user: (0, aM.Vi)(s),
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
                                          (d(((l = t.user), l.trim().replace(a$, `<@${a.id}>`)), s),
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
                                  targetMessage: eb.intl.string(ev.default["y+QYes"]),
                                  memberMessage: eb.intl.string(ev.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = aT.name;
    return (0, i.jsxs)("div", {
        className: se.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: se.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(a1.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(se.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? se.Rz : void 0,
                            children: [
                                (0, i.jsx)(a9.A, {
                                    message: n,
                                    channel: aT,
                                    author: (0, a7.FT)(n.author, aT),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (y ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(a8.A, { message: n, channel: aT }) : void 0,
                                    usernameClassName: r?.target === "user" ? se.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: se.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(a6.Ay, {
                                              children: [
                                                  (0, i.jsx)(a6.qv, {
                                                      label: eb.intl.string(eb.t.lfIHs4),
                                                      icon: a2.ReactionIcon,
                                                      onClick: sr,
                                                  }),
                                                  (0, i.jsx)(a6.qv, {
                                                      label: eb.intl.string(eb.t["5IEsGx"]),
                                                      icon: a3.ArrowAngleLeftUpIcon,
                                                      onClick: sr,
                                                  }),
                                                  (0, i.jsx)(a6.qv, {
                                                      label: eb.intl.string(eb.t["UKOtz+"]),
                                                      icon: a4.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sr,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? se.ET : se.je,
                                          inert: !0,
                                          children: (0, i.jsx)(sl, {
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
                className: se.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(a5.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: eb.intl.formatToPlainString(eb.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var sa = n(332173);
function ss(e) {
    let { name: t } = e;
    return (0, i.jsxs)(sa.A, { children: ["/", t] });
}
function su(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(ao());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(ss, { name: e.name }, e.start) : e.text));
}
n(827669);
var so = n(757789),
    sc = n(26137),
    sd = n(231483),
    sf = n(558393);
let sm = { frame: ev.default.Z2bt4u, bot: ev.default.EbvC13, commands: ev.default.EbvC13, automod: ev.default.tiMvei },
    sh = {
        user_widget: { server: ev.default.VlI3et, personal: ev.default.njJ4YL },
        overlay_widget: { server: ev.default.nUcjJ1, personal: ev.default.RDpKqP },
    };
function sg(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sp = n(573634);
let sx = {
    frame: tN.GameControllerIcon,
    overlay_widget: so.WindowTopIcon,
    user_widget: sc.UserCircleIcon,
    bot: tE.RobotIcon,
    commands: tE.RobotIcon,
    automod: sd.ShieldIcon,
};
function sv(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(sp.e7, l),
        children: [(0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sb(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: sp.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: sp.jw,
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
function sj(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: sp.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(sp.Vo, sp.G),
                children: (0, i.jsx)(tA.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: sp.aV,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sy(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: sp.wZ,
        children: t.map((e, t) => {
            let n = rB(e),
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
                                ? (0, i.jsx)(ss, { name: e.name })
                                : (0, i.jsx)(sa.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sw(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: sp.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: sp.Aw,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(su, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sk(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = sg(t) ? tA.AppsIcon : sx[t.kind],
        o = (function (e, t) {
            if (sg(e)) return eb.intl.string(ev.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sh[e.kind];
                return eb.intl.string(t ? n.server : n.personal);
            }
            return eb.intl.string(sm[e.kind]);
        })(t, n),
        c = n && t.kind in sh ? eb.intl.string(ev.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: sp.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: sp.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: sp.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(p.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: sp.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(su, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sw, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: sp.PG, children: a }) : null,
        ],
    });
}
function sA(e) {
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
                                let n = t.map(ao()).join("|");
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
        className: sp.aN,
        children: [
            (0, i.jsxs)("div", {
                className: sp.Lv,
                children: [(0, i.jsx)(g.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: sp.yF, role: "separator" }),
                            (0, i.jsx)(sk, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? sf.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ev.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = rz(e)) ? (0, rF.A)(t, r) : rG(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ev.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: rG,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eb.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, i.jsx)(
                                                      sv,
                                                      { caption: n, children: (0, i.jsx)(sb, { labels: l }) },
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
                                                        let n = eb.intl.string(ev.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(e3.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: tt(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(e3.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(e3.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                sv,
                                                                {
                                                                    className: sp.Iw,
                                                                    caption: eb.intl.formatToPlainString(
                                                                        ev.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: sp.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sj,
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
                                                            ? [eb.intl.string(ev.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eb.intl.string(ev.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, i.jsx)(
                                                                    sv,
                                                                    {
                                                                        caption: eb.intl.string(ev.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sb, { labels: r }),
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
                                                              sv,
                                                              {
                                                                  caption: eb.intl.string(eb.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sy, { commands: e.commands }),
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
var sC = n(633075),
    sS = n(591410),
    sI = n(27399);
function sN(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        r = a.useMemo(() => new sC.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sI.H,
              children: (0, i.jsx)(sS.A, {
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
var sE = n(443863);
function s_(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: ah(a.width * t, 1920), height: ah(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(i9, { projectId: n }),
            (0, i.jsx)("div", {
                className: sE.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": ag,
                    "--custom-conjure-plan-overlay-widget-end": ap,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sE.M7, onError: s }),
            }),
        ],
    });
}
function sM(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t6.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rw.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rA.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sP(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sR(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sP(50);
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
            className: o()(sE.nj, sE.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(am) },
            children: (0, i.jsx)(s_, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sT(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rk._)(t, r);
    return s
        ? null
        : (0, i.jsx)(eC.D, {
              className: sE.xX,
              onClick: () => sM(t, [{ id: r, alt: l }], 0),
              "aria-label": eb.intl.string(ev.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sE.sN, onError: u }),
          });
}
function sL(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rk._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: x,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([aD.Ay], () => aD.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aO.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: aO.map((e) => eb.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = eb.intl.string(ev.default.mjryK4),
        y = eb.intl.string(ev.default["rPpf5/"]),
        { generateImage: w } = (0, i1.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sR, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sE.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(eC.D, {
                      className: o()(sE.xX, sE.nj, { [sE.qQ]: 0 === x }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(am) },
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
                                  t = await (0, t6.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sP(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, rw.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rA.B)(n, l) },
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
                      "aria-label": eb.intl.string(ev.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === x
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sE.Ac, onError: d })
                                : (0, i.jsx)(s_, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sE._4,
                      role: "group",
                      "aria-label": eb.intl.string(ev.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              eC.D,
                              {
                                  className: o()(sE.c, { [sE.Cw]: x === t }),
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
function s$(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rk._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(eC.D, {
                  className: sE.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sE.rA, onError: u }),
              }),
          });
}
function sD(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eb.intl.formatToPlainString(ev.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sE.Op,
              children: (0, i.jsxs)("div", {
                  className: sE.uW,
                  children: [
                      (0, i.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eb.intl.string(ev.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sE.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(s$, { projectId: t, id: r, alt: a, onOpen: () => sM(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sO(e) {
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
            ((n = ae(v, e3.q7.APPLICATION_COMMANDS)),
            (l =
                ae(v, e3.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(ar)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : as(v, l, {
                              message: eb.intl.string(ev.default.J7qggf),
                              reply: eb.intl.string(ev.default.nqYtiy),
                              event: eb.intl.string(ev.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        w = (function (e, t) {
            let { widget_config: n, widget_preview: l = aA } = t,
                r = (0, c.bG)([ay.default], () => ay.default.locale),
                i = (0, c.bG)([tr.Ay], () => {
                    let t = tr.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(ak);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t6.PK)(e, l.id).then(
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
                                                          ...aC(n),
                                                          ...(null != n.fallback ? { fallback: aC(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = av.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[tu.m.WIDGET_TOP] || null == a[tu.m.WIDGET_BOTTOM]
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
                                                                    type: av.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: av.oG.NUMBER, value: i })
                                                                : (r[e] = { type: av.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(aS),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: aw,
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
                        .filter((e) => "/" === rB(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        S =
            ((u =
                null == (s = af(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = v.design_image) && o.id !== ax(v)?.id ? o : null),
            (f = ax(v)),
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
                    null != f && null != h ? { experienceId: h, design: f, size: e5(v.overlay_widget ?? null) } : null,
            }),
        I = a.useMemo(
            () =>
                v.commands.some(ar)
                    ? as({ ...v, bot: void 0 }, "commands", {
                          message: eb.intl.string(ev.default.J7qggf),
                          reply: eb.intl.string(ev.default.nqYtiy),
                          event: eb.intl.string(ev.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        N = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(g)?.name, [g]),
        E = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(g)?.install_scope === "guild", [g]),
        _ = (0, c.bG)(
            [tr.Ay, rl.A],
            () => {
                let e = tr.Ay.getProject(g)?.guild_id;
                return null != e ? (rl.A.getGuild(e) ?? null) : null;
            },
            [g],
        ),
        M =
            k && null != b
                ? eb.intl.formatToPlainString(ev.default.YZ3qJs, { version: b.version })
                : eb.intl.string(ev.default["3b6e7o"]),
        P = k ? (0, i.jsx)(n6, { children: eb.intl.string(ev.default.hF2c41) }) : null;
    return (0, i.jsxs)(n9, {
        title: M,
        meta: P,
        superseded: k,
        bodyClassName: sE.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sE.Qs,
                children: (0, i.jsx)(sA, {
                    appName: N ?? v.experiences?.[0]?.name ?? "",
                    inServer: E,
                    guild: _,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(su, { text: v.summary, commandNames: C }),
                            }),
                            (0, i.jsx)(sD, { projectId: g, proposal: v }),
                            "" !== A
                                ? (0, i.jsxs)("section", {
                                      className: sE.uW,
                                      children: [
                                          (0, i.jsx)(p.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eb.intl.string(ev.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(p.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(su, { text: A, commandNames: C }),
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
                                            ? (0, i.jsx)(sT, {
                                                  projectId: g,
                                                  design: S.ui.design,
                                                  alt: eb.intl.string(
                                                      null == (t = af(v)) ? ev.default["3/aHX6"] : ac[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === S.overlay?.experienceId
                                            ? (0, i.jsx)(sL, {
                                                  projectId: g,
                                                  design: S.overlay.design,
                                                  size: S.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != w ? (0, i.jsx)(sN, { ...w }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, i.jsx)(a0, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || ai(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, y, I);
                                return t.length > 0 ? (0, i.jsx)(si, { projectId: g, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: C,
                }),
            }),
            null == j || k
                ? null
                : (0, i.jsxs)("div", {
                      className: sE.qr,
                      children: [
                          (0, i.jsx)(x.$, {
                              variant: "primary",
                              size: "sm",
                              text: eb.intl.string(ev.default["6S+wRM"]),
                              onClick: () => {
                                  (rW(g, v), j());
                              },
                          }),
                          (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: eb.intl.string(ev.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
var sq = n(289565);
function sF(e) {
    let { onDismiss: t, children: n } = e;
    return null == t
        ? (0, i.jsx)("div", { className: sq.m, children: n })
        : (0, i.jsxs)("div", {
              className: sq.Z,
              children: [
                  n,
                  (0, i.jsx)(eA.m, {
                      text: eb.intl.string(eb.t.WAI6xu),
                      asContainer: !0,
                      children: (0, i.jsx)(tw.K, {
                          "aria-label": eb.intl.string(eb.t.WAI6xu),
                          icon: nW.XSmallIcon,
                          variant: "icon-only",
                          size: "sm",
                          onClick: t,
                      }),
                  }),
              ],
          });
}
function sG(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sU(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sG(t, e.status);
}
let sz = new WeakMap();
var sB = n(752605);
function sK(e) {
    let { projectId: t, publish: n } = e,
        l = (0, sB.A)(t, n);
    return (0, i.jsx)(x.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sW(e) {
    let { projectId: t, cta: n } = e,
        l = (0, ta.Ay)(t);
    return null != l && sU(l, n)
        ? (0, i.jsx)(sF, {
              children: (0, i.jsxs)(lB.B, {
                  gap: 12,
                  align: "start",
                  children: [
                      (0, i.jsx)(sK, { projectId: t, publish: l }),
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
var sH = n(303345),
    sV = n(416473),
    sX = n(289830);
function sY(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [tr.Ay],
                    () => {
                        let t = tr.Ay.getProject(e);
                        return null != t && (0, tr.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sV.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sH.A ? e.message : eb.intl.string(ev.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? eb.intl.formatToPlainString(ev.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eb.intl.formatToPlainString(ev.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eb.intl.formatToPlainString(ev.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eb.intl.formatToPlainString(ev.default["q4AgE/"], { count: t / 60 })
                          : eb.intl.formatToPlainString(ev.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(n7, {
        title: eb.intl.string(ev.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sX.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sX.z,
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
                            children: eb.intl.string(ev.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eb.intl.string(ev.default.k4IRsm),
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
                          text: eb.intl.string(ev.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var sZ = n(478016),
    sQ = n(989271);
function sJ(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(eC.D, {
        className: o()(sQ.nM, { [sQ.f1]: s, [sQ.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": eb.intl.formatToPlainString(ev.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sQ.jo,
                children: [
                    n
                        ? (0, i.jsx)(sZ.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sQ.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(p.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sQ.G9,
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
function s0(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(n7, {
        title: eb.intl.string(ev.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                sJ,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var s1 = n(313537),
    s2 = n(125372);
let s3 = {
        add_to_server: ev.default["7SD3ul"],
        remove_from_server: ev.default.ErhKil,
        change_server: ev.default["1E5/ay"],
    },
    s4 = {
        add_to_server: ev.default["Wy+mGW"],
        remove_from_server: ev.default.vUWHZe,
        change_server: ev.default.MfnSEe,
    };
var s5 = n(404938),
    s7 = n(733791),
    s8 = n(680032),
    s6 = n(624048),
    s9 = n(947275),
    ue = n(127062),
    ut = n(280645),
    un = n(177953),
    ul = n(950305),
    ur = n(152367),
    ui = n(664121),
    ua = n(32924);
let us = {
    bots: tE.RobotIcon,
    channels: tA.AppsIcon,
    test_app: ue.BeakerIcon,
    profile_widget: ut.IdCardIcon,
    overlay: tN.GameControllerIcon,
    automod: sd.ShieldIcon,
    collaboration: un.GroupIcon,
    only_you: ul.UserIcon,
    location: ur.MagicWandIcon,
    server: ui.ServerIcon,
    settings: f.SettingsIcon,
};
function uu(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(lB.B, {
        gap: 8,
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eb.intl.string(ev.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: ua.aP,
                children: t.map((e) => {
                    let t = us[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: ua.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: ua.Kk,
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
function uo(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tU.GO)(e.id), [e.id]);
            let i = (0, s7.Bs)(e.id),
                s = (0, c.bG)(
                    [tr.Ay, tV.A],
                    () => {
                        let t = tV.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                tr.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                g = a.useMemo(() => (0, s8.wJ)(e, d, f), [e, d, f]),
                p = a.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: s }), (0, s6.u6)(e.id));
                    try {
                        await (0, tU.kY)(e.id);
                    } catch {
                        return ((0, s6.MX)(e.id), r(eb.intl.string(ev.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, s9.Ay)(e, "removed"));
                    let t = tr.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eb.intl.formatToPlainString(t ? ev.default.tOu7uv : ev.default.TWYUzf, { app: h });
                }, [h, s, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == d ? null : (0, s7.Mi)(d),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, i.jsx)(s5.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eb.intl.formatToPlainString(ev.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: eb.intl.string(eb.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eb.intl.string(ev.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eH.s7)(),
                        (0, eZ.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(lB.B, {
            gap: 12,
            children: [
                (0, i.jsx)(uu, { rows: u }),
                null != f ? (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var uc = n(691885);
function ud(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, s2.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        g = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(l4.Ay, { guild: e, size: l4.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(s5.a, {
        transitionState: n,
        onClose: l,
        title: eb.intl.formatToPlainString(u ? ev.default.M4jq44 : ev.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: eb.intl.string(eb.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: eb.intl.string(u ? ev.default.MHSKBb : ev.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eH.s7)(),
                        (0, eZ.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(lB.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(uc.l, {
                          label: eb.intl.string(ev.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, i.jsx)(uu, { rows: f }) : null,
            ],
        }),
    });
}
function uf(e) {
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
        } = ((n = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(v), [v])),
        (l = (0, s1.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === b.action ? b.guild_id : l),
        (a = (0, c.bG)([rl.A], () => rl.A.getGuild(t)?.name, [t]) ?? eb.intl.string(ev.default["6bhivN"])),
        (s = (0, s2.Y3)(v).length > 0),
        (u =
            (0, c.bG)(
                [r4.A],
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
                    })(r4.A.getMessages(v), b, l),
                [v, b, l],
            ) &&
            null != n &&
            ("remove_from_server" === b.action ? !r : r)),
        (o = "change_server" !== b.action || null == b.guild_id || l === b.guild_id),
        (d = null != n && ("add_to_server" === b.action ? !r : r) && o && !u),
        (f = null != n && (0, tr.PV)(n)),
        (m = "remove_from_server" !== b.action),
        (h = d && f ? { kind: b.action, label: eb.intl.string(s3[b.action]), disabled: m && !s } : null),
        (g = null),
        d && !f
            ? (g = eb.intl.string(ev.default.Kt9exT))
            : h?.disabled === !0 && (g = eb.intl.string(ev.default.NXvmoQ)),
        { project: n, action: h, done: u ? eb.intl.formatToPlainString(s4[b.action], { server: a }) : null, note: g }),
        S = b.keep_label,
        I = j && null != k,
        N = I && null != S && null != y,
        E = A ?? (j ? C : null);
    return null != E || I
        ? (0, i.jsxs)(lB.B, {
              gap: 8,
              children: [
                  I
                      ? (0, i.jsxs)(lB.B, {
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
                                                  (0, eH.qf)((t) => (0, i.jsx)(uo, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, eH.qf)((e) => (0, i.jsx)(ud, { ...e, ...t }))));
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
var um = n(431527),
    uh = n(530557),
    ug = n(628284),
    up = n(290713),
    ux = n(383668),
    uv = n(782973),
    ub = n(971824),
    uj = n(162052),
    uy = n(114339);
function uw(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([r3.A], () => r3.A.getSettings(e), [e]),
                i = iu(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: eb.intl.string(ev.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eb.intl.formatToPlainString(ev.default["Z+FC3j"], {
                                              label: e,
                                              value: eb.intl.string(ev.default["w0Pnu+"]),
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
                                  body: eb.intl.string(ev.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = io(s.ask, r),
                o = (0, r2.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && it(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === uv.B;
            return {
                state: u,
                copy: {
                    title: eb.intl.string(ev.default["jZjP+I"]),
                    open: eb.intl.string(ev.default.d49riY),
                    saved: eb.intl.string(ev.default.AxBLLy),
                    superseded: eb.intl.string(ev.default["+uXDk+"]),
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
        f = o()(uy.Nr, uj.XR, { [ub.O]: l.awaiting }),
        m = o()(f, { [uy.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, i.jsx)(um.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: uh.KeyIcon })),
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
                        className: uy.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: uy.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(ug.CircleCheckIcon, {
                                    size: "xs",
                                    color: nh.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: uy.o1,
                        children: (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eb.intl.string(eb.t.bt75uw),
                            onClick: () => id(t, l.editForm),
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
                ? (0, i.jsx)(ux.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: uy.o1,
                      children: (0, i.jsx)(x.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => id(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(up.A, {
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
                              className: uy.o1,
                              children: (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: eb.intl.string(ev.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var uk = n(919790),
    uA = n(908492),
    uC = n(165648);
function uS(e) {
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
        x = a.useMemo(() => (0, nX.Jf)(n, l), [n, l]),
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
            children: (0, i.jsx)(n0.A, {
                glyph: (0, i.jsx)(iA.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eb.intl.string(ev.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nX.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = iR(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = iq(w);
    return (0, i.jsxs)("ol", {
        className: ls.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nQ.Ay, {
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
                let l = null != e.task.helperMark ? iP(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          iF,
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
            (0, i.jsx)(iQ, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: ls.YO,
                      children: (0, i.jsx)(li, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uI(e) {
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
            () => iC({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: L, lastStreamedMessage: $, showsClosingMessage: D, closingContent: O } = T,
        q = (0, c.bG)([r3.A], () => null != r3.A.getSettings(t), [t]),
        F = (C ? S : void 0) ?? T.attachmentsHost,
        G = D && !C,
        U = null == d ? null : (0, i.jsx)(uk.A, { projectId: t, attachments: d }),
        z = null == U ? null : (0, i.jsx)("div", { className: ls.MT, children: U }),
        B = k
            ? (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eb.intl.string(ev.default.Mv5OmK);
                          case "queued":
                              return eb.intl.string(ev.default["Po/2mi"]);
                          case "restarting":
                              return eb.intl.string(ev.default.Vj0woh);
                          default:
                              return eb.intl.string(ev.default.gY3L8p);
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
                                          className: uC.PT,
                                          children: (0, uA.U)(e.content, !0, {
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
                ? (0, i.jsx)(sO, { projectId: t, proposal: r, version: s, onApprove: w })
                : G
                  ? (0, i.jsxs)("div", {
                        className: o()(ls.ky, uj.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(uC.PT, ls.cW),
                                children: (0, uA.U)(O, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === F ? z : null,
                            B,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(uw, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != x && q ? (0, i.jsx)(uw, { projectId: t, kind: "settings", request: x, askId: v ?? "" }) : null,
            "standalone" !== F && ("closing" !== F || G) ? null : U,
            null != b ? (0, i.jsx)(sW, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(s0, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(i0, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(uf, { projectId: t, change: M, current: P, onReply: R }) : null,
            null != E ? (0, i.jsx)(sY, { projectId: t, proposal: E, current: _ }) : null,
            G ? null : B,
        ],
    });
}
var uN = n(286251),
    uE = n(146806),
    u_ = n(475358),
    uM = n(783977),
    uP = n(559647),
    uR = n(140177),
    uT = n(339200),
    uL = n(234320),
    u$ = n(191023),
    uD = n(285796),
    uO = n(922329),
    uq = n(153171);
function uF(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(uO.p, {
        name: eb.intl.string(ev.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nj.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(u$.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nj.OY,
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
            children: eb.intl.string(ev.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: uq.o1,
            onClick: () => {
                er(t)?.active === !1 ? eo(t) : ei(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eb.intl.string(ev.default.N852dj),
            children: (0, i.jsx)(uD.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uG(e) {
    let { send: t } = e;
    return (0, i.jsxs)(uO.p, {
        compact: !0,
        name: eb.intl.string(ev.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eb.intl.string(ev.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(n1.y, { type: n1.t.SPINNING_CIRCLE_SIMPLE, className: uq.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(lG.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eb.intl.string(ev.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uU = n(495642);
function uz(e) {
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
        (0, i.jsx)("span", { className: o()(uU.hN, { [uU.Oo]: n }), "aria-hidden": !0 })
    );
}
var uB = n(950189),
    uK = n(347111),
    uW = n(120234),
    uH = n(901173),
    uV = n(161431),
    uX = n(695184),
    uY = n(661191),
    uZ = n(502472);
function uQ(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uZ.yv)(l),
        s = (0, c.bG)([tm.default], () => tm.default.getId()),
        u = null != l && (0, e3.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && uX.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [rn.Ay, rl.A, j.default],
            () => {
                if (null == o) return [];
                let e = null != u ? rl.A.getGuild(u) : null,
                    t = (t) => (0, uH.mO)(t, o, null != e ? rn.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uY.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : rn.Ay.getMemberIds(e.id)
                                  .map((e) => j.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (rn.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              rr.$3({ permission: lN.xBc.MANAGE_GUILD, user: l, context: e })),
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
var uJ = n(957071),
    u0 = n(927659),
    u1 = n(351906),
    u2 = n(407653),
    u3 = n(322915);
function u4(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([u1.A], () => u1.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      u0.Ay.User,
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
                      u0.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(u2.A, { projectId: n, file: e.file, className: u3.Vk }),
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
    return (0, i.jsx)(u0.Ay, {
        id: t,
        className: u3.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eb.intl.string(ev.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(u5, { titleId: o, title: eb.intl.string(ev.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(u5, { titleId: d, title: eb.intl.string(ev.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function u5(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(p.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: u3.Gf, children: n }),
            l,
        ],
    });
}
var u7 = n(719442),
    u8 = n(355622),
    u6 = n(408018),
    u9 = n(186306),
    oe = n(323350),
    ot = n(35277),
    on = n(306749),
    ol = n(267102),
    or = n(259691);
let oi = (0, aP.createChannelRecord)({ id: "1", type: lN.rbe.DM });
function oa(e) {
    let t = uT.VW.end(e, []);
    return { anchor: t, focus: t };
}
function os(e) {
    return (0, oe.WO)(uT.VW.richValue(e), { mode: "raw" });
}
function ou(e, t) {
    ((e.children = (0, u6.x7)(t)), (e.selection = oa(e)), e.onChange());
}
function oo(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ib.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(or.A, { attachmentId: r }), n] });
}
var oc = n(366811);
function od(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function of(e) {
    let t = oc.A.getState().path;
    return od(window.location.pathname, e) && (null == t || od(t, e));
}
function om(e, t) {
    return null != t && (0, t7.vq)(e) && t.contains(e);
}
var oh = n(497437),
    og = n(465410);
let op = "body-md/normal",
    ox = null;
function ov(e) {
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
                frontFrom: 1e3 * (0, uE._R)(f),
                frontTo: 1e3 * (0, uE._R)(m),
                backFrom: 1e3 * (0, uE.T)(f),
                backTo: 1e3 * (0, uE.T)(m),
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
        N = (0, c.bG)([aD.Ay], () => aD.Ay.useReducedMotion),
        E = t === eb.intl.string(ev.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(oh.VT, { [oh.qk]: l }),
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
            children: (0, i.jsx)(u_.e, { shortcut: "tab", className: oh.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(uN.o, {
                text: t,
                variant: op,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(oh.xM, { [oh.s2]: l }),
                onStart: C,
                onComplete: () => s(t),
            }),
            M(oh.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: oh.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(p.E, { variant: op, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: oh.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(p.E, { variant: op, tag: "span", className: oh.xM, children: t }),
                          M(oh.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let ob = a.memo(function (e) {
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
                let t = a.useContext(ol.Ay),
                    [n] = a.useState(() => {
                        let n = (0, u7.ie)();
                        return (
                            (n.children = (0, u6.x7)(e)),
                            (n.selection = oa(n)),
                            (0, on.a)({
                                editor: n,
                                chatInputType: u8.oU.GENERIC_RICH_TEXTAREA,
                                channel: oi,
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
                                    for (let [t, l] of uT.VW.nodes(e, { at: [], match: uT.l5.isText }))
                                        for (let e of t.text.matchAll(ib.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u9.o.withMergedEntry(e, () =>
                                            uT.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    ot.b.textToVoid(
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
            })(iw.A.getDraft(r)),
            [_, M] = a.useState(() => os(E));
        (0, uW.N$)(_);
        let P = a.useRef(_),
            [R, L] = a.useState(null),
            $ = a.useCallback(() => {
                let e = os(E);
                (e !== P.current && ((P.current = e), (0, uK.I)(r, e), M(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uT.ZF.isCollapsed(t)) return null;
                            let [n] = uT.VW.node(e, t.anchor.path);
                            return uT.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(E),
                    ));
            }, [E, r]),
            D = a.useCallback((e) => ou(E, e), [E]),
            O = "" !== _.trim();
        a.useEffect(() => A?.(O), [O, A]);
        let q = a.useRef(r);
        a.useLayoutEffect(() => {
            q.current !== r && ((q.current = r), ou(E, iw.A.getDraft(r)));
        }, [E, r]);
        let F = (0, c.bG)([aD.Ay], () => aD.Ay.isSubmitButtonEnabled),
            [G, U] = a.useState(!1),
            [B, K] = a.useState(!1);
        (a.useEffect(() => {
            d ? K(!1) : (G && K(!0), U(!1));
        }, [d, G]),
            a.useEffect(() => {
                if (!B) return;
                let e = setTimeout(() => K(!1), oy);
                return () => clearTimeout(e);
            }, [B]));
        let {
                drafts: W,
                addFiles: H,
                pasteFiles: V,
                removeDraft: X,
                settled: Y,
                takeRefs: Z,
            } = (0, nt.FM)({ projectId: r, surface: "chat", onUploadFile: p }),
            J = en.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && Q(t);
            }),
            ee = en.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            et = a.useRef(ee);
        a.useEffect(() => {
            let e = et.current;
            ((et.current = ee), N && null != e && null != ee && ee !== e && uT.VW.focus(E));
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
                      (uT.VW.focus(E), (E.selection = oa(E)), E.onChange(), ef());
                  })))
                : ef();
        }),
            (n = a.useSyncExternalStore(ew, () => ej)),
            (l = a.useRef(t)),
            a.useLayoutEffect(() => {
                l.current = t;
            }),
            a.useEffect(() => {
                I && null != n && n === ej && n.projectId === r && ((ej = null), l.current(n.text));
            }, [n, r, I]),
            a.useEffect(() => () => cancelAnimationFrame(el.current), []));
        let eh = "" !== _.trim() || W.length > 0 || k || J,
            eg = N && eh && Y,
            [ep, ex] = a.useState(null);
        a.useEffect(() => {
            if (null == ep) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ex(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ep]);
        let ey = (0, uV.rU)(r),
            [ek, eC] = a.useState(null),
            [eS, eI] = a.useState(0),
            eN = a.useMemo(() => (null != R && N ? (0, uH.OG)(R, R.length) : null), [R, N]),
            eE = eN?.start ?? null;
        a.useEffect(() => {
            null == eE ? eC(null) : (0, uV.IP)(r);
        }, [eE, r]);
        let e_ = eE === ek ? null : eN,
            eM = uQ(r, e_?.text ?? null),
            eP = uQ(r, _.includes("@") ? "" : null, !1),
            eR = a.useMemo(() => (null == e_ ? [] : (0, uH.l$)(eM, ey, e_.text)), [e_, eM, ey]),
            eT = e_?.text;
        a.useEffect(() => eI(0), [eT]);
        let eL = eR.length > 0,
            e$ = Math.min(eS, Math.max(0, eR.length - 1)),
            eD = a.useId(),
            eq = a.useCallback(
                (e) => {
                    let t = eR[e];
                    null != e_ &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (ot.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                ot.b.insertText(e, `${n} `));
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
                                          { nonce: i, messageKey: a } = (0, eO.Wx)(e, t, r),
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
                                                              l = nD(e),
                                                              r = nD(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              n$(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, t6.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, t6.n6)(e, t.id),
                                              send: (n) => (0, eO.dv)(e, t, [...r, n], { nonce: i }),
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
                m((0, uH.wl)(_, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == ox && (ox = document.createElement("canvas").getContext("2d"));
                    let a = ox;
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
                })(ok(eH.current), e2.current, (0, uH.Lj)(_));
                ("" !== n && ex(n), D(""), eC(null));
            }, [eg, J, r, _, eP, m, Z, D]),
            eG = a.useCallback(
                (e) => {
                    (e.preventDefault(), eF());
                },
                [eF],
            ),
            eU = a.useCallback(() => {
                null != h && !G && (U(!0), h(), N && uT.VW.focus(E));
            }, [h, G, N, E]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = om(document.activeElement, l?.current);
                    function r(t) {
                        e = om(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" === t.key &&
                            !t.isComposing &&
                            of(n) &&
                            er(n)?.active !== !0 &&
                            !T(n).active &&
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, t7.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!om(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
                    if ("Escape" === e.key && d && null != h && of(r)) {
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
        (0, uL.Vo)({
            event: lN.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eW(t);
            },
        });
        let eH = a.useRef(null),
            eV = a.useCallback(() => {
                let e = P.current;
                b?.((0, uH.Lj)(e), () => {
                    P.current === e && D("");
                });
            }, [b, D]),
            [eX, eY] = a.useState(0),
            [eZ, eQ] = a.useState(!1);
        a.useEffect(() => {
            if (0 === _.length) return void eQ(!1);
            let e = ok(eH.current);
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
            let t = setTimeout(() => eQ(!1), oj);
            return () => clearTimeout(t);
        }, [_]);
        let eJ = a.useMemo(() => ({ "--custom-glow-x": `${eX}px` }), [eX]),
            e0 = eZ ? ` ${oh.EB}` : "",
            e1 = f
                ? eb.intl.string(ev.default.qqlUiW)
                : u
                  ? eb.intl.string(ev.default.Z0hyNL)
                  : N
                    ? k
                        ? eb.intl.string(ev.default.knUjL3)
                        : J
                          ? eb.intl.string(ev.default["6rXxwa"])
                          : w
                            ? eb.intl.string(ev.default.VxH5vv)
                            : y
                              ? eb.intl.string(ev.default.IevBEw)
                              : eb.intl.string(d ? ev.default["0BJa/0"] : ev.default.TEeU7z)
                    : eb.intl.string(ev.default.zZ9NgM),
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
            className: oh.DA,
            children: [
                eL
                    ? (0, i.jsx)(u4, {
                          id: eD,
                          projectId: r,
                          suggestions: eR,
                          selectedIndex: e$,
                          onHover: eI,
                          onSelect: eq,
                      })
                    : null,
                W.length > 0 || J
                    ? (0, i.jsxs)("div", {
                          className: oh.lN,
                          children: [
                              W.map((e) => (0, i.jsx)(nt.Nl, { draft: e, onRemove: X }, e.localId)),
                              J ? (0, i.jsx)(uF, { projectId: r }) : null,
                          ],
                      })
                    : null,
                ea > 0
                    ? (0, i.jsx)("span", {
                          className: oh.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uz, { onDone: em }, ea),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${oh.wg} ${oh.LP}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${oh.wg} ${oh.L3}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: oh.VA,
                    ref: eH,
                    children: [
                        (0, i.jsx)(uJ.A, {
                            navId: "conjure-composer-attach",
                            disabled: !N,
                            buttonClassName: `${oh.Y0} ${oh.nu}`,
                            iconClassName: oh.Qu,
                            onAddFiles: H,
                            onImport: v,
                            onSendToOtherProjects: null != b ? eV : void 0,
                        }),
                        e9
                            ? (0, i.jsx)("div", {
                                  ref: e4,
                                  className: oh.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      ov,
                                      { text: e6, offering: e8 && null == ep, typed: null != ep },
                                      I ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(n3.A, { id: e7, children: eb.intl.string(ev.default.ldNl9x) }),
                        (0, i.jsx)(ib.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(uR.A, {
                                editor: E,
                                containerClassName: o()(oh.sq, og.dv),
                                className: oh.jp,
                                readOnly: !N,
                                canFocus: N,
                                onChange: $,
                                onBlur: () => L(null),
                                onKeyDown: eK,
                                onPaste: eW,
                                renderExtraElement: oo,
                                "aria-labelledby": e7,
                                "aria-describedby": e9 ? e5 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eL,
                                "aria-controls": eL ? eD : void 0,
                                "aria-activedescendant": eL ? ((0, u0.aI)(e$) ?? void 0) : void 0,
                            }),
                        }),
                        e9 ? (0, i.jsx)(n3.A, { id: e5, children: e1 }) : null,
                        (0, i.jsx)("div", {
                            className: oh.Sz,
                            onMouseDown: ez ? ow : void 0,
                            children: ez
                                ? (0, i.jsx)(eA.m, {
                                      text: eb.intl.string(ev.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${oh.Y0} ${oh.$E} ${oh.PG}`,
                                          disabled: G || !d,
                                          onClick: eU,
                                          "aria-label": eb.intl.string(ev.default.wiguT0),
                                          children: (0, i.jsx)(iA.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != C && null != S
                                  ? (0, i.jsx)(uB.A, {
                                        settings: C.tierSettings,
                                        tiers: C.tiers,
                                        choices: C.choices,
                                        disabled: !N,
                                        onChange: S,
                                        className: `${oh.Y0} ${oh.$E}`,
                                        icon: (0, i.jsx)(uM.FiltersHorizontalIcon, {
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
                                  className: oh.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: oh.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: oh.rt,
                                          disabled: !eg,
                                          "aria-label": eb.intl.string(ev.default.rxW2cl),
                                          children: (0, i.jsx)(uP.SendMessageIcon, {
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
    oj = 1500,
    oy = 1e3;
function ow(e) {
    e.preventDefault();
}
function ok(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oA = n(772461),
    oC = n(825484);
function oS(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(lB.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eb.intl.string(ev.default.W4DsVo),
        children: [
            (0, i.jsx)(p.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eb.intl.string(ev.default.W4DsVo),
            }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eb.intl.format(ev.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eb.intl.format(ev.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(oC.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(x.$, {
                        variant: "primary",
                        onClick: () => (0, oA.kA)(t, l, "once"),
                        text: eb.intl.string(ev.default.B05C3K),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, oA.kA)(t, l, "always"),
                        text: eb.intl.string(ev.default["rGv+om"]),
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "secondary",
                        onClick: () => (0, oA.kA)(t, l, "deny"),
                        text: eb.intl.string(ev.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
function oI(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nY.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var oN = n(986109);
let oE = a.createContext(null);
function o_(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(oE),
        [f, m] = a.useState(() => aD.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: o()(oN.xk, { [oN.g5]: f, [oN.Qo]: s, [oN.q3]: u }),
        children: n,
    });
}
function oM(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oP(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oM(e) || r);
}
var oR = n(165963);
let oT = {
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
            if (!t || n || r || i || a || oP(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oL = new Map(),
    o$ = "live_behind";
var oD = n(880084),
    oO = n(722268);
function oq(e, t, n) {
    let l = a.useMemo(() => r5(t), [t]),
        { saved: r, superseded: i } = iu(e, l, n),
        s = (0, c.bG)(
            [r3.A],
            () => {
                let t = r3.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : io({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oF = n(985751);
function oG(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oU(e) {
    return (
        (e.intake?.questions.length ?? 0) > 0 ||
        null != e.clarification ||
        null != e.appBuildRequest ||
        null != e.restoreProposal ||
        null != e.serverChange ||
        null != e.publishScheduleProposal
    );
}
function oz(e) {
    return oU(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oB = [6e4, 9e4, 12e4];
var oK = n(292771);
function oW(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([aD.Ay], () => aD.Ay.useReducedMotion),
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
            className: oK.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(oK.qd, e.leaving ? oK.dv : oK.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oH = n(247171);
function oV(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oH.row, r),
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oH.gutter, oH[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oH.content, children: a }),
        ],
    });
}
var oX = n(830205);
function oY(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oV, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oX.aK,
        children: (0, i.jsxs)("div", {
            className: oX.n8,
            children: [
                (0, i.jsx)(p.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oX.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: oX.X8,
                          children: (0, i.jsx)(eA.m, {
                              text: eb.intl.string(eb.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tw.K, {
                                  "aria-label": eb.intl.string(eb.t.WAI6xu),
                                  icon: nW.XSmallIcon,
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
function oZ(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = a.useRef(!1),
        u = a.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, ti.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, ti.Zu)(await (0, tU.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, ti.PR)(n)),
                            r = (0, ti.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eO.dv)(
                                e,
                                eb.intl.formatToPlainString(ev.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, d.P0)({ text: eb.intl.string(ev.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eO.dv)(
                    t,
                    eb.intl.formatToPlainString(ev.default.tPn7DK, { permissions: (0, ti.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, i.jsx)(oY, {
        icon: sd.ShieldIcon,
        children:
            "turned_off" === r
                ? eb.intl.format(ev.default["R/h9HT"], { permissions: f, count: m, onRemove: g })
                : "remove" === r
                  ? eb.intl.format(ev.default.SKdPYf, { permissions: f, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? eb.intl.format(ev.default.cfst54, { permissions: f, onAllow: h, onRemove: g })
                    : eb.intl.format(ev.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var oQ = n(443865),
    oJ = n(716502);
function o0(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oV, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oJ.Nr,
        children: (0, i.jsxs)("section", {
            className: oJ.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: oJ.X8,
                          children: (0, i.jsx)(eA.m, {
                              text: eb.intl.string(eb.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tw.K, {
                                  "aria-label": eb.intl.string(eb.t.WAI6xu),
                                  icon: nW.XSmallIcon,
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
function o1(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oJ.DD,
        children: t,
    });
}
function o2(e) {
    let { children: t } = e;
    return (0, i.jsx)(p.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oJ.rf,
        children: t,
    });
}
function o3(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: oJ.o1, children: t });
}
let o4 = {
    ...oT,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(o0, {
            icon: oQ.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(o1, { children: eb.intl.string(ev.default.OJlbhX) }),
                (0, i.jsx)(o2, { children: eb.intl.string(ev.default["3vJBni"]) }),
                (0, i.jsx)(o3, {
                    children: (0, i.jsx)(x.$, {
                        variant: "primary",
                        size: "sm",
                        text: eb.intl.string(ev.default["U/bLzU"]),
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
var o5 = n(95635);
function o7(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, sB.A)(t, n);
    return (0, i.jsx)(oY, {
        icon: o5.UploadIcon,
        onDismiss: l,
        children: eb.intl.format(ev.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let o8 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oP(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(oZ, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oM(n),
                copy: (function (e) {
                    if (!oP(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oM(e);
                    return null != t && null != n && l9.aI(l9.iu(t), l9.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || l9.aI(l9.iu(l), l9.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: o$,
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
                (null != n.publishCta && sU(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(o$)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(o7, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    o4,
];
var o6 = n(817921);
function o9(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s = (function (e, t, n, l, r) {
                    let i,
                        s = (0, ta.Ay)(e),
                        u = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oO.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, oF.r)(d, r), (0, oF.r)(m, r)),
                        g = null != (0, rH.pL)(e),
                        p = (0, oO.$p)(e),
                        x = (0, c.bG)(
                            [tV.A],
                            () => tV.A.isProjectPublishing(e) || tV.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tV.A],
                            () => {
                                let t = tV.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tJ.l)(t);
                            },
                            [e],
                        ),
                        [b, y] = (0, c.yK)(
                            [tr.Ay, oD.Ay],
                            () => {
                                if (tr.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, ti.Zu)(tr.Ay.getIntegrationStatus(e)),
                                    n = oD.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, ti.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = a.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || oG(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nY.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!oG(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nY.BL)(n)) return n;
                                    if (!(0, nY.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != oI(t),
                        C = null == k || oz(k) ? null : k,
                        S = null == k || oU(k) || A ? null : k,
                        I = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = oq(e, I, o?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([r3.A], () => E > 0 && null == r3.A.getSettings(e), [E, e]),
                        M = (0, oA.WT)(e);
                    return {
                        projectId: e,
                        turn: C,
                        settledTurn: S,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: y,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nY.Ji)(t)) || !!(0, nY.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !oz(k)) &&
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
                            let l = oL.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, oR.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oB);
            ((0, oR.$p)(),
                (i = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    i && (0, oR.qv)(oT, t);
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
                                oL.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, oR.qv)(e.tip, t) : void 0 },
                }))
            );
        })(o8, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(o_, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: o6.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(oW, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var ce = n(52133),
    ct = n(345942),
    cn = n(727419),
    cl = n(576705);
function cr(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            eb.intl.format(n ? ev.default.esEGL5 : ev.default["XrN+Bg"], {
                onOpen: () => cn.A.open(t, lN.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var ci = n(976860);
function ca(e) {
    return (0, c.bG)([tr.Ay, aE.A], () => {
        let t = tr.Ay.getProject(e);
        return null == t ? "" : (aE.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var cs = n(951465),
    cu = n(591836);
function co(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = ca(s),
        d =
            null ==
            (a = (0, c.bG)([tr.Ay, rl.A], () => {
                let e = tr.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (rl.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([tr.Ay, tV.A, rl.A, cl.A], () => {
            let e = tr.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(e3.q7.AUTOMOD) === !0 ||
                    tV.A.getPublishStatus(s)?.surface === "automod",
                n = rl.A.getGuild(e.guild_id),
                l = null != n && cl.A.can(lN.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(p.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eb.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ev.default.ESu5eZ
                        : ev.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ev.default.ZnQW4S
                          : ev.default.ev23Cw
                      : t.update
                        ? r
                            ? ev.default["LuS8a/"]
                            : ev.default.gQzuLC
                        : l
                          ? ev.default.KORRGl
                          : r
                            ? ev.default["/npn7F"]
                            : ev.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, ct.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(cr, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(cc, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cc(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(ta.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tV.A, tr.Ay],
                    () => {
                        let r = tV.A.getPublishStatus(e),
                            i = tr.Ay.getProject(e);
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
                                (0, tr.jf)(i),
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
                      ? eb.intl.format(ev.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    eC.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: cu.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, ci.pX)(lN.BVt.CHANNEL(t, n, l));
                                            })(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eb.intl.format(ev.default["6/zJpD"], {
                            onSend: () => {
                                let e = (function (e, t) {
                                    let { publishedRevision: n, fallbackGuildId: l } = t,
                                        r = tr.Ay.getProject(e),
                                        i = null == r ? null : (0, ta.KL)(r, l);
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
                                null != e && (0, cs.A)(e);
                            },
                        }),
              ],
          });
}
var cd = n(73153),
    cf = n(505527),
    cm = n(367790),
    ch = n(354777),
    cg = n(491182),
    cp = n(74096),
    cx = n(549587),
    cv = n(448368),
    cb = n(21299),
    cj = n(538355),
    cy = n(715628),
    cw = n(752636),
    ck = n(9842),
    cA = n(589022),
    cC = n(967198),
    cS = n(531685);
let cI = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cN(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cE(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function c_(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cE(e, t),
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
    if (cN(r) && cN(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && cN(cE(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cM(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([aD.Ay], () => aD.Ay.useReducedMotion),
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
                      for (; i > 0 && c_(t, i);) i--;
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
                                    for (; l > t + 1 && n - l < 12 && cI.has(e.charAt(l - 1));) l--;
                                    return cI.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && c_(t, u);) u++;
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
var cP = n(624479),
    cR = n(890377),
    cT = n(92446),
    cL = n(957565),
    c$ = n(180227);
function cD(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(c$.QE, { [c$.Rn]: t }),
              children: (0, i.jsx)(a6.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          a6.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cO(e) {
    return cL.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: eb.intl.string(eb.t.JrGD7E), icon: cP.CopyIcon, onClick: () => (0, cL.C)(e) }]
        : [];
}
function cq(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eb.intl.string(ev.default.CXtLD2),
                          tooltip: eb.intl.string(ev.default.DOb1HM),
                          icon: cR.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eb.intl.string(ev.default.urZwpN),
                          icon: nW.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(cD, { groupStart: n, actions: [...r, ...cO(t)] });
}
function cF(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: eb.intl.string(ev.default.H8Jfhu), icon: nc.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cT.BugIcon, onClick: r }];
    return (0, i.jsx)(cD, { groupStart: n, actions: [...a, ...cO(t), ...s] });
}
var cG = n(767059);
let cU = (0, aP.createChannelRecord)({ id: "conjure-builder", type: lN.rbe.DM }),
    cz = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cB(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(c$.Yq, { [c$.x1]: t }), children: e });
}
function cK(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cW = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cH(e, t, n) {
    let { content: l } = (0, cj.A)(e, cW),
        r = a.useMemo(() => ((0, ib.aW)(e.content) ? (0, ch.z2)(uA.U, e, cW).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cU, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cp.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cy.A)(s, r);
}
function cV(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cb.m)(e, cU, t.usernameProfile, l),
        u = (0, cb.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cC.A], () => cC.A.getGuildId()),
        d = (0, c.bG)([j.default], () => j.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = j.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(cA.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let cX = { formatInline: !0, allowGameMentions: !0 };
function cY(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cj.A)(n, cX),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, ib.aW)(n.content) ? (0, ch.z2)(uA.U, n, cX).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: c$.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: c$.Rj,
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
        f = (0, a7.X4)(n),
        m = (0, a7.X4)(t),
        g = cV(n);
    return (0, i.jsx)(cv.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cU,
        referencedMessage: { state: ck.a.LOADED, message: n },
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
function cZ(e) {
    let { message: t, author: n } = e,
        l = cV(t);
    return (0, i.jsx)(cx.Ay, {
        message: t,
        channel: cU,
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
function cQ(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, e_.vm)(l),
        c = a.useMemo(() => (0, a7.FT)(o, null), [o]),
        d = a.useMemo(() => _(t), [t]),
        f = d?.body ?? t,
        m = (0, uH.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, aM.Ay)({ channelId: cU.id, content: f, author: o });
            return (0, a_.rh)({ ...e, timestamp: cK(n, e.timestamp), state: lN.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              cJ,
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
function cJ(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = cH(t, l);
    return (0, i.jsx)(cg.A, {
        className: c$.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cZ, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: c$.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: c$.GV,
                              children: [
                                  (0, i.jsx)(h.ExperimentalDirectSelectIcon, {
                                      className: c$.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: c$.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cB(a, "" !== l),
        childrenButtons: (0, i.jsx)(cq, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function c0(e) {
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
        { text: f, revealing: m } = cM(t, { streaming: (0, c.bG)([cS.A], () => o && cS.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, a7.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, e_.vm)(p),
        v = a.useMemo(() => (null == r ? null : _(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, aM.Ay)({ channelId: cU.id, content: v?.body ?? r.content, author: x });
            return (0, a_.rh)({ ...e, id: r.id, timestamp: cK(r.createdAt, e.timestamp), state: lN.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cU.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, aM.Ay)({ channelId: cU.id, content: "", author: cz })),
        w = a.useMemo(
            () =>
                (0, a_.rh)({
                    ...y,
                    timestamp: cK(n, y.timestamp),
                    state: lN.cmJ.SENT,
                    ...(null != j ? { type: lN.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, cw.A)({ message: w, channel: cU, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        C = cH(k, f, c$.OS);
    return (0, i.jsxs)("div", {
        className: c$.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(cg.A, {
                className: c$.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cY, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: cB(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: c$.st, src: cG, alt: "" }) : null,
        ],
    });
}
var c1 = n(981879);
function c2(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, a_.rh)(
                    { ...(0, aM.Ay)({ channelId: cU.id, content: "" }), id: `conjure:${t}`, state: lN.cmJ.SENT },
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
                (cd.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cU.id,
                    messageId: l.id,
                    users: [cz],
                    emoji: e,
                    reactionType: cf.v6.NORMAL,
                }),
                    cd.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cU.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cf.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cd.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cd.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: c1.H,
            children: (0, i.jsx)(cm.A, {
                message: l,
                channel: cU,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
var c3 = n(442433);
n(775443);
var c4 = n(990779),
    c5 = n(155899);
function c7(e) {
    let { onSelect: t, onClose: n = c3.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eb.intl.string(eb.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(tj.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(tj.Dr, {
                          id: "restore-version",
                          label: eb.intl.string(ev.default.H8Jfhu),
                          icon: nc.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(tj.Dr, { id: "view-trace", label: "View Trace", icon: cT.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function c8(e) {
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
        b = null != v && null != g ? () => c6(v, g) : void 0,
        j =
            ((t =
                (0, eU.BQ)() && "assistant" === x.role && (0, nY.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [c4.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : c4.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eF = { projectId: e, traceId: t }), [...eq])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(o_, {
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
                          void (0, c3.jA)(t, (e) => (0, i.jsx)(c7, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(c0, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(cF, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uI, {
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
                              c6(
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
function c6(e, t) {
    (0, c5.F)({ onConfirm: () => t(e) });
}
var c9 = n(288539),
    de = n(677683),
    dt = n(677690),
    dn = n(159711);
function dl(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([de.A], () => de.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lA.A, j.default, lC.A],
                () => {
                    let e = t?.status === "pinned" ? lA.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lk.m1)(e, j.default, lC.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = eb.intl.string(ev.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(n7, {
              title: s,
              children: (0, i.jsx)(p.E, {
                  className: dn.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eb.intl.formatToPlainString(ev.default.gKe6Lw, { channelName: a ?? "" })
                          : eb.intl.string(ev.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(n7, { title: s, children: (0, i.jsx)(dr, { projectId: l }) });
}
function dr(e) {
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
            let n = (0, c.bG)([tr.Ay], () => tr.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [rt.A, cl.A],
                        () =>
                            null == t
                                ? []
                                : rt.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lN.rbe.GUILD_VOICE && cl.A.can(lN.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, dt.pk)(f.id, m);
                    (u(!1), t ? (0, dt.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, dt.tg)(e, { status: "skipped" }), [e]);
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
        m = (0, l5.A)(n, "voice"),
        h = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (m ?? []).filter((t) => e.has(t.value));
        }, [l, m]);
    return (0, i.jsx)("div", {
        className: dn.r,
        children: (0, i.jsxs)(lB.B, {
            gap: 12,
            children: [
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eb.intl.string(ev.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, i.jsx)(lv.Z, {
                          selectionMode: "single",
                          label: eb.intl.string(ev.default.peOi1H),
                          placeholder: eb.intl.string(ev.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? eb.intl.string(ev.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eb.intl.string(ev.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: dn.o,
                    children: [
                        (0, i.jsx)(x.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eb.intl.string(ev.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        h.length > 0
                            ? (0, i.jsx)(x.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eb.intl.string(ev.default.FYI3qr),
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
function di(e, t, n) {
    return (0, i.jsx)(c9.A, { userId: e, content: `@${t}` }, n);
}
function da(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, e_.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([j.default], () => (null == l ? null : j.default.getUser(l)), [l]),
                i = (0, eE.tx)(r),
                s = ca(e),
                u =
                    (0, c.bG)([rl.A], () => (null == t.guild_id ? null : rl.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eb.intl.string(ev.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([rl.A], () => (null == o ? null : rl.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? eb.intl.string(ev.default.R1tPlP);
                        return null == f
                            ? eb.intl.format(ev.default.NVM0sD, { app: s, server: u, newServer: e })
                            : eb.intl.format(ev.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? eb.intl.format(ev.default.Lwsrhg, { app: s, server: u })
                        : eb.intl.format(ev.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? eb.intl.format(ev.default.mT7EQG, { app: s, server: u })
                        : eb.intl.format(ev.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? eb.intl.format(ev.default["4LVIeo"], { app: s, server: u })
                        : eb.intl.format(ev.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? eb.intl.format(ev.default["4VQfid"], { channel: e, server: u })
                        : eb.intl.format(ev.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return eb.intl.format(ev.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eb.intl.string(ev.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, di),
        s = oq(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(dl, { projectId: t });
    let u = (0, i.jsx)(p.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(lB.B, {
              gap: 8,
              children: [u, (0, i.jsx)(uw, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let ds = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    ld.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ib.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cQ, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(uk.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uG, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(c2, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, ij.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(c0, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(uk.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uS, {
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
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(c0, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(co, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(c0, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(da, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "interrupted":
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uS, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(o_, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uS, {
                            projectId: l,
                            steps: du,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(c8, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, ce.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, ce.A)(e.row, t.row, ["message"]) &&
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
                (0, ce.A)(e.replyTo, t.replyTo) &&
                (0, ce.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    du = [],
    dc = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    dd = new WeakMap();
function df(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function dm(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let dh = ["wheel", "touchstart", "pointerdown", "keydown"];
function dg(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let dp = a.memo(function (e) {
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
        R = (0, c.bG)([tV.A], () => tV.A.getPublishStatus(t)),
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
                                        let t = (0, nX.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = dd.get(r);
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
                                (0, nY.ST)(e) ||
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
                        let i = !(0, nY.BL)(e),
                            a = iC({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nX.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nX.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && dc.test(n.prose.content)) f = !0;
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
                                        turnActive: nZ(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = dc.test(e.content ?? "");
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
                    (dd.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return sG(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, R)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sz.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sz.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        $ = a.useMemo(() => L.map((e) => e.key), [L]),
        [D, O] = a.useState(null),
        q = (function (e, t, n) {
            if (null == t) return df(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dm(e, t.endKey, t.end - 1) + 1,
                i = dm(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), df(e, i, r));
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
                t = H.current ? dg(C.current) : null;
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
        for (let n of dh) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dh) e.removeEventListener(n, t);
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
                    return ((n = Math.min(e.length, t.end + 30)), df(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), df(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? df(e, a, t.end) : null;
            })(G.current, F.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: x.current,
            });
            "older" === n ? (0, eO.P6)(t) : null != n && O(n);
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
                    (0, eO.P6)(t) && (Z.current = e);
                    return;
                }
                (b(),
                    (B.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            P(e));
                    }),
                    O(((n = G.current), df(n, (l = Math.max(0, i - 30)), l + 60))));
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
                if (r && x.current && null != dg(l)) (b(), O(F.current), (H.current = !0), V());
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
    let et = a.useMemo(() => oI(n), [n]),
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
                : (0, nY.BL)(ei)
                  ? ei.awaitingUser
                  : null) ?? void 0,
        es = (0, c.bG)([r3.A], () => r3.A.getSettings(t)?.secrets, [t]),
        eu = (0, oA.WT)(t),
        eo = a.useMemo(() => (0, r2.Mv)(n, es), [n, es]);
    if (!(0, nY.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(oN.x7, oN.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: oN.Ub, children: (0, i.jsx)(n1.y, {}) }),
            });
        let e = "unavailable" === l ? ev.default.Td4Sf4 : ev.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: oN.x7,
            children: (0, i.jsx)(o_, { role: "assistant", children: (0, i.jsx)(c0, { content: eb.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(oE.Provider, {
        value: K,
        children: (0, i.jsxs)("ol", {
            ref: N,
            className: oN.x7,
            children: [
                L.slice(q.start, q.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            ds,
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
                        ds,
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
                              o_,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(c0, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(oS, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != ea && ee
                    ? (0, i.jsx)(o_, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(c0, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eb.intl.string(ev.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                ee ? (0, i.jsx)(o9, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dx = n(731084),
    dv = n(336288),
    db = n(187447);
function dj(e) {
    let { activity: t, id: n } = e,
        l = (0, nV.j)(),
        { text: r, revealing: s } = cM(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: db.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nB.Ch, {
                ref: u,
                onScroll: f,
                className: db.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(uC.PT, db.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: aF.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dy = n(53659);
function dw(e) {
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
        j = (0, dx.xu)({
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
        y = eb.intl.string(j),
        w = j === dx.kx["0"],
        [k, A] = a.useState(m ?? y),
        C = (0, nV.j)();
    (l || (0, dx.E4)(y, k) || (!C && !w)) && k !== y && A(y);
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
        ((E.current = w), !w && (0, dx.E8)(N.current) && A(S.current));
    }, [w]),
        a.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, dx.E8)(N.current) ? _.current + 1 : 0), A((0, dx.Ov)(_.current)))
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
    return (0, i.jsx)(ty.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: R,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(dj, { id: x, activity: t }),
        children: () =>
            (0, i.jsxs)(eC.D, {
                innerRef: g,
                className: o()(dy.hF, M && dy.Xd),
                "aria-label": eb.intl.string(
                    r
                        ? ev.default.qqlUiW
                        : j === ev.default.j8tmjK
                          ? ev.default.j8tmjK
                          : w
                            ? dx.kx["0"]
                            : ev.default["Uuj/gh"],
                ),
                "aria-expanded": R,
                "aria-describedby": R ? x : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": eb.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dy.bl,
                        children: (0, i.jsx)(dv.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dy.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: C
                            ? (0, i.jsx)(uN.o, {
                                  ref: I,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dy.yE,
                              })
                            : (0, i.jsx)(p.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dy.yE,
                                  children: k,
                              }),
                    }),
                ],
            }),
    });
}
let dk = { second: 1e3, minute: 6e4 };
function dA(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dk[t];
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
var dC = n(719374);
function dS(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dA(t);
    return (0, i.jsx)(p.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dC.$,
        "data-conjure-turn-timer": !0,
        children: (0, iT.C7)(l),
    });
}
function dI(e) {
    let { startedAt: t } = e,
        n = dA(t, "minute");
    return (0, i.jsx)(n3.A, { role: "timer", children: (0, iT.Us)(n) });
}
var dN = n(885574),
    dE = n(242779),
    d_ = n(436804);
function dM(e) {
    return e.toLocaleString();
}
function dP(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: d_.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: d_.mf,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dM((0, dE.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(p.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dM(n.input_tokens),
                    " in \xb7 ",
                    dM(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dM(n.cache_creation_input_tokens)} cache write \xb7 ${dM(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dR(e) {
    let { project: t } = e,
        n = (0, dE.wU)(t.compaction),
        l = (0, dE.wU)(t.classifier),
        r = (0, dE.wU)(t.image),
        a = (0, dE.wV)(t.orchestrator, t.codegen),
        s = (0, dE.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: d_.si,
        role: "dialog",
        "aria-label": eb.intl.string(ev.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: d_.Q$,
                children: (0, i.jsxs)("div", {
                    className: d_.mf,
                    children: [
                        (0, i.jsxs)(p.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dM((0, dE.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(p.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dP, { label: eb.intl.string(ev.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dP, { label: eb.intl.string(ev.default.ANCEo3), usage: n }),
            (0, i.jsx)(dP, { label: eb.intl.string(ev.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dP, { label: eb.intl.string(ev.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: d_.mf,
                children: [
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eb.intl.string(ev.default["8OUg09"]),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dE.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dE.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dT(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dR, { project: t }),
        children: (e) =>
            (0, i.jsx)(eC.D, {
                innerRef: n,
                className: d_.Y$,
                "aria-label": eb.intl.string(ev.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dN.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dL = n(990250);
function d$(e) {
    let { queued: t } = e,
        n = eb.intl.string(ev.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dL.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dL.wx,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(nB.Ch, {
                className: dL.XG,
                children: (0, i.jsx)("ul", {
                    className: dL.p_,
                    children: t.map((e) => (0, i.jsx)(dD, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function dD(e) {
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
              className: dL.AS,
              children: (0, i.jsx)(p.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: eb.intl.string(ev.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dL.AS,
              children: [
                  (0, i.jsx)(p.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dL.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(lG.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: eb.intl.string(l ? ev.default.nEMoeN : ev.default["W+la29"]),
                            "aria-expanded": l,
                            onClick: () => r((e) => !e),
                        })
                      : null,
              ],
          });
}
function dO(e) {
    let { queued: t, className: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(d$, { queued: t }),
        children: (e) =>
            (0, i.jsx)(eC.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, i.jsx)(p.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: eb.intl.formatToPlainString(ev.default.REnNUn, { count: t.length }),
                }),
            }),
    });
}
var dq = n(997421);
function dF(e) {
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
        v = (0, ez.Zv)(t),
        b = (0, c.bG)([tV.A], () => tV.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, dx.E8)(e) || e === eb.intl.string(ev.default.mKK6wB) || e === eb.intl.string(ev.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, dx.uc)(h),
        A = null != s,
        C = s ?? (n ? l : void 0),
        S = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: dq.jf,
        children: [
            (0, i.jsxs)("div", {
                className: dq.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || u || v || b
                        ? (0, i.jsx)(dw, {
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
                    null != C ? (0, i.jsx)(dS, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(dI, { startedAt: C }) : null,
            0 === x.length ? null : (0, i.jsx)(dO, { queued: x, className: o()(dq.BP, dq.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: dq.BP,
                      children: [
                          (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": k.aria,
                              children: k.text,
                          }),
                          (0, i.jsx)(dT, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(p.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eb.intl.formatToPlainString(ev.default["tCo+ZM"], { status: (0, dx.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: dq.XF,
                      children: (0, dx.Db)(g),
                  }),
        ],
    });
}
var dG = n(698638),
    dU = n(608711);
let dz = [eb.intl.string(ev.default["9w+Chc"]), eb.intl.string(ev.default.WAvmdq), eb.intl.string(ev.default.SKsrzl)];
function dB(e) {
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
        m = (0, c.bG)([r4.A], () => r4.A.getMessages(l), [l]),
        h = (0, c.bG)([eO.Ay], () => eO.Ay.getConnState(l), [l]),
        g = (0, c.bG)([r4.A], () => r4.A.getProjectUsage(l), [l]),
        v = (0, c.bG)([r4.A], () => r4.A.getThinkingActivity(l), [l]),
        b = (0, c.bG)([r4.A], () => r4.A.isCompacting(l), [l]),
        j = (0, c.bG)([r4.A], () => r4.A.isSaving(l), [l]),
        y = (0, c.bG)([r$.A], () => r$.A.getModelSettings(l), [l]),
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
                    for (let e of dh) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of dh) t.removeEventListener(e, f);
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
        B = a.useContext(eQ.A) === l;
    a.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: e0.A.getProjectView(l).chatScroll };
        return ((S.current = e), () => (0, eJ.g7)(l, { chatScroll: e.position }));
    }, [B, l]);
    let K = a.useRef(!B);
    (a.useLayoutEffect(() => {
        if (K.current || !(0, nY.i_)(m)) return;
        K.current = !0;
        let e = e0.A.getProjectView(l).chatScroll;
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
            (0, eO.ensureConnection)(l);
        }, [l]),
        (0, iy.E1)(l, (0, nV.j)()));
    let W = U(l),
        H = (function (e) {
            let t = (0, ta.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([rl.A], () => (null == n ? null : (rl.A.getGuild(n)?.name ?? null))),
                [r, i] = a.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: eb.intl.format("channel" === s ? ev.default["1cm4fj"] : ev.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(l),
        V = (function (e) {
            let t = (0, c.bG)([ip.A], () => ip.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : ix.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = ig.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eb.intl.format(ev.default["bw/n4C"], { helpdeskURL: e })
                            : eb.intl.format(ev.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eb.intl.formatToPlainString(ev.default.GHgG2B, { percent: l, limit: n }) };
        })(l),
        X =
            ((t = (0, c.bG)([r0.A], () => r0.A.getFailure(l))),
            (n = a.useCallback(() => (0, r1.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: eb.intl.format(ev.default.Up6Ssw, { reason: t }),
                      retry: { text: eb.intl.string(ev.default["ywA+ET"]), onClick: n },
                  }),
        Y = (0, c.bG)([r0.A], () => r0.A.getSetupStartedAt(l), [l]),
        Z = a.useCallback(
            (e, t) => {
                (F(), (0, eO.dv)(l, e, t));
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
                        (0, eO.re)(e, l.nonce),
                        (function (e) {
                            let t = lc.get(e);
                            (lc.delete(e), lf(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                r4.A.isThinking(l)) &&
                (0, eO.fu)(l);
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
            let [t, n] = a.useState(() => ik(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? ik(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        er = a.useCallback(() => Z(eb.intl.string(ev.default["t5CN3+"])), [Z]),
        ei = a.useCallback(
            (e, t, n) => {
                (F(), (0, lh.RQ)(l, e, { clarificationAnswers: t, attachments: n }));
            },
            [F, l],
        ),
        ea = a.useCallback((e) => (0, rD.X)(l, e), [l]),
        es = a.useCallback((e) => (0, t6.vX)(l, e), [l]),
        eu = a.useCallback((e) => (0, nt.gn)(l, "chat", Array.from(e), es), [l, es]),
        eo = r?.status === "restoring",
        ec = "open" === h && !eo,
        ed = m[m.length - 1],
        ef = null != ed && "assistant" === ed.role && null != ed.proposal,
        em = ed?.role === "assistant" ? (ed.proposal ?? null) : null,
        eh = a.useCallback(() => {
            (F(), null != em && rW(l, em), (0, lh.RQ)(l, eb.intl.string(ev.default.Zc7gML)));
        }, [F, l, em]),
        [eg, ep] = a.useState(null),
        ex = a.useMemo(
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
        ej = null != ex && ex.id !== eg ? ex : null,
        ey = a.useCallback(() => {
            null != ej && ep(ej.id);
        }, [ej]),
        [ew, ek] = a.useState(null),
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
                                summary: eb.intl.string(ev.default["o2++BO"]),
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
        eS = ed?.appBuildRequest != null && (0, nY.BL)(ed) && ed.appBuildRequest.id !== ew ? ed.appBuildRequest : null,
        eI = eC.request ?? (null == ej ? eS : null),
        eN = null == eC.request ? ej : null,
        eE = null != eI && eI === eC.request,
        { close: e_, sent: eM } = eC,
        eP = eC.request?.id,
        eR = a.useCallback(() => {
            eE ? e_() : null != eI && ek(eI.id);
        }, [eI, eE, e_]),
        eT = a.useCallback(
            (e) => {
                (null != eP && eM(eP),
                    (0, d.P0)({
                        text: eb.intl.formatToPlainString(ev.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eP, eM],
        ),
        eL = (function (e, t) {
            let n = (0, c.bG)([r3.A], () => r3.A.getSettings(e), [e]),
                l = il(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ic;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nY.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, r2.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = ir(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: ia(e.id, t, l),
                                              superseded: ii(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = io(i, t);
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
        [e$, eD] = a.useState(null),
        eq = eN?.id ?? eI?.id,
        eF = null != ej || null != eI;
    a.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = e$?.firstElementChild;
        if (null == e$ || null == e || !(0, t7.vq)(t, HTMLElement) || null == eq) return;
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
            historyLoaded: (0, c.bG)([r4.A], () => r4.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([r4.A], () => r4.A.isHistoryUnavailable(l), [l]),
            connState: h,
        }),
        eU = !(0, nY.i_)(m),
        ez = "loading" === eG && eU,
        eB = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dz[e % dz.length];
        }, [l]),
        eK = ef ? eb.intl.string(ev.default.Zc7gML) : "greeting" === eG && eU ? eB : null,
        eW = a.useMemo(() => {
            for (let e = m.length - 1; e >= 0; e--) {
                let t = m[e];
                if ("assistant" === t.role && !(0, nY.BL)(t)) return t;
            }
        }, [m]),
        eH = null != eW,
        eV = (0, rH.XY)(l, f, eH, en),
        eX = a.useMemo(() => m.filter((e) => "user" === e.role && "queued" === e.disposition), [m]),
        eY = null != eW ? (0, iv.S)(eW) : void 0,
        eZ = ef && ec ? eh : void 0,
        e1 = a.useCallback(() => {
            (F(), (0, lh.RQ)(l, eb.intl.string(ev.default.EMgIuY)));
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
        e8 = a.useMemo(() => (null != eW ? (0, nQ.b9)(eW.steps) : ""), [eW]),
        e6 = a.useMemo(() => (null != eW ? ((0, nX.lt)(eW.steps) ?? eW.todos) : void 0), [eW]),
        e9 = eW?.provisionalTodo,
        te = null != eW && nZ(eW),
        tt = a.useMemo(() => {
            var e;
            return null != eW ? ((e = eW.steps), iq((0, nX.Jf)(e, !0).tasks)) : void 0;
        }, [eW]);
    return (0, i.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: dU.TE,
        children: [
            ec
                ? (0, i.jsx)(nH.A, {
                      title: eb.intl.string(ev.default.gy7byi),
                      description: eb.intl.string(ev.default["dkv/WO"]),
                      icons: dG.ir,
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
                className: dU.JX,
                children: [
                    (0, i.jsx)(nB.Ch, {
                        ref: k,
                        onScroll: z,
                        scrollbarGutter: ez ? "both-edges" : "stable",
                        className: _ ? dU.N$ : `${dU.N$} ${dU.hB}`,
                        children: (0, i.jsx)(ib.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(dp, {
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
                        className: dU.NJ,
                        children: (0, i.jsx)(dF, {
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
                              ref: eD,
                              className: dU.B5,
                              children: (0, i.jsx)(
                                  rL,
                                  { projectId: l, clarification: eN, onSubmit: ec ? ei : void 0, onDismiss: ey },
                                  eN.id,
                              ),
                          }),
                    null == eI
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eD,
                              className: dU.B5,
                              children: (0, i.jsx)(
                                  lw,
                                  { projectId: l, request: eI, canSend: ec, onDismiss: eR, onSent: eE ? eT : void 0 },
                                  eI.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dU.Jx,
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
                              className: dU.g0,
                              "data-testid": "conjure-design-pending",
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: eb.intl.formatToPlainString(ev.default["7b49dS"], {
                                          count: W.annotations.length,
                                      }),
                                  }),
                                  (0, i.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: eb.intl.string(ev.default["5zG+CR"]),
                                  }),
                                  (0, i.jsx)(x.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: eb.intl.string(ev.default["/zOv9+"]),
                                      onClick: () => O(l),
                                  }),
                              ],
                          }),
                    null == eV ? null : (0, i.jsx)(rJ, { pending: eV }, eV.publishTurnId),
                    null == X
                        ? null
                        : (0, i.jsx)("div", {
                              className: dU.qB,
                              children: (0, i.jsx)(nK.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: X.message,
                                  action: X.retry,
                              }),
                          }),
                    null == H
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dU.Db,
                              children: [
                                  (0, i.jsx)(nK.w, { type: "warning", role: "status", message: H.message }),
                                  (0, i.jsx)("div", {
                                      className: dU.jU,
                                      children: (0, i.jsx)(eA.m, {
                                          text: eb.intl.string(eb.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(tw.K, {
                                              "aria-label": eb.intl.string(eb.t.WAI6xu),
                                              icon: nW.XSmallIcon,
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
                              className: dU.qB,
                              children: (0, i.jsx)(nK.w, {
                                  type: V.blocked ? "critical" : "warning",
                                  role: V.blocked ? "alert" : "status",
                                  message: V.message,
                              }),
                          }),
                    null == eL.ask ? null : (0, i.jsx)(ih, { projectId: l, ask: eL.ask, onDismiss: eL.dismiss }),
                    (0, i.jsx)(ob, {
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
                        onApprove: eZ,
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
var dK = n(283973);
function dW(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [tr.Ay],
            () => {
                let e = tr.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, tr.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = a.useRef(null);
    if (null == l) return null;
    let s = eb.intl.string(ev.default["08CnFY"]);
    return (0, i.jsx)(ty.Q, {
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
            return (0, i.jsx)(t3.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : s,
                icon: dK.UserPlusIcon,
                "aria-label": s,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var dH = n(761508),
    dV = n(209695),
    dX = n(207438),
    dY = n(683438),
    dZ = n(564218),
    dQ = n(488412),
    dJ = n(667931);
function d0(e, t) {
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
var d1 = n(36986),
    d2 = n(311540),
    d3 = n(747653),
    d4 = n(234096);
function d5(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var d7 = n(296032),
    d8 = n(872892);
let d6 = { running: d8.Vf, ok: d8.mo, error: d8.Sr };
function d9(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${d8.Om} ${d6[t]}`, role: "img", "aria-label": dQ.Pv[t] });
}
function fe(e, t) {
    (0, eH.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function ft(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(eC.D, {
        className: d8.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: d8.sU,
                children: [
                    (0, i.jsx)(d9, { status: (0, dJ.lQ)(t) }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: d8._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, dQ.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(p.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, dQ.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function fn(e) {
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
            (0, dZ.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tb.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tj.rX, {
                    children: (0, i.jsx)(tj.Dr, {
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
            return (0, i.jsx)(tw.K, {
                ...e,
                buttonRef: l,
                icon: a4.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fl(e) {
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
            ((t = (0, c.yK)([c4.A], () => c4.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [tr.Ay],
                () => {
                    let e = tr.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([d3.A], () => d3.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, d4.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => d0(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        d0(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(d5(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(d5(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, d2.J)(d1.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return x.isEmpty
        ? (0, i.jsxs)("div", {
              className: d8.Ie,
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
              className: d8.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: d8.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: d8.fH,
                              children: (0, i.jsx)(dY.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(fn, { projectId: m, traces: x.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nB.Ch, {
                      className: d8.XG,
                      children: [
                          (0, i.jsx)(d7.A, { stats: x.workerStats }),
                          0 === x.entries.length
                              ? (0, i.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: d8.p_,
                                    "aria-label": "Traces",
                                    children: x.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(ft, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eH.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            fe(e, t.trace.id);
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
function fr(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fi(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fa(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fs(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fu(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fo(e) {
    return eb.intl.string("preview" === e ? ev.default["2yLYlG"] : ev.default.eiAi57);
}
let fc = ["all", "preview", "stable", "web"];
function fd(e) {
    switch (e.reason) {
        case "local":
            return eb.intl.string(ev.default.mUeKML);
        case "unconfigured":
            return eb.intl.string(ev.default.bGefb5);
        case "unauthorized":
            return eb.intl.string(ev.default.KLx6Bb);
        default:
            return null != e.detail
                ? eb.intl.formatToPlainString(ev.default.t09Q6q, { detail: e.detail })
                : eb.intl.string(ev.default["t+tG59"]);
    }
}
function ff(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eb.intl.formatToPlainString(ev.default["XO/bN4"], {
              p50: fr(e.memory_p50_bytes ?? 0),
              p999: fr(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fm = {
    db: () => ev.default["7l+DFG"],
    db_preview: () => ev.default.FAuffi,
    runtime: () => ev.default["Gkl+ab"],
    runtime_preview: () => ev.default.ynpJzv,
    bot: () => ev.default["5/i0cj"],
    bot_preview: () => ev.default.m2jsnw,
};
var fh = n(911608),
    fg = n(177427);
function fp(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fg.KE,
        children: [
            (0, i.jsx)("div", {
                className: fg.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(n1.y, { type: n1.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eb.intl.string(ev.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eb.intl.formatToPlainString(ev.default.INVO50, { time: fs(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(x.$, { variant: "secondary", size: "sm", text: eb.intl.string(ev.default.oKEgiu), onClick: l }),
        ],
    });
}
function fx(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: fg.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(p.E, { variant: "body-xs/semibold", color: "text-muted", className: fg.Gf, children: t }),
            n,
        ],
    });
}
function fv(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: fg.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fg.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: fg.kS,
                        children: [a, (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: fg.kS,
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
function fb(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: fg.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fg.x7,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fh.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fg.dh : void 0,
            }),
        ],
    });
}
function fj(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(fv, {
            label: eb.intl.string(ev.default.SXP7pD),
            value: eb.intl.string(ev.default.E5hKVi),
            hint: fd(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(fv, {
            label: eb.intl.string(ev.default.SXP7pD),
            value: "\u2014",
            hint: eb.intl.string(ev.default.AGvoMJ),
        });
    let l = ff(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fv, { label: eb.intl.string(ev.default["H/X+FI"]), value: fi(n.cpu_ms) }),
            null != l && (0, i.jsx)(fv, { label: eb.intl.string(ev.default.lmFmMO), value: l }),
        ],
    });
}
function fy(e) {
    let { analytics: t } = e,
        n = eb.intl.string(ev.default.LoZwWn);
    if ("ok" !== t.status)
        return (0, i.jsx)(fx, {
            title: n,
            children: (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: fd(t) }),
        });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fm[t] : null) ? eb.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(fx, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eb.intl.string(ev.default.AGvoMJ),
                  })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          fv,
                          {
                              label: n,
                              value: eb.intl.formatToPlainString(ev.default["w/2voO"], { cpu: fi(t.cpu_ms) }),
                              hint: ff(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
var fw = n(678708),
    fk = n(414499),
    fA = n(714800),
    fC = n(81466),
    fS = n(424383),
    fI = n(816943),
    fN = n(268791),
    fE = n(514042),
    f_ = n(738188),
    fM = n(872351),
    fP = n(708988),
    fR = n(150934),
    fT = n(417270);
let fL = "Restart Agent",
    f$ = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fD(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fO(e, t) {
    return { label: e, value: null != t && "" !== t ? fs(t) : "Unknown", icon: "calendar" };
}
function fq(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fF(e, t, n, l) {
    let [r, i] = f$[n.status];
    return { label: e, value: `${fq(n.bytes)} of ${fq(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fG(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fs(e.at);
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
let fU = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fz(e) {
    let t = `container ${fD(e.local)} \xb7 remote ${fD(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fU[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fa(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fa(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fa(n)} Ahead, ${fa(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fB = ["main", "wip"];
var fK = n(400154);
let fW = {
        checkout: fw.FolderIcon,
        edit: lF.PencilIcon,
        remote: fk.CloudIcon,
        commits: fA.ListNumberedIcon,
        calendar: fC.CalendarIcon,
        save: fS.SaveIcon,
        objects: ui.ServerIcon,
        download: fI.CloudDownloadIcon,
        size: fN.SpeedometerIcon,
        file: fE.FileIcon,
    },
    fH = {
        ok: [ug.CircleCheckIcon, nh.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [f_.WarningIcon, nh.A.colors.ICON_FEEDBACK_WARNING],
        error: [uD.CircleXIcon, nh.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fM.ArrowSmallUpIcon, nh.A.colors.ICON_MUTED],
        behind: [fP.ArrowSmallDownIcon, nh.A.colors.ICON_MUTED],
    };
function fV(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([c4.A], () => c4.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, dX.DK)(t), [t]),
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
                    `Updated ${fs(r)}`,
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
    return (0, i.jsxs)(fx, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: fK.Lj,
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
                    if (!e.running || null != e.localError) return [fG(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fG(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fa(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fB.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fz))
                        : l.push(
                              { label: "Main", value: fD(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fD(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fa(e.commits) : "Unknown", icon: "commits" },
                            fO("Oldest Commit", e.oldest),
                            fO("Newest Commit", e.newest),
                            fG(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fa(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fa(t.loose)} loose (${fr(t.looseBytes)}) \xb7 ${fa(t.packed)} packed in ${n} (${fr(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fa(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fa(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fF(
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
                                  fF("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = fW[r],
                        [u, o] = null != a ? fH[a] : [null, void 0];
                    return (0, i.jsx)(
                        fv,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nh.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fX(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([c4.A], () => c4.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, dX.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = c4.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, dX.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cd.h.dispatch({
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
            let u = a.useCallback(() => (0, dX.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fL,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, eh.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fK.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fK.nM,
                children: [
                    (0, i.jsx)(fR.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(x.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fT.RetryIcon,
                        text: fL,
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
                            return `Restarted \xb7 new instance since ${fs(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fs(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function fY(e, t) {
    return (0, i.jsx)(fv, {
        label: e,
        value: eb.intl.formatToPlainString(ev.default.yHJxuP, { count: fa((0, dE.aM)(t)) }),
        hint: `${fa(t.input_tokens)} in \xb7 ${fa(t.output_tokens)} out \xb7 ${fa(t.cache_read_input_tokens)} cache read`,
    });
}
function fZ(e) {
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
        } = ((t = (0, c.bG)([c4.A], () => c4.A.getLastTurnUsage(h), [h])),
        (n = (0, c.bG)([c4.A], () => c4.A.getLastCompaction(h), [h])),
        (l = (0, c.bG)([c4.A], () => c4.A.getLastCompactionDecline(h), [h])),
        (r = (0, c.bG)([c4.A], () => c4.A.getForceCompactionState(h), [h])),
        (s = (0, c.bG)([c4.A], () => c4.A.getSandboxRestartState(h), [h])),
        (u = (0, c.bG)([r4.A], () => r4.A.isThinking(h), [h])),
        (o = a.useCallback(() => (0, dX.Lj)(h), [h])),
        (d = a.useCallback(() => (0, dX.Lj)(h, !0), [h])),
        (f = a.useCallback(() => (0, dX.bq)(h), [h])),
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
        className: fK.Mf,
        children: [
            (0, i.jsx)(fp, { generatedAt: g?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, i.jsx)(fx, {
                title: eb.intl.string(ev.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eb.intl.string(ev.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fv, {
                                      label: eb.intl.string(ev.default["9nqym2"]),
                                      value: fa((0, dE.a7)(E.cost_usd)),
                                      hint: eb.intl.formatToPlainString(ev.default.NCdUIh, { count: fa(E.turns) }),
                                  }),
                                  fY(eb.intl.string(ev.default.xtxP0e), E.orchestrator),
                                  fY(eb.intl.string(ev.default["9Sj3SX"]), E.codegen),
                                  fY(eb.intl.string(ev.default.ANCEo3), (0, dE.wU)(E.compaction)),
                                  g?.agent?.outcomes != null &&
                                      Object.keys(g.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(fv, {
                                          label: eb.intl.string(ev.default.SQHm7C),
                                          value: Object.entries(g.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fa(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(fx, {
                title: eb.intl.string(ev.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eb.intl.string(ev.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  fY(eb.intl.string(ev.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(fv, {
                                      label: eb.intl.string(ev.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dE.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(fx, {
                title: eb.intl.string(ev.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fb, {
                                      label: eb.intl.string(ev.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: fa,
                                  }),
                                  (0, i.jsx)(fv, {
                                      label: eb.intl.string(ev.default.mRbSns),
                                      value: `${fa(y.tokensBefore)} \u{2192} ${fa(y.tokensAfter)}`,
                                      hint: eb.intl.formatToPlainString(ev.default.Vq3skS, {
                                          count: fa(y.retainedMessages),
                                          time: fs(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eb.intl.formatToPlainString(ev.default.GMLCNv, { ceiling: fa(P) })
                                      : eb.intl.string(ev.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(fv, {
                            label: eb.intl.string(ev.default["4BX5KK"]),
                            value: `${fa(w.projected)} / ${fa(w.threshold)}`,
                            critical: !0,
                            hint: eb.intl.formatToPlainString(ev.default["6ngCax"], { time: fs(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fK.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eb.intl.string(ev.default["1EiJeb"]),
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
                                    if ("idle" === e) return eb.intl.string(ev.default.wox6Ev);
                                    if ("pending" === e) return eb.intl.string(ev.default.OcPHQ1);
                                    let t = fs(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eb.intl.formatToPlainString(ev.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ev.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ev.default.YZb4hK
                                              : ev.default.ZoUSVK;
                                    return eb.intl.formatToPlainString(n, {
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
                                            text: eb.intl.string(ev.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eb.intl.string(ev.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fK.Lj,
                        children: [
                            (0, i.jsx)(x.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eb.intl.string(ev.default["5qCjBu"]),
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
                                    if ("idle" === e) return eb.intl.string(ev.default.mlok8D);
                                    if ("pending" === e) return eb.intl.string(ev.default["1ugSyK"]);
                                    let t = fs(e.observedAt);
                                    return eb.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ev.default["76mfqO"] : ev.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(fX, { projectId: h }),
                ],
            }),
            (0, i.jsx)(fV, { projectId: h }),
            (null != M || g?.analytics != null) &&
                (0, i.jsxs)(fx, {
                    title: eb.intl.string(ev.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(fv, {
                                        label: eb.intl.string(ev.default.CLXHAs),
                                        value: fs(M.instance_since),
                                        hint: eb.intl.string(ev.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(fv, {
                                        label: eb.intl.string(ev.default["8V8e1Z"]),
                                        value: fa(M.sockets),
                                    }),
                                    (0, i.jsx)(fv, {
                                        label: eb.intl.string(ev.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eb.intl.string(ev.default.Wv025I)
                                            : eb.intl.string(ev.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(fv, {
                                            label: eb.intl.string(ev.default["3oUYnv"]),
                                            value: fa(M.queued_messages),
                                        }),
                                ],
                            }),
                        g?.analytics != null && (0, i.jsx)(fj, { analytics: g.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(fx, {
                    title: eb.intl.string(ev.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(fv, {
                            label: eb.intl.string(ev.default.IlDBN3),
                            value: fa(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(fv, {
                            label: eb.intl.string(ev.default["ZdzKR+"]),
                            value: eb.intl.formatToPlainString(ev.default.yHJxuP, {
                                count: fa(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(fv, {
                            label: eb.intl.string(ev.default.cIhN2W),
                            value: eb.intl.formatToPlainString(ev.default.yHJxuP, {
                                count: fa(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(fv, {
                            label: eb.intl.string(ev.default["+fOn/q"]),
                            value: fa(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(fv, { label: eb.intl.string(ev.default.kIHga0), value: fa(_.max_build_attempts) }),
                        (0, i.jsx)(fv, { label: eb.intl.string(ev.default.Iw03yW), value: fa(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var fQ = n(237528),
    fJ = n(629584),
    f0 = n(697361),
    f1 = n(531893);
function f2(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: f1.ut,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eb.intl.string(ev.default.h1SE6R),
              }),
          });
}
function f3(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: f1.qf,
              children: [
                  (0, i.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eb.intl.string(ev.default.h1SE6R),
                  }),
                  (0, i.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eb.intl.string(ev.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: f1.qf,
              children: [
                  (0, i.jsx)(p.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function f4(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: f1.ps,
              children: (0, i.jsx)(p.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eb.intl.string(ev.default.V7Ri8H),
              }),
          })
        : null;
}
var f5 = n(109079);
let f7 = a.memo(function (e) {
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
        className: f5.vK,
        children: [
            (0, i.jsx)(p.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: f5.Mt,
                selectable: !0,
                children: (0, f0.R)(n.ts) ?? n.ts,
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
                className: f5.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: f5.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: f5.Cq, children: (0, i.jsx)(fQ.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: f5.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(fQ.v, {
                                text: eb.intl.string(ev.default.TrC9c8),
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
                                  (0, i.jsxs)(eC.D, {
                                      className: f5.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": eb.intl.string(ev.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(lz.ChevronSmallDownIcon, {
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
                                                  eb.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? ev.default.kUhyUv
                                                          : ev.default["N+fphl"],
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
                                          className: f5.dF,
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
function f8(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([dV.A], () => dV.A.getLogs(t), [t]),
        l = (0, c.bG)([dV.A], () => dV.A.getHistoryState(t, "logs")),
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
                fc.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fo(e);
                            case "web":
                                return eb.intl.string(ev.default.IVzfVV);
                            default:
                                return eb.intl.string(ev.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: f5.$F,
        children: [
            (0, i.jsxs)("div", {
                className: f5.y4,
                children: [
                    (0, i.jsx)(fJ.I, {
                        look: "pill",
                        "aria-label": eb.intl.string(ev.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: f5.KT,
                        children: (0, i.jsx)(dY.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: eb.intl.string(ev.default["m2+37Y"]),
                            "aria-label": eb.intl.string(ev.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, i.jsx)(f2, { state: l }),
            (0, i.jsxs)(nB.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: f5.sx,
                children: [
                    (0, i.jsx)(f4, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(f3, {
                              state: l,
                              emptyTitle: eb.intl.string(ev.default.S7qlPG),
                              emptyBody: eb.intl.string(ev.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eb.intl.string(ev.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(f7, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
function f6(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(fx, {
            title: t,
            children:
                s.length > 0
                    ? s
                    : (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eb.intl.string(ev.default.umcjif),
                      }),
        })
    );
}
function f9(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(fv, {
                      label: eb.intl.formatToPlainString(ev.default["01ZMS4"], { env: fo(n) }),
                      value: ((t = l.connected), eb.intl.string(t ? ev.default.Wv025I : ev.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(fv, {
                      label: eb.intl.string(ev.default["z1dh+F"]),
                      value: fa(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fs(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(fv, { label: eb.intl.string(ev.default.Iz5GnJ), value: fa(l.guild_count) }),
                  (0, i.jsx)(fv, {
                      label: eb.intl.string(ev.default["7UqtNv"]),
                      value: fa(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eb.intl.formatToPlainString(ev.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fs(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0 &&
                      (0, i.jsx)(fv, {
                          label: eb.intl.string(ev.default["x3+JXJ"]),
                          value: fa(l.dispatch_errors),
                          critical: !0,
                      }),
              ],
          })
        : (0, i.jsx)(fv, { label: fo(n), value: eb.intl.string(ev.default.lTHQss) });
}
function me(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(fv, {
        label: fo(t),
        value: eb.intl.formatToPlainString(ev.default["Xq+wHT"], {
            requests: fa(n.requests),
            failures: fa(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eb.intl.formatToPlainString(ev.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fs(n.last_failure.at),
                  })
                : eb.intl.formatToPlainString(ev.default["7KlGT6"], { time: fs(n.since) }),
    });
}
function mt(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fv, {
                label: eb.intl.formatToPlainString(ev.default["92gVTm"], { env: fo(t) }),
                value: fa(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    fv,
                    {
                        label: eb.intl.formatToPlainString(ev.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eb.intl.formatToPlainString(ev.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eb.intl.formatToPlainString(ev.default.wxAWNv, { time: fs(e.next_run_at) })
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
    return (0, i.jsx)(fv, {
        label: fo(t),
        value: eb.intl.formatToPlainString(ev.default.suAOj9, { calls: fa(n.calls), errors: fa(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function ml(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(fx, {
            title: t,
            children: (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: eb.intl.string(ev.default["Noami/"]),
            }),
        });
    let r = n.cpu_ms_total / n.requests,
        a = n.cpu_ms_total > 0;
    return (0, i.jsxs)(fx, {
        title: t,
        children: [
            (0, i.jsx)(fv, {
                label: eb.intl.string(ev.default.xtD4Zp),
                value: fa(n.requests),
                hint: eb.intl.formatToPlainString(ev.default["7KlGT6"], { time: fs(n.since) }),
            }),
            (0, i.jsx)(fv, { label: eb.intl.string(ev.default.gfRhR3), value: fa(n.errors), critical: n.errors > 0 }),
            a
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fb, {
                              label: eb.intl.string(ev.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fi,
                          }),
                          (0, i.jsx)(fv, {
                              label: eb.intl.string(ev.default.mSKImM),
                              value: fi(r),
                              hint: eb.intl.formatToPlainString(ev.default.JqMU05, {
                                  total: fi(n.cpu_ms_total),
                                  wall: fi(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(fv, {
                      label: eb.intl.string(ev.default.LEJ5r3),
                      value: eb.intl.string(ev.default["2Ekb2b"]),
                      hint: eb.intl.string(ev.default.G0aq7i),
                  }),
            !a &&
                n.wall_ms_total > 0 &&
                (0, i.jsx)(fv, { label: eb.intl.string(ev.default.xvmL1D), value: fi(n.wall_ms_total) }),
            n.exceeded_cpu > 0 &&
                (0, i.jsx)(fv, {
                    label: eb.intl.string(ev.default["4sQYwH"]),
                    value: fa(n.exceeded_cpu),
                    critical: !0,
                }),
            (0, i.jsx)(fv, {
                label: eb.intl.string(ev.default.bQenOy),
                value: fa(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eb.intl.formatToPlainString(ev.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build && (0, i.jsx)(fv, { label: eb.intl.string(ev.default.xgpn4Y), value: fu(n.build) }),
        ],
    });
}
function mr(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: eb.intl.string(ev.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: eb.intl.string(ev.default["2yLYlG"]), metrics: l },
                  { key: "stable", label: eb.intl.string(ev.default.eiAi57), metrics: n },
              ];
    return (0, i.jsx)(fx, {
        title: eb.intl.string(ev.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(fv, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(fv, {
                                  label: eb.intl.formatToPlainString(ev.default.u7kJJ4, { env: n }),
                                  value: fr(l.r2_bytes),
                                  hint: eb.intl.formatToPlainString(
                                      l.r2_truncated ? ev.default.lH0oQw : ev.default.m9h02S,
                                      { count: fa(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes &&
                                  (0, i.jsx)(fb, {
                                      label: eb.intl.formatToPlainString(ev.default.mnbPqt, { env: n }),
                                      used: l.db_bytes,
                                      max: s.db_bytes,
                                      formatValue: fr,
                                  }),
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mi(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fK.Mf,
        children: [
            (0, i.jsx)(fp, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(ml, {
                            title: eb.intl.string(ev.default.o5xzvl),
                            metrics: t.worker.preview,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(ml, {
                            title: eb.intl.string(ev.default.n2X3ZK),
                            metrics: t.worker.stable,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(mr, { status: t }),
                        null != t.bot &&
                            (0, i.jsx)(f6, {
                                title: eb.intl.string(ev.default["7mahem"]),
                                preview: t.bot.preview,
                                stable: t.bot.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f9, { env: e, bot: t }),
                            }),
                        null != t.outbound &&
                            (0, i.jsx)(f6, {
                                title: eb.intl.string(ev.default.THneIO),
                                preview: t.outbound.preview,
                                stable: t.outbound.stable,
                                renderEnv: (e, t) => (0, i.jsx)(me, { env: e, metrics: t }),
                            }),
                        null != t.runtime &&
                            (0, i.jsx)(f6, {
                                title: eb.intl.string(ev.default.vboq04),
                                preview: t.runtime.preview,
                                stable: t.runtime.stable,
                                renderEnv: (e, t) => (0, i.jsx)(mt, { env: e, runtime: t }),
                            }),
                        null != t.ai &&
                            (0, i.jsx)(f6, {
                                title: eb.intl.string(ev.default.UzhuEq),
                                preview: t.ai.preview,
                                stable: t.ai.stable,
                                renderEnv: (e, t) => (0, i.jsx)(mn, { env: e, metrics: t }),
                            }),
                        null != t.analytics && (0, i.jsx)(fy, { analytics: t.analytics }),
                        (0, i.jsxs)(fx, {
                            title: eb.intl.string(ev.default.fQMpFp),
                            children: [
                                (0, i.jsx)(fv, {
                                    label: eb.intl.string(ev.default["2yLYlG"]),
                                    value:
                                        null != t.deployments.preview_build
                                            ? fu(t.deployments.preview_build)
                                            : "\u2014",
                                }),
                                (0, i.jsx)(fv, {
                                    label: eb.intl.string(ev.default.eiAi57),
                                    value:
                                        null != t.deployments.stable_build ? fu(t.deployments.stable_build) : "\u2014",
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var ma = n(592465);
function ms(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eU.BQ)(),
        [r, s] = a.useState(() => (l && eF?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([c4.A], () => c4.A.getStatus(t), [t]),
        o = (0, c.bG)([c4.A], () => c4.A.getFetchState(t), [t]),
        f = a.useCallback(() => {
            ((0, dX.R7)(t), (0, dX.DK)(t));
        }, [t]);
    (a.useEffect(() => f(), [f]), a.useEffect(() => (0, eO.Rw)(t), [t]));
    let m = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eF || eF.projectId !== e) return null;
            let { traceId: t } = eF;
            return ((eF = null), t);
        })(t);
        return null != e && (fe(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        m();
    }, [m]),
        eG(t, () => {
            m() && s("trace");
        }));
    let h = a.useCallback(() => {
            (0, cL.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: c4.A.getStatus(t),
                        last_turn_usage: c4.A.getLastTurnUsage(t),
                        last_compaction: c4.A.getLastCompaction(t),
                        last_compaction_decline: c4.A.getLastCompactionDecline(t),
                        timing_traces: c4.A.getTimingTraces(t),
                        logs: dV.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, d.P0)({ text: eb.intl.string(ev.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = eb.intl.string(ev.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: ma.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(t3.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t3.Ay.Icon, {
                            icon: cP.CopyIcon,
                            tooltip: eb.intl.string(ev.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(t3.Ay.Icon, {
                            icon: nW.XSmallIcon,
                            tooltip: eb.intl.string(eb.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(t3.Ay.ChannelIcon, { icon: cT.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(t3.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: ma.rf,
                children: [
                    (0, i.jsxs)(dH.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": eb.intl.string(ev.default.RvvWIh),
                        className: ma.vR,
                        children: [
                            (0, i.jsx)(dH.V.Item, { id: "logs", children: eb.intl.string(ev.default["+VRYCm"]) }),
                            (0, i.jsx)(dH.V.Item, { id: "worker", children: eb.intl.string(ev.default["50D0FZ"]) }),
                            (0, i.jsx)(dH.V.Item, { id: "agent", children: eb.intl.string(ev.default.UkbTK1) }),
                            l ? (0, i.jsx)(dH.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(f8, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(mi, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, i.jsx)(fl, { projectId: t })
                            : (0, i.jsx)(fZ, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var mu = n(365912),
    mo = n(873715);
function mc(e) {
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
let md = Object.freeze({ x: -1, y: -1 });
function mf(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = mc(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var mm = n(192888);
function mh(e, t) {
    return (0, mm.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mf, () => ({ status: "failed" }));
}
var mg = n(108308);
let mp = { x: 25, y: 21 };
function mx(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mv(e, t, n, l) {
    let r = mx(e, n, l);
    return { x: r.left + r.width * t.x, y: r.top + r.height * t.y };
}
function mb(e, t) {
    return {
        left: Math.min(Math.max(e.x - 12, t.left), t.left + t.width - 24),
        top: Math.min(Math.max(e.y - 12, t.top), t.top + t.height - 24),
    };
}
function mj(e) {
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
function my(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o, annotations: d } = U(u),
        f = (0, ez.Zv)(u),
        m = (0, eH.Rv)(),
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
    let es = na(r, ei);
    a.useEffect(() => {
        if (!ei || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void M(!0);
        (w(!0), M(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, mo.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    w(!1);
                    let n = "completed" === t.status ? mj(t.response) : null;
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
        if (ni(eo.current, es)) return;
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
                    (0, mo.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                        steps: l.length > 0 ? l : [{ action: "snapshot" }],
                        snapshot: 0 === n && l.length > 0,
                        timeoutMs: 8e3,
                        passive: !0,
                    }).then((e) => {
                        let n;
                        if ("completed" !== e.status || !em.current) return;
                        let l = mj(e.response);
                        null != l && (b(l), q(u, { url: l.url, title: l.title, viewport: l.viewport }));
                        let r = new Map();
                        (e.response.results.forEach((e, n) => {
                            let l = t[n];
                            if (null == l || "locate" !== e.action || !e.ok) return;
                            let i = mc(e.element);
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
                    mh(n, t).then((t) => {
                        if (((ef.current = !1), em.current)) {
                            if ("picked" !== t.status || mI(t.target, ey.current.rect, ey.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? R(null)
                                    : "unsupported" === t.status && V(!0);
                            else {
                                let e = C(t.target);
                                (W((t) => (mS(t, e) ? t : e)),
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
            let e = setTimeout(() => Q(null), mA);
            return () => clearTimeout(e);
        }, [Z]));
    let ep = null == v || null == es || v.viewport.width < 1 ? 1 : es.width / v.viewport.width,
        ex = null != v || _,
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
                    (Math.abs(e.clientX - X.at.x) > mC || Math.abs(e.clientY - X.at.y) > mC) && (J.current = !0);
                    return;
                }
                if (!ex) return void R(null);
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
                        n = null != e && mI(e, es, ep) ? null : e;
                    if (null != n) {
                        let e = C(n);
                        W((t) => (mS(t, e) ? t : e));
                    }
                    R((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = ed.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((ed.current = n), (ec.current = n), eh());
            },
            [es, ep, ex, ek, H, ej, X, en, eA, eh],
        ),
        eS = null == en ? null : d.find((e) => e.id === en.id),
        eI = ei && ($ || X?.target.marker != null || eS?.target.marker != null);
    a.useEffect(() => {
        if (eI)
            return () => {
                let e = r();
                null != e && mh(e, md);
            };
    }, [eI, r]);
    let eN = a.useCallback(() => {
        (D(!1), R(null), (ed.current = null), (ec.current = null));
    }, []);
    a.useEffect(() => {
        if (!ei || !$ || !ex || H || null != X || null != en) return;
        let e = B.current,
            { rect: t, scale: n } = ey.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((ed.current = l), (ec.current = l), eh());
    }, [ei, $, ex, H, X, en, eh]);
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
                t8.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t8.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eP.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t7.vq)(t) ||
                eL.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, mu.J$)(e), !0);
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
        eD = a.useCallback(
            (e) => {
                null == u ||
                    null == X ||
                    ((A(X.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eO.dv)(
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
        eq = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t6.vX)(u, e)), [u]),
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
        eU = o
            ? y
                ? eb.intl.string(ev.default["Eb/YV9"])
                : _
                  ? eb.intl.string(ev.default.FD30bh)
                  : eb.intl.formatToPlainString(ev.default.dTSqLF, { count: d.length })
            : "",
        eB = ei && null != es,
        eK = $ && null == en,
        eW = X?.target ?? eS?.target ?? null,
        eV = X ?? Z,
        eX = X ?? (Z?.instant === !0 ? null : Z),
        eY =
            null != eS && null != es
                ? (function (e, t) {
                      let { left: n, top: l } = mb(e, t);
                      return { x: n + 12, y: l + 12 };
                  })(mv(eS.target, eS.anchor, es, ep), es)
                : null;
    return (
        a.useEffect(() => {
            let e = r();
            if (eS?.target.marker == null || null == e) return;
            let { target: t, anchor: n } = eS;
            mh(e, { x: Math.round(t.rect.x + t.rect.width * n.x), y: Math.round(t.rect.y + t.rect.height * n.y) });
        }, [eS, r]),
        (0, t5.createPortal)(
            (0, i.jsxs)("div", {
                ref: eL,
                className: mg.Li,
                children: [
                    (0, i.jsx)(n3.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-design-announcer",
                        children: eU,
                    }),
                    eB
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)("div", {
                                      className: mg.MT,
                                      style: { left: es.left, top: es.top, width: es.width, height: es.height },
                                      "data-plain-cursor": eK ? void 0 : "",
                                      "data-testid": "conjure-design-surface",
                                      role: "application",
                                      "aria-label": eb.intl.string(ev.default["speb/9"]),
                                      tabIndex: 0,
                                      onMouseMove: eC,
                                      onMouseLeave: eN,
                                      onClick: eE,
                                      onKeyDown: e$,
                                  }),
                                  null != P && null == P.marker && null == X && null == en
                                      ? (0, i.jsx)(mN, { box: mx(P, es, ep) })
                                      : null,
                                  (0, i.jsx)("div", {
                                      ref: G,
                                      className: mg.aZ,
                                      children: (0, i.jsx)("div", {
                                          className: mg.xz,
                                          "data-shown": null != P && null == en && null == X ? "" : void 0,
                                          "data-instant": ee ? "" : void 0,
                                          children: (0, i.jsxs)(p.E, {
                                              variant: "body-xs/medium",
                                              className: mg.Ux,
                                              children: [
                                                  null == K
                                                      ? null
                                                      : (0, i.jsx)("span", { className: mg.Tl, children: K.kind }),
                                                  null == K || "" === K.name
                                                      ? null
                                                      : (0, i.jsxs)("span", {
                                                            className: mg.kh,
                                                            children: [" ", K.name],
                                                        }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  (0, i.jsx)("div", {
                                      ref: z,
                                      className: mg.Y,
                                      children: eK ? (0, i.jsx)("div", { className: mg.u }) : null,
                                  }),
                                  null == eX
                                      ? null
                                      : (0, i.jsx)("div", {
                                            className: mg.aZ,
                                            style: {
                                                transform: `translate3d(${eX.at.x + 20}px, ${eX.at.y + 20}px, 0)`,
                                            },
                                            children: (0, i.jsx)("div", {
                                                className: mg.xz,
                                                "data-shown": "",
                                                "data-locked": "",
                                                "data-closing": null == X ? "" : void 0,
                                                children: (0, i.jsxs)(p.E, {
                                                    variant: "body-xs/medium",
                                                    className: mg.Ux,
                                                    children: [
                                                        (0, i.jsx)("span", {
                                                            className: mg.Tl,
                                                            children: eX.label.kind,
                                                        }),
                                                        "" === eX.label.name
                                                            ? null
                                                            : (0, i.jsxs)("span", {
                                                                  className: mg.kh,
                                                                  children: [" ", eX.label.name],
                                                              }),
                                                    ],
                                                }),
                                            }),
                                        }),
                                  null != eW && null == eW.marker
                                      ? (0, i.jsx)("div", {
                                            className: mg.D0,
                                            style: mx(eW, es, ep),
                                            "aria-hidden": !0,
                                        })
                                      : null,
                                  d.map((e, t) => {
                                      let n = mv(e.target, e.anchor, es, ep),
                                          l = { id: e.id, editing: !1, draft: e.comment, confirmingRemove: !1 };
                                      return (0, i.jsx)(
                                          "button",
                                          {
                                              type: "button",
                                              className: mg.xL,
                                              style: { ...mb(n, es), width: 24, height: 24 },
                                              "aria-label": eb.intl.formatToPlainString(ev.default.SxaIQA, {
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
                                              children: (0, i.jsx)(mw, { authorId: e.authorId }),
                                          },
                                          e.id,
                                      );
                                  }),
                                  null == eV || null == u
                                      ? null
                                      : (0, i.jsx)(nl, {
                                            projectId: u,
                                            at: { x: eV.at.x + 20, y: eV.at.y + 20 },
                                            bounds: es,
                                            kind: eV.label.kind,
                                            value: eV.draft,
                                            canSubmit: null != X && A(eV.draft),
                                            onChange: (e) => {
                                                null != X && Y({ ...X, draft: e });
                                            },
                                            onSubmit: eD,
                                            onDismiss: eg,
                                            onUploadFile: eq,
                                            closing: null == X,
                                        }),
                                  null != eS && null != en && null != eY
                                      ? (0, i.jsxs)(mk, {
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
                                                          label: eb.intl.string(ev.default.KCYqWL),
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
                                                          className: mg.aC,
                                                          children: eS.comment,
                                                      }),
                                                F(eS, g)
                                                    ? (0, i.jsx)("div", {
                                                          className: mg.eB,
                                                          children: en.confirmingRemove
                                                              ? (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(p.E, {
                                                                            variant: "body-xs/normal",
                                                                            color: "text-muted",
                                                                            className: mg.nv,
                                                                            children: eb.intl.string(ev.default.wOHvts),
                                                                        }),
                                                                        (0, i.jsx)(x.$, {
                                                                            variant: "secondary",
                                                                            size: "sm",
                                                                            text: eb.intl.string(ev.default["W/HWvP"]),
                                                                            onClick: () =>
                                                                                el({ ...en, confirmingRemove: !1 }),
                                                                        }),
                                                                        (0, i.jsx)(x.$, {
                                                                            variant: "critical-primary",
                                                                            size: "sm",
                                                                            text: eb.intl.string(ev.default.friIzR),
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
                                                                            text: eb.intl.string(ev.default.friIzR),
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
                                                                                  text: eb.intl.string(
                                                                                      ev.default.iicRP9,
                                                                                  ),
                                                                                  onClick: eF,
                                                                              })
                                                                            : (0, i.jsx)(x.$, {
                                                                                  variant: "secondary",
                                                                                  size: "sm",
                                                                                  text: eb.intl.string(
                                                                                      ev.default["6eW9lg"],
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
function mw(e) {
    let { authorId: t } = e,
        n = (0, c.bG)([j.default], () => j.default.getUser(t), [t]);
    return (0, i.jsx)(eS.eu, {
        src: null == n ? null : aq.Ay.getUserAvatarURL(n),
        size: ek._3.SIZE_16,
        "aria-hidden": !0,
    });
}
function mk(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        { point: o, frame: c, authorId: d, title: f, testId: m, onDismiss: h, onMouseLeave: g, children: x } = e,
        v = a.useRef(null),
        b = a.useRef(null),
        [j, y] = a.useState(mp);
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
        className: mg.Nr,
        style: S,
        "data-testid": m,
        onMouseLeave: g,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), h());
        },
        children: [
            (0, i.jsxs)("div", {
                className: mg.MY,
                children: [
                    (0, i.jsx)("span", { ref: b, className: mg.ip, children: (0, i.jsx)(mw, { authorId: d }) }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        className: mg.Qc,
                        children: f,
                    }),
                ],
            }),
            (0, i.jsx)("div", { className: mg.zI, children: x }),
        ],
    });
}
let mA = 300,
    mC = 2;
function mS(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mI(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mN(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: mg.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mE = n(318774),
    m_ = n(91242),
    mM = n(253932),
    mP = n(697744),
    mR = n(130324);
function mT(e) {
    let t = (0, mP.c)(),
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
    let r = (0, nV.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mL(e) {
    let { className: t } = e,
        { Component: n, events: l } = mT(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, mR.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: mR.ol,
                children: eb.intl.string(ev.default.AyiQEp),
            }),
        ],
    });
}
var m$ = n(251363),
    mD = n(944142),
    mO = n(532247),
    mq = n(501628);
function mF(e) {
    let { progress: t } = e,
        { Component: n } = mT(1500),
        l = mM.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mq.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mq.PM,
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
function mG(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([mD.A], () => (s ? mD.A.getLiveReload(t) : null), [s, t]),
        o = (0, tK.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mO.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mO.QP)(e, s)));
            let f = (0, c.bG)(
                    [m_.A],
                    () => {
                        let e = m_.A.getFrame(n);
                        return (0, tH.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, m$.ow)(null, n) && e();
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
        h = f ? null : (0, mO.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n3.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mq.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mF, { progress: h }),
                  })
                : null,
        ],
    });
}
let mU = 0;
var mz = n(782134),
    mB = n(878014),
    mK = n(357858),
    mW = n(343030),
    mH = n(759829),
    mV = n(11411),
    mX = n(206600),
    mY = n(240666);
function mZ() {
    return (0, i.jsx)(n3.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: eb.intl.string(eb.t.ZTNur7),
    });
}
let mQ = { width: 1 / 0, height: 1 / 0 };
function mJ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mQ;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var m0 = n(685364),
    m1 = n(944100);
function m2(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let m3 = { opacity: "", visibility: "", clipPath: "" };
var m4 = n(178630),
    m5 = n(924464);
function m7(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tW.A], () => ({
            mobile: tW.A.isBuilderPreviewMobile(),
            landscape: tW.A.isBuilderPreviewLandscape(),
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
            r = m3;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, m3), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = m1.A.getFrameEntry(n)?.container ?? null,
                        u = m1.A.getWinningTarget(n),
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
                                        null != l && ((n *= m2(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, m2(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = m1.A.subscribe(s);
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
                    s || (p.current = (0, m0.Tr)(e)),
                    () => {
                        e.classList.contains(m4.I0) || (0, m0.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, m0.eh)(e) });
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
            null != e && null != t && null != x && ((p.current = null), (0, m0.JR)(e, t, !1));
        }, [b, x]));
    let A = null != x && x.width > 0 ? x : null,
        C = b.mobile
            ? mJ(
                  b.landscape,
                  null == A ? void 0 : { width: A.width - A.borderWidth, height: A.height - A.borderHeight },
              )
            : null,
        S = null == C ? void 0 : { width: C.width + (A?.borderWidth ?? 0), height: C.height + (A?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: m5.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(m5.hq, { [m4.Gt]: l, [m4.kH]: !s, [m4.I0]: r, [m4.Zy]: w }),
            "data-conjure-preview-full-bleed": k ? "" : void 0,
            "data-conjure-preview-phone": l && b.mobile ? "" : void 0,
            style: S,
            children: (0, i.jsx)("div", { ref: g, className: o()(m5.R9, m4.hv), children: t }),
        }),
    });
}
var m8 = n(347927);
function m6(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(m8.Bf, l && m8.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: m8.Ux,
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
var m9 = n(332383),
    he = n(957272);
let ht = o()(he.qs, m4.Gt);
function hn(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.moved ? (0, i.jsx)(hl, { ...e, onRetry: l }, t) : (0, i.jsx)(hr, { ...e, onRetry: l }, t);
}
function hl(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, tH.VA)(t, n),
        o = null != (0, mH.A)(u),
        { data: c, isLoading: d } = (0, tc.YY)(t),
        f = null != c && !(0, mB.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            let e = !1;
            try {
                (await (0, tU.$N)(t), (e = !0));
            } catch {}
            (x(!1), e && s());
        }, [t, s]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != m_.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tB.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(hr, { ...e })
        : f
          ? (0, i.jsx)(ha, { state: mX.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(ha, { state: h ? mX.n.Error : mX.n.Loading, framed: r, onRetry: s });
}
function hr(e) {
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
        { frame: d, state: f } = (0, mX.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = a.useState(!1),
        g = a.useCallback(async () => {
            h(!0);
            let e = !1;
            try {
                (await (0, tU.$N)(t), (e = !0));
            } catch {}
            (h(!1), e && c());
        }, [t, c]);
    if (((0, mY.A)(t, n), f === mX.n.Launched)) {
        let e = (0, i.jsx)(mV.A, { frameId: d.id, level: mW.A.WithinAppContent, className: he.Z7, overlay: r });
        return (0, tg.Q5)(n) ? (0, i.jsx)(hi, { frame: d, framed: s, children: e }) : e;
    }
    return u && f === mX.n.DoesNotSupportSurface
        ? (0, i.jsx)(ha, { state: mX.n.Error, framed: s, onRetry: g, retrying: m })
        : (0, i.jsx)(ha, { state: f, framed: s, isAutomod: o, onRetry: c });
}
function hi(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, m9.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mZ, {}),
            (0, i.jsx)(m7, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function ha(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: a = !1 } = e,
        s = n ? ht : he.qs;
    switch (t) {
        case mX.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m6, {
                    title: eb.intl.string(ev.default["9kpdo7"]),
                    body: eb.intl.string(ev.default.iIA8Nj),
                }),
            });
        case mX.n.NoApplication:
            return (0, i.jsx)(mL, { className: n ? he.Fw : he.qs });
        case mX.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m6, {
                    wide: l,
                    title: eb.intl.string(l ? ev.default.JZvIcM : ev.default["7k4GyN"]),
                    body: eb.intl.string(l ? ev.default.VXcQmF : ev.default.zdIy3R),
                }),
            });
        case mX.n.Error:
            return (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eb.intl.string(ev.default.lTPbnG),
                    }),
                    (0, i.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: he.tj,
                        children: eb.intl.string(ev.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: he.pb,
                        children: (0, i.jsx)(x.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eb.intl.string(ev.default["WFJ/vb"]),
                            onClick: r,
                            loading: a,
                        }),
                    }),
                ],
            });
        case mX.n.AwaitingLaunch:
        case mX.n.Loading:
            return n ? (0, i.jsx)(mZ, {}) : (0, i.jsx)("div", { className: s, children: (0, i.jsx)(n1.y, {}) });
    }
}
var hs = n(308528),
    hu = n(334738),
    ho = n(5206),
    hc = n(365971);
let hd = null,
    hf = new Map();
var hm = n(703462);
function hh(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(hm.fB, m4.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, i.jsx)(tA.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hg(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, m0.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(hm.gK, m4.Gt, m4.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, i.jsx)("div", {
                className: o()(hm.$w, m4.hv),
                children: (0, i.jsx)(ho.A, { channel: t, guild: null, chatInputType: u8.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hp(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        s = (0, eB.f)("ConjureDmPreview"),
        [u, o] = a.useState(null),
        d = u?.previewApplicationId === r ? u.channelId : null,
        f = (0, c.bG)(
            [lA.A, tm.default],
            () =>
                null != d
                    ? lA.A.getChannel(d)
                    : s
                      ? (function (e, t, n) {
                            if (null == e || e !== hd) return null;
                            let l = hf.get(`${t}:${n}`),
                                r = null != l ? lA.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(tm.default.getId(), l, r)
                      : null,
            [d, s, l, r],
        );
    ((t = f?.id ?? null),
        a.useEffect(() => {
            null != t && hs.A.preload(lN.ME, t);
        }, [t]),
        (n = (0, c.bG)([cS.A], () => cS.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hc.Xg)();
            return (
                (0, hu.yl)(t, e),
                () => {
                    (0, hu.dm)(t, e);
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
                      let n = tm.default.getId(),
                          l = await (0, e1.CN)(e);
                      if (null == n || tm.default.getId() !== n) return l;
                      hd !== n && (hf.clear(), (hd = n));
                      let r = `${e}:${t}`;
                      (hf.delete(r), hf.set(r, l));
                      let i = hf.keys().next();
                      return (hf.size > 8 && !0 !== i.done && hf.delete(i.value), l);
                  })(l, r)
                : (0, e1.CN)(l)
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
        ? (0, i.jsx)(hh, { message: eb.intl.string(ev.default["VP/O8s"]) })
        : null == f
          ? (0, i.jsx)(mZ, {})
          : (0, i.jsx)(hg, { channel: f });
}
var hx = n(765671),
    hv = n(596977),
    hb = n(921853),
    hj = n(582063);
function hy(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, e1.vX)(t, n?.id ?? null);
    }
    let u = eb.intl.string(ev.default.Gl3XtE),
        o = eb.intl.string(ev.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: hj.aF,
        children: [
            (0, i.jsx)(eA.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(tw.K, {
                    icon: hb.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hj.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eb.intl.formatToPlainString(ev.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(p.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eb.intl.string(ev.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(eA.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(tw.K, {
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
var hw = n(666476);
let hk = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hA() {
    (0, d.P0)({ text: eb.intl.string(ev.default.jj3abP), variant: "critical" });
}
function hC(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = eb.intl.string(ev.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ty.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hS, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hj.m2,
                        children: (0, i.jsx)(eA.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(tw.K, {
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
                accept: hk.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hk.includes(n.type)
                                ? n.size > hw.aI
                                    ? (0, d.P0)({ text: eb.intl.string(ev.default.T8Spiu), variant: "critical" })
                                    : (0, i8.M$)(t, n).catch(hA)
                                : (0, d.P0)({ text: eb.intl.string(ev.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hS(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([i7.A], () => i7.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tb.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eb.intl.string(ev.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(tj.rX, {
                children: [
                    (0, i.jsx)(tj.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eb.intl.string(ev.default.uQpDky),
                        icon: rb.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(tj.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eb.intl.string(ev.default.AiAz8J),
                        icon: fT.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i8.Og)(t).catch(hA));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(tj.rX, {
                children: (0, i.jsx)(tj.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eb.intl.string(ev.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, i8.Y1)(t, !a) || hA();
                    },
                }),
            }),
        ],
    });
}
function hI(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, hx.Ay)(),
        { captures: d, selected: f } = i5(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: e7({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = e7({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: c }, f, l),
        h = a.useRef(null);
    return (
        (0, m0.Tf)(h),
        a.useEffect(() => (0, hv.L0)(), []),
        (0, i.jsxs)("div", {
            ref: h,
            className: o()(hj.JH, m4.Gt),
            children: [
                (0, i.jsx)(i9, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: hj.dw,
                    children: (0, i.jsx)("div", {
                        className: hj.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(hn, {
                            applicationId: t,
                            surface: tg.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                        }),
                    }),
                }),
                null != n ? (0, i.jsx)(hC, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(hy, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hN = n(869146),
    hE = n(187645);
let h_ = [],
    hM = o()(hE.t, hE.L);
function hP(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = h_ } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([m_.A], () => (0, tg.Mm)(e, m_.A.getAllFrames()), [e]),
            r = (0, m9.Fh)(l, t),
            i = (0, c.bG)([hN.A], () => hN.A.getWindowOpen(lN.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tH.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tH.VA)(e, u),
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
                        await tB.A.launchFrame({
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
        [m_.A],
        () =>
            (0, tg.Mm)(t, m_.A.getAllFrames())
                .filter((e) => (0, tH.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t5.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mV.A, { frameId: e, level: mW.A.Backstage, className: hM }, e)),
        }),
        document.body,
    );
}
function hR(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(m6, {
        title: eb.intl.string(ev.default.xlEjZ8),
        body: eb.intl.string(ev.default["4ByPbd"]),
        children: (0, i.jsx)(x.$, {
            size: "sm",
            variant: "primary",
            text: eb.intl.string(ev.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hT = n(187097),
    hL = n(388664),
    h$ = n(384739);
function hD(e) {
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
                        await (0, tU.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, hL.A)(await (0, h$.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(m6, {
        wide: !0,
        title: eb.intl.string(ev.default.HSmn1d),
        body: eb.intl.string(ev.default["5ptUPz"]),
        children: [
            (0, i.jsx)(x.$, {
                size: "sm",
                variant: "primary",
                text: eb.intl.string(ev.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eb.intl.string(ev.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hO = n(652227);
let hq = o()(hO.qs, m4.Gt);
function hF(e) {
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
            overlayWidgetSize: g = e4,
            projectId: x,
            renderFrameOverlay: v,
            paused: b = !1,
            onResume: j,
        } = e,
        y = (0, c.bG)([r0.A], () => null != x && null != r0.A.getSetupStartedAt(x), [x]),
        w = (0, c.bG)([r0.A], () => null != x && r0.A.isStarting(x), [x]),
        k = (function (e, t, n) {
            let { data: l, error: r } = (0, tc.YY)(n ? t : null),
                i = null != l && (0, mB.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && cd.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            cd.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cd.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tU.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(x, t, (y || w) && "frame" === m && f.modes.includes("frame")),
        A = (0, c.bG)(
            [tr.Ay, tV.A],
            () => {
                if (null == x) return !1;
                let e = tV.A.getPublishStatus(x)?.surface;
                return null != e
                    ? "automod" === e
                    : tr.Ay.getProject(x)?.preview_supported_surfaces?.includes(e3.q7.AUTOMOD) === !0;
            },
            [x],
        ),
        C = (0, s6.ss)(x),
        S = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mZ, {});
    if (d?.type === "bot_install" && !S)
        return (0, i.jsx)("div", {
            className: hq,
            children: (0, i.jsx)(hR, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return y ? (0, i.jsx)(mZ, {}) : (0, i.jsx)(mL, { className: hO.qs });
    if (null == t) return null;
    if (S)
        return (0, i.jsxs)("div", {
            className: o()(hq, hO.Lk),
            role: "status",
            children: [
                (0, i.jsx)(n1.y, {}),
                (0, i.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eb.intl.string(ev.default["+1Em5x"]),
                }),
            ],
        });
    if (k && !b) return (0, i.jsx)(mZ, {});
    let I = (0, e9.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hO.RG,
        children: [
            (0, tg.Q5)(l) && !b
                ? (0, i.jsx)(hP, {
                      applicationId: t,
                      shownFrameId: I ? (0, tH.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            I
                ? b
                    ? (0, i.jsx)(hG, { projectId: x, onResume: j })
                    : (0, i.jsx)(hn, {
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
                          className: hq,
                          children: (0, i.jsx)(m6, {
                              wide: !0,
                              title: eb.intl.string(ev.default["08U+YO"]),
                              body: eb.intl.string(ev.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != x
                      ? (0, i.jsx)("div", {
                            className: hO.qs,
                            children: (0, i.jsx)(hD, { projectId: x, applicationId: h }),
                        })
                      : (0, i.jsx)(hT.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hI, { applicationId: t, projectId: x, size: g, frameOverlay: v?.(tH.ZN) })
                : null,
            "bot" === m && null != n && null != x ? (0, i.jsx)(hp, { projectId: x, previewApplicationId: n }) : null,
        ],
    });
}
function hG(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mK.Pu)(t),
        (0, i.jsx)("div", {
            className: hq,
            children: (0, i.jsx)(m6, {
                wide: !0,
                title: eb.intl.string(ev.default.MMWEH2),
                body: eb.intl.string(ev.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(x.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mz.PlayIcon,
                              text: eb.intl.string(ev.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hU = n(175841),
    hz = n(156548),
    hB = n(750506),
    hK = n(867193),
    hW = n(539197),
    hH = n(977020);
function hV(e) {
    let { projectId: t } = e,
        n = (0, hW.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hW.Ie)(e);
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
        className: hH.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hW.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hH.hN, hH.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hH.hN, hH.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hH.UE, { [hH.SP]: n.shown, [hH.Vq]: n.pressed, [hH.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hX = n(417760);
function hY(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([r4.A], () => null != e && r4.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, eO.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        u = (0, ez.CU)(n),
        d = "controlling" === t,
        f = eb.intl.string(d ? (u ? ev.default["VJW/5P"] : ev.default["+hD2Iz"]) : ev.default["h+i1r9"]),
        m =
            null != r
                ? (0, i.jsx)(x.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eb.intl.string(ev.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: o()(hX.M0, hX.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(dv.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(hU.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(p.E, { variant: "body-sm/semibold", color: "none", className: hX.ID, children: f }),
                  d ? (0, i.jsx)(n3.A, { children: eb.intl.string(ev.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hX.lC, children: m }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hX.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hX.sp,
                      children: [
                          (0, i.jsx)(hU.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(dv.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hX.f4,
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hX.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, i.jsx)(p.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hX.Rb,
                                            children: eb.intl.string(ev.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hX.lC, children: m }) : null,
              ],
          });
}
function hZ(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, ez.Zv)(null != n && n === l ? t : null),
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
        c = (0, eH.Rv)(),
        d = (0, hz.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, hz.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nr(r());
            m((t) => (ni(t, e) ? t : e));
            let t = null == h ? null : nr(h);
            (x((e) => (ni(e, t) ? e : t)), null != h && (0, hK.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hK.C)(0));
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
            let [e] = a.useContext(hB.uY),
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
                      className: hX.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hX.QF,
                          children: (0, i.jsx)(hY, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t5.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(n3.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? eb.intl.string(ev.default.oWcemF)
                                : "handoff" === o
                                  ? eb.intl.string(ev.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t5.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hX.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uz, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: hX.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(hV, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var hQ = n(621884),
    hJ = n(853555),
    h0 = n(327152);
let h1 = { width: 1280, height: 720 },
    h2 = new Map(),
    h3 = !1;
function h4() {
    let e = new Map();
    for (let t of new Set([...r4.A.getActivityOrderedProjectIds(), ...(0, ez.T7)()])) {
        if (!(r4.A.isThinking(t) || (0, ez.wK)(t)) || e2.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = tr.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tg.Rc)(t), (0, tg.Th)(t)].find(tH.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...h2]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            h2.delete(t),
            n.unregisterLookup(),
            m1.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, h0.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        h2.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hE.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    h5(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (h2.set(e, l),
                    (l.unregisterLookup = (0, hJ.Ng)(e, () => (0, m$.n5)(n, t))),
                    m1.A.registerFrameTarget(t, n, mW.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of h2) h5(t.element, e, t.frameId);
}
function h5(e, t, n) {
    if (m_.A.getFrame(n)?.surface.type === te.U.OVERLAY) {
        let l = e8(tr.Ay.getProject(t));
        (e.classList.remove(hE.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, h0.Pn)(n, l));
        return;
    }
    let l = tW.A.isBuilderPreviewMobile();
    e.classList.toggle(hE.L, !l);
    let r = l ? mJ(tW.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, h0.Pn)(n, r ?? h1));
}
var h7 = n(873727),
    h8 = n(47671),
    h6 = n(418842),
    h9 = n(413599);
let ge = 0;
var gt = n(487887);
let gn = null;
var gl = n(780338),
    gr = n(782603),
    gi = n(189714);
function ga(e) {
    let { projectId: t } = e,
        n = (0, gi.iI)(t),
        l = a.useRef(null),
        r = eb.intl.string(eb.t.h850Ss);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: l,
        animation: ty.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tb.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tj.rX, {
                    children: (0, i.jsx)(tj.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eb.intl.string(n ? ev.default.s9rCuH : ev.default["a+i/As"]),
                        action: () => (0, gi.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(t3.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? gl.BellSlashIcon : gr.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var gs = n(541940);
function gu(e) {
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
        w = (0, tK.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([h9.A], () => (0, h7.x4)(h9.A.theme)),
            l = (0, c.bG)([h8.A], () => h8.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([aD.Ay], () => ({
                reducedMotion: aD.Ay.useReducedMotion,
                fontScale: (0, h7.U0)(),
                highContrast: aD.Ay.isHighContrastModeEnabled,
                forcedColors: aD.Ay.useForcedColors,
                underlineLinks: aD.Ay.alwaysShowLinkDecorations,
            })),
            d = mM.hH.useSetting(),
            f = (0, c.bG)([u1.A], () => u1.A.hidePersonalInformation),
            m = (0, h6.C)(),
            h = (0, c.bG)(
                [m_.A, tW.A],
                () =>
                    tW.A.isBuilderPreviewMobile() &&
                    m_.A.getFrame(t)?.applicationId === tW.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, m$.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++ge,
                    baseTheme: n,
                    customTheme: (0, h7.Lq)(),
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
                (0, mm.W)(l, "set-env", a, {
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
                let n = (0, m$.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, m$.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, hJ.Ng)(t, () => (0, m$.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, m$.ow)(j, k), [j, k]),
        C = a.useCallback(() => (v ? (0, m$.ow)(j, k) : j), [v, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(gs.Mh, u),
                children: [
                    d,
                    m ? f : null,
                    (0, i.jsxs)("div", {
                        className: o()(gs.Ji, { [gs.g3]: m }),
                        "data-conjure-full-bleed-canvas": m ? "" : void 0,
                        children: [
                            (0, i.jsx)("div", { className: gs.qj }),
                            (0, i.jsx)("div", { className: gs.p0, children: (0, i.jsx)("div", { className: gs.RB }) }),
                            m ? null : f,
                            (0, i.jsxs)("div", {
                                className: gs.jN,
                                children: [
                                    b
                                        ? null
                                        : (0, i.jsx)(hZ, {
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
                                        className: gs.fm,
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
                          (0, i.jsx)(my, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nG, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function go(e) {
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
    (0, hQ.k)(s, P);
    let $ = m.type === te.U.MAIN || (0, tg.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tW.A], () => ({
            mobile: tW.A.isBuilderPreviewMobile(),
            landscape: tW.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gt.aX.LANDSCAPE : gt.aX.PORTRAIT), (gn = e));
                else {
                    if (gn !== e) return;
                    ((l = gt.aX.UNHANDLED), (gn = null));
                }
                cd.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nz.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nz.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, e9.yf)(_, M),
        G = null != d && (0, tg.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, tH.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, tg.Mm)(t)) e.id !== l.current && (0, td.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mU), (0, e1.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mU && (0, e1.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            if (null != s)
                return (
                    h3 ||
                        ((h3 = !0),
                        r4.A.addChangeListener(h4),
                        tr.Ay.addChangeListener(h4),
                        m_.A.addChangeListener(h4),
                        tW.A.addChangeListener(h4),
                        e2.A.addChangeListener(h4),
                        (0, ez.W3)(h4),
                        h4()),
                    (0, eO.y5)(s)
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
        z = (0, t4.P)({ maxWidth: U, minWidth: 450 }),
        B = y || $;
    return (0, i.jsx)("div", {
        className: gs.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: gs.LB,
            children: (0, i.jsx)(gu, {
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
                mainClassName: null == p ? void 0 : o()(gs.ez, { [gs.zt]: y }),
                content: (0, i.jsx)(hF, {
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
                        (0, i.jsx)(mG, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && B
                        ? (0, i.jsx)("div", {
                              className: y ? o()(gs.v7, { [gs.z4]: z, [gs.iu]: z && null != x }) : gs.LL,
                              children: (0, i.jsx)(t2.A, {
                                  sidebarType: t2.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: gs.cO,
                                      children: C
                                          ? (0, i.jsx)(ms, { projectId: s, onClose: S ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mE.Ay, { projectId: s }),
                                                    (0, i.jsx)(gc, { projectId: s, onClose: w }),
                                                    (0, i.jsx)("div", {
                                                        className: gs.cb,
                                                        children: (0, i.jsx)(
                                                            dB,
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
function gc(e) {
    let { projectId: t, onClose: n } = e,
        l = eb.intl.string(ev.default.vLoFRs),
        r = eb.intl.string(ev.default.JD6Oit);
    return (0, i.jsx)(t3.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(dW, { projectId: t }),
                (0, i.jsx)(ga, { projectId: t }),
                (0, i.jsx)(t3.Ay.Icon, { icon: t1.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(t3.Ay.Title, { children: l }),
    });
}
var gd = n(473935),
    gf = n(785389),
    gm = n(889558),
    gh = n(860402);
let gg = new Set();
var gp = n(530165),
    gx = n(127139),
    gv = n(167483),
    gb = n(256616),
    gj = n(719588),
    gy = n(273569);
function gw(e) {
    (0, d.P0)({ text: e, variant: "critical" });
}
function gk(e) {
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
        g = (0, gj.A)(t, n),
        p = (0, s7.CU)(t),
        x = (0, s7.nO)(t),
        v = (0, gp.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = a.useState(gg),
                r = a.useRef(gg),
                i = a.useCallback((e) => {
                    ((r.current = (0, gf.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, gf.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, gh.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gm.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gf.rq)(l.error)
                                              ? eb.intl.string(ev.default["jCQ/1B"])
                                              : eb.intl.string(ev.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gw),
        y = (0, c.bG)([r3.A], () => r3.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eb.intl.string(ev.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eb.intl.formatToPlainString(ev.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eb.intl.formatToPlainString(ev.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, gf.Xl)(y), [y]), connectPending: b }),
        k = a.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, i.jsxs)(tb.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eb.intl.string(eb.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(tj.rX, {
                      children: (0, i.jsx)(tj.Dr, { id: "remix", label: eb.intl.string(ev.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(tj.rX, {
                children: [
                    r
                        ? (0, i.jsx)(tj.Dr, {
                              id: "move",
                              label: eb.intl.string(ev.default.J9OF2X),
                              action: () => (0, gy.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(tj.Dr, { id: "export", label: eb.intl.string(ev.default.WsEEP7), action: s }),
                    (0, i.jsx)(tj.Dr, { id: "history", label: eb.intl.string(ev.default["3hIVou"]), action: u }),
                ],
            }),
            cL.p5 || null != d
                ? (0, i.jsxs)(tj.rX, {
                      children: [
                          cL.p5
                              ? (0, i.jsx)(tj.Dr, {
                                    id: "copy-link",
                                    label: eb.intl.string(eb.t.WqhZss),
                                    icon: rj.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rj.LinkIcon },
                                    action: () => (0, gx.V)(l, t),
                                })
                              : null,
                          cL.p5
                              ? (0, i.jsx)(tj.Dr, {
                                    id: "copy-project-id",
                                    label: eb.intl.string(ev.default["nm/zuU"]),
                                    icon: gd.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gd.IdIcon },
                                    action: () => (0, gx.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(tj.sL, {
                                    id: "debug",
                                    label: eb.intl.string(ev.default.Mt5k9d),
                                    leftIcon: cT.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cT.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, i.jsxs)(tj.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(tj.Dr, {
                                    id: "connect-tool",
                                    label: eb.intl.string(ev.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, i.jsx)(
                                  tj.Dr,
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
                ? (0, i.jsxs)(tj.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(tj.Dr, {
                                    id: "unpublish",
                                    label: eb.intl.string(ev.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = tr.Ay.getProject(t);
                                        null != e && (0, gb.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, i.jsx)(tj.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eb.intl.string(ev.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = tr.Ay.getProject(t);
                                        null != e && (0, gb.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(tj.Dr, {
                              id: "delete",
                              label: eb.intl.string(eb.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, i.jsx)(tj.rX, {
                      children: (0, i.jsx)(tj.Dr, {
                          id: "unpublish-from-server",
                          label: eb.intl.string(ev.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = tr.Ay.getProject(t);
                              null != e && (0, gv.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gA(e) {
    let t = a.useRef(null),
        n = eb.intl.string(eb.t["UKOtz+"]);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gk, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(b.A.Icon, {
                ref: t,
                icon: a4.MoreHorizontalIcon,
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
var gC = n(663417),
    gS = n(31300),
    gI = n(646270),
    gN = n(831453),
    gE = n(358618),
    g_ = n(70688),
    gM = n(80291),
    gP = n(64656),
    gR = n(100663),
    gT = n(152916),
    gL = n(65051),
    g$ = n(51906),
    gD = n(851767),
    gO = n(318176),
    gq = n(150981),
    gF = n(113494),
    gG = n(86147),
    gU = n(729475),
    gz = n(12470),
    gB = n(811893),
    gK = n(387758),
    gW = n(715482),
    gH = n(429582),
    gV = n(475815);
function gX(e) {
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
            let n = (0, hz.cR)(e?.id ?? null),
                l = (0, ez.Zv)(t),
                r = (0, c.bG)(
                    [hN.A, m_.A],
                    () => null != e && hN.A.getWindowOpen(lN.MLl.ACTIVITY_POPOUT) && m_.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tH.x1)(e) || r || l) return null;
            let i = (0, hz.fl)(e.id);
            return null != i && (0, gV.Ub)(i) ? { active: n, toggle: () => (0, hz.U8)(e.id) } : null;
        })(s, t),
        m = n ? mz.PlayIcon : gF.PauseIcon,
        h = f?.active === !0 ? gG.FullscreenExitIcon : gU.FullscreenEnterIcon,
        g = o ? gz.WindowReturnIcon : gB.WindowLaunchIcon,
        p = eb.intl.string(ev.default.WjdaFw),
        x = (0, hJ.UJ)(t),
        v = null != x ? (0, gH.FO)(x) : null;
    return (0, i.jsx)(tb.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": eb.intl.string(eb.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(tj.rX, {
            children: [
                (0, i.jsx)(tj.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: eb.intl.string(n ? ev.default.ZKd2Cw : ev.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(tj.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: eb.intl.string(f.active ? eb.t.Z7MyNB : eb.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(tj.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: eb.intl.string(o ? eb.t["NKV/MO"] : eb.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(tj.Dr, {
                          id: "open-devtools",
                          icon: gK.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gK.AngleBracketsIcon },
                          label: eb.intl.string(ev.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gY(e) {
    let t = a.useRef(null),
        n = eb.intl.string(eb.t["UKOtz+"]);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: ty.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gX, { ...e, onCloseMenu: n });
        },
        children: (l, r) => {
            let { onClick: a } = l,
                { isShown: s } = r;
            return (0, i.jsx)(t3.Ay.Icon, {
                ref: t,
                icon: !0 === e.smallChevron ? lz.ChevronSmallDownIcon : gW.ChevronLargeDownIcon,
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
var gZ = n(705609);
function gQ(e) {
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
function gJ(e) {
    if ("app_channel" === e.type) return void (0, ci.pX)(lN.BVt.CHANNEL(e.guildId, e.channelId));
    let t = j.default.getCurrentUser()?.id;
    null != t && (0, gR.openUserProfileModal)({ userId: t, appContext: lN.BRT.APP });
}
function g0(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(t3.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function g1(e) {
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
        et = (0, gP.A)(B?.id),
        { pending: en, refresh: el } = (0, gM.A)(M),
        er = em(C.id) && !P,
        ei =
            ((n = (0, tX.A)(C)),
            (l = (0, s1.fL)(C)),
            (r = C?.application_id ?? null),
            (s = C?.id ?? null),
            (f = null != (u = N?.mode === "frame" && N.surface === te.U.APP_CHANNEL ? N : null)),
            (m = u?.view?.id ?? null),
            (h = u?.appChannel ?? null),
            (g = (0, c.bG)(
                [lA.A, cl.A, j.default, lC.A, tV.A],
                () => {
                    if (!n || !f || null == l || null == r || null == s) return null;
                    let e = tV.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lA.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lN.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    cl.A.can(lN.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != m) {
                        let n = e.filter((e) => e.view === m),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lk.m1)(e, j.default, lC.A) === (0, gL.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != h) {
                        let e = (0, gL.A)(h);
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
            (p = (0, tX.A)(C)),
            (v = (0, c.bG)([tm.default], () => tm.default.getId())),
            (b = t && ("guild" === C.install_scope || C.owner_user_id === v)),
            (y = p && C.supported_surfaces?.includes(e3.q7.PROFILE_WIDGET) === !0),
            (w = (0, c.bG)(
                [tr.Ay, tz.A],
                () =>
                    "user" === C.install_scope &&
                    (tr.Ay.getIntegrationStatus(C.id) ?? tz.A.getIntegrationStatus(C.id))
                        ?.owner_authorization_revoked === !0,
                [C.id, C.install_scope],
            )),
            (k = b && y && !w),
            a.useEffect(() => {
                k && (0, g$.yO)((0, aN.eO)(v));
            }, [k, v]),
            (A = (0, c.bG)(
                [gD.A],
                () => {
                    let e = gD.A.getUserProfile(v);
                    return (
                        !!k &&
                        null != e &&
                        null == e.fetchError &&
                        !(e.widgets ?? []).some((e) => (0, sC.E)(e, C.application_id))
                    );
                },
                [k, v, C.application_id],
            )),
            t ? (b && !k ? "publish_first" : p ? (A ? "add" : "open") : null) : null),
        es = a.useRef(!1),
        eu = ee ? (0, gT.A)(B) : null,
        eo = eb.intl.string(ev.default.B6hJQC),
        ec = null;
    if ("publish_first" === ea) {
        let e = eb.intl.string(ev.default.kDnsfQ);
        ec = (0, i.jsx)(eA.m, {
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
                      if (es.current || (0, gO.mV)(C.application_id)) return;
                      function e() {
                          es.current = !1;
                      }
                      function t() {
                          gJ({ type: "profile" });
                      }
                      if (((es.current = !0), "guild" === C.install_scope))
                          return void (0, gq.A)(C.application_id, t, C.id, e);
                      let n = !1;
                      try {
                          n = await (0, gO.iD)(C.application_id);
                      } catch {
                          (0, d.P0)({ text: eb.intl.string(ev.default.to9Sp4), variant: "critical" });
                          return;
                      } finally {
                          e();
                      }
                      n
                          ? t()
                          : (0, d.P0)({
                                text: eb.intl.formatToPlainString(eb.t.PnKwcR, { maxWidgets: 10 }),
                                variant: "critical",
                            });
                  },
              }))
            : "open" === ea
              ? (ec = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eb.intl.string(ev.default["+W6q0F"]),
                    onClick: () => gJ({ type: "profile" }),
                }))
              : ei?.type === "app_channel" &&
                (ec = (0, i.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: eb.intl.string(ev.default.BNaTA3),
                    onClick: () => gJ(ei),
                }));
    let ed = null;
    "widget" === I
        ? null != M &&
          (ed = (0, i.jsx)(g0, {
              icon: gC.RefreshIcon,
              label: eb.intl.string(ev.default["/nOi5n"]),
              disabled: en,
              onClick: el,
          }))
        : (0, tH.x1)(K) &&
          (ed = (0, i.jsx)(g0, {
              icon: gC.RefreshIcon,
              label: eb.intl.string(ev.default.FZIHQN),
              disabled: W,
              onClick: H,
          }));
    let ef = O(X),
        eh = O(Q),
        eg =
            null != F || null != ed || ee || et
                ? (0, i.jsxs)("div", {
                      className: G ? gZ.RL : gZ.Io,
                      children: [
                          F,
                          ee
                              ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(g0, {
                                            icon: V ? gS.ScreenIcon : gI.MobilePhoneIcon,
                                            label: ef,
                                            disabled: D,
                                            onClick: Y,
                                        }),
                                        V
                                            ? (0, i.jsx)(t3.Ay.Icon, {
                                                  icon: gN.RotateIcon,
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
                              ? (0, i.jsx)(g0, {
                                    icon: eu.muted ? gE.VoiceXIcon : tC.VoiceNormalIcon,
                                    label: eu.label,
                                    onClick: eu.toggle,
                                })
                              : null,
                          et
                              ? (0, i.jsx)(g0, {
                                    icon: g_.DoorExitIcon,
                                    label: eb.intl.string(ev.default["/TlGcK"]),
                                    onClick: E,
                                })
                              : null,
                          ee
                              ? (0, i.jsx)(gY, {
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
        className: o()(gZ.M0, { [gZ.fR]: G }),
        onFocus: G ? gQ : void 0,
        children: [
            (0, i.jsx)(tF, {
                targets: U,
                activeTarget: N,
                projectName: C.name,
                onSelect: z,
                onAdd: _,
                panelId: q,
                solid: G,
            }),
            (0, i.jsxs)("div", { className: gZ.o1, children: [G ? null : ec, eg, G ? ec : null] }),
        ],
    });
}
var g2 = n(962998),
    g3 = n(278416),
    g4 = n(456106),
    g5 = n(995273),
    g7 = n(580342),
    g8 = n(134431),
    g6 = n(118512),
    g9 = n(78921),
    pe = n(98329);
let pt = {
        ...g9.P,
        name: g3.TagIcon,
        description: dN.CircleInformationIcon,
        icon: u$.ImageIcon,
        cover: g4.ImageTextIcon,
        permission: sd.ShieldIcon,
    },
    pn = [
        { group: "added", label: () => eb.intl.string(ev.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eb.intl.string(ev.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eb.intl.string(ev.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eb.intl.string(ev.default.TK2mQq), color: "text-feedback-warning" },
    ];
function pl(e) {
    let { change: t } = e,
        n = pt[t.icon];
    if ("cant_add" === t.group)
        return (0, i.jsxs)("li", {
            className: pe.ml,
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pe.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: pe.xZ,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, i.jsx)("div", {
                          className: pe.qn,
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
        className: pe.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: pe.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: l ? pe.fE : pe.xZ,
                children: (0, i.jsx)(p.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, i.jsx)("div", {
                      className: l ? pe.yb : pe.qn,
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
function pr(e) {
    let { request: t, onClose: n } = e,
        { projectId: l, publishOptions: r } = t,
        s = (0, ta.Ay)(l, r),
        { changes: u, pendingBotPermissions: o, viewPlacement: c, appChannelsLimitCaption: f } = (0, g8._k)(l),
        m = u.length > 0,
        h = u.some((e) => "cant_add" !== e.group) || (s?.state !== "up_to_date" && s?.state !== "auto_synced"),
        v = a.useId(),
        b = a.useRef(null);
    ((0, g7.A)(l),
        a.useEffect(() => {
            b.current?.focus({ preventScroll: !0 });
        }, []));
    let j = s?.status?.publishedAt,
        y = null == j ? 0 / 0 : Date.parse(j);
    return (0, i.jsxs)("div", {
        ref: b,
        className: pe.SW,
        role: "dialog",
        "aria-labelledby": v,
        tabIndex: -1,
        children: [
            (0, i.jsxs)("div", {
                className: pe.Qs,
                children: [
                    (0, i.jsxs)("div", {
                        className: pe.wx,
                        children: [
                            (0, i.jsx)(g.D, {
                                id: v,
                                variant: "heading-md/semibold",
                                children: eb.intl.string(ev.default.XhR1Pu),
                            }),
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eb.intl.string(ev.default.VkrhaO),
                            }),
                        ],
                    }),
                    m
                        ? (0, i.jsx)("div", {
                              className: pe.TN,
                              children: pn.map((e) => {
                                  let { group: t, label: n, color: l } = e,
                                      r = u.filter((e) => e.group === t);
                                  if (0 === r.length) return null;
                                  let a = `${v}-${t}`;
                                  return (0, i.jsxs)(
                                      "section",
                                      {
                                          className: pe.Os,
                                          "aria-labelledby": a,
                                          children: [
                                              (0, i.jsx)(p.E, {
                                                  id: a,
                                                  variant: "body-sm/medium",
                                                  color: l,
                                                  children: n(),
                                              }),
                                              (0, i.jsx)("ul", {
                                                  className: pe.Ge,
                                                  children: r.map((e) => (0, i.jsx)(pl, { change: e }, e.key)),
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
                className: pe.qr,
                children: [
                    (0, i.jsxs)("div", {
                        className: pe.Ub,
                        children: [
                            (0, i.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-strong",
                                children: eb.intl.string(h ? ev.default["+0zXcl"] : ev.default.gzWSCE),
                            }),
                            Number.isNaN(y)
                                ? null
                                : (0, i.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      children: eb.intl.formatToPlainString(ev.default.NuKw7I, { time: (0, g5.jb)(y) }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)(x.$, {
                        variant: h ? "primary" : "secondary",
                        text: eb.intl.string(ev.default["120EFN"]),
                        disabled: null == s || s.disabled,
                        onClick: function () {
                            (n(),
                                (async function (e, t, n) {
                                    let { projectId: l, publishOptions: r, entryPoint: i } = e;
                                    (0, g6.zv)(l, !0);
                                    try {
                                        if (null != t)
                                            try {
                                                let e;
                                                await Promise.race([
                                                    (0, tU.rj)(l, t),
                                                    new Promise((t, n) => {
                                                        e = setTimeout(
                                                            () => n(Error("Timed out allowing bot permissions")),
                                                            2e4,
                                                        );
                                                    }),
                                                ]).finally(() => clearTimeout(e));
                                            } catch {
                                                (0, d.P0)({
                                                    text: eb.intl.string(ev.default["Cf+Xxg"]),
                                                    variant: "critical",
                                                });
                                                return;
                                            }
                                        await (0, ta.FZ)(l, i, r, null == n ? void 0 : { viewMounts: n });
                                    } catch (e) {
                                        console.error("[conjure] publish action failed", l, e);
                                    } finally {
                                        (0, g6.zv)(l, !1);
                                    }
                                })(t, o, c));
                        },
                    }),
                ],
            }),
        ],
    });
}
function pi(e) {
    let { projectId: t, buttonRef: n, children: l } = e,
        r = (0, g6.d8)(t),
        s = a.useCallback(() => {
            ((0, g6.GC)(), n.current?.focus());
        }, [n]);
    return (0, i.jsx)(ty.Y, {
        targetElementRef: n,
        shouldShow: null != r,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? s()
                : ((0, t7.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || (0, g6.GC)();
        },
        renderPopout: () => (null == r ? null : (0, i.jsx)(pr, { request: r, onClose: s })),
        children: () => l(null != r),
    });
}
var pa = n(323140);
function ps() {
    return (0, i.jsx)(n1.y, { type: n1.t.SPINNING_CIRCLE_SIMPLE, className: pa.Hv, itemClassName: pa.C5 });
}
function pu(e) {
    let { project: t, button: n } = e,
        { publishOptions: l, publish: r, state: s, variant: u, text: o, hint: c } = n,
        d = (0, sB.A)(t.id, r, l),
        f = (function (e, t) {
            let { changes: n, listed: l } = (0, g8._k)(e);
            return l && n.some((e) => "cant_add" !== e.group) ? "primary" : t;
        })(t.id, u),
        m = (0, g6.sB)(t.id),
        h = (0, g6.ZJ)(t.id),
        g = (0, gp.UC)(t.id),
        p = a.useRef(null),
        v = m || "publishing" === s;
    return null != r && ("guild" === t.install_scope || "secondary" !== f || v || h)
        ? (0, i.jsx)("div", {
              className: pa.As,
              onMouseDown:
                  r.disabled || v
                      ? void 0
                      : (e) => {
                            0 === e.button && (0, g2.dx)(t.id);
                        },
              onContextMenu:
                  null == g
                      ? void 0
                      : (e) => {
                            (0, c3.jA)(e, () =>
                                (0, i.jsx)(tb.W, {
                                    "data-menu-migrated": !0,
                                    navId: `conjure-publish-actions-${t.id}`,
                                    "aria-label": eb.intl.string(eb.t.ogxXGq),
                                    onClose: c3.Z_,
                                    onSelect: c3.Z_,
                                    children: (0, i.jsx)(tj.Dr, {
                                        id: "unpublish-from-server",
                                        label: eb.intl.string(ev.default.mS61Dm),
                                        color: "danger",
                                        action: () => (0, gv.A)({ project: t, target: g, action: "remove" }),
                                    }),
                                }),
                            );
                        },
              children: (0, i.jsx)(pi, {
                  projectId: t.id,
                  buttonRef: p,
                  children: (e) =>
                      (0, i.jsx)(eA.m, {
                          text: c,
                          targetElementRef: p,
                          children: (0, i.jsx)(x.$, {
                              buttonRef: p,
                              size: "sm",
                              variant: v ? "primary" : f,
                              icon: v ? ps : void 0,
                              text:
                                  m && "publishing" !== s
                                      ? eb.intl.string(ev.default.Rhx0rn)
                                      : "secondary" === u
                                        ? eb.intl.string(ev.default["120EFN"])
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
var po = n(845079),
    pc = n(631417);
function pd(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = eb.intl.string(ev.default.FzfmQ8);
    return (0, i.jsx)(b.A, {
        hideSearch: !0,
        toolbar: n,
        className: pc.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: pc.QF,
            children: [
                null == r
                    ? (0, i.jsx)(ur.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nh.A.colors.ICON_STRONG,
                          className: pc.Kk,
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
                    ? (0, i.jsx)(eA.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(eC.D, {
                              className: pc.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(po.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(b.A.Title, { className: pc.Qw, wrapperClassName: pc.DD, children: t }),
                s
                    ? (0, i.jsxs)(p.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: pc.qY,
                          children: [
                              (0, i.jsx)(lF.PencilIcon, {
                                  size: "xxs",
                                  color: nh.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eb.intl.string(ev.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var pf = n(606128);
function pm(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: w, guildId: k } = e,
        A = a.useContext(eQ.A),
        [C] = a.useState(() => (null != A ? e0.A.getProjectView(A) : null)),
        [S, I] = a.useState(C?.chatOpen ?? !0),
        [N, E] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != A && (0, eJ.g7)(A, { chatOpen: S, debugOpen: N });
    }, [A, S, N]);
    let _ = a.useCallback(
            (e) => {
                null != A && (0, eJ.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        M = (0, eU.Qy)(),
        P = (0, eB.f)("ConjureSelectedProjectScreen"),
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
                                (0, eX.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: eb.intl.formatToPlainString(ev.default.Z4n6LX, {
                                                            title: (0, eV.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eY.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: eb.intl.string(ev.default["PSdo+w"]),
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
        F = (0, eZ.bP)(),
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
                    [tr.Ay, tz.A],
                    () => (null == l ? null : (tr.Ay.getIntegrationStatus(l) ?? tz.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, tc.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, e9.Qg)({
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
                            await (0, tc.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tU.CG)(l)?.catch(() => (0, tU.U1)(l, e.signal)) ?? (0, tU.U1)(l, e.signal));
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
            (0, c.bG)([tV.A], () => (null == q ? void 0 : tV.A.getPublishStatus(q)?.previewAppChannels), [q]) ??
            z?.preview_app_channels,
        X = (0, c.bG)([tV.A], () => (null == q ? void 0 : tV.A.getPublishStatus(q)?.views?.views), [q]),
        Y = (0, c.bG)([tV.A], () => (null == q ? null : (tV.A.getPublishStatus(q)?.publishState ?? null)), [q]),
        Z = (0, c.bG)(
            [eO.Ay],
            () => {
                if (null == q) return !1;
                let e = eO.Ay.getConnState(q);
                return "failed" === e || "closed" === e;
            },
            [q],
        ),
        Q = (0, c.bG)([j.default], () => j.default.getCurrentUser()?.id),
        J = (0, c.bG)([eO.Ay], () => null != q && eO.Ay.isAccessRefused(q, Q), [q, Q]),
        {
            availability: ee,
            activeMode: et,
            setMode: ea,
            frameSurface: es,
            frameSurfaceOptions: ed,
            setFrameSurface: ef,
            appChannel: ew,
            setAppChannel: ek,
            view: eA,
            setView: eC,
            frameLaunchParams: eS,
            widgetApplicationId: eI,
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
                    previewAppChannels: f = tp,
                    previewViews: m = tx,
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
                N = (0, c.bG)([tm.default], () => tm.default.getId()),
                { applicationWidgetConfig: E } = (0, to.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, e9.yZ)({
                    widgetTop: _?.[tu.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[tu.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[tu.m.MINI_PROFILE] != null,
                }),
                P = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, tc.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: $ } = (0, tc.YY)(t ?? void 0),
                D = l || (0, tf.X)(L),
                O = null != t && $ && null == L,
                q = (0, e9.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, e9.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = a.useMemo(() => (0, th.ku)(r, m), [r, m]),
                {
                    frameSurface: z,
                    view: B,
                    appChannel: K,
                } = (0, th.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = B?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, tg.sY)(t, z, W);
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
                        n = U.map(th.BR),
                        l = !F && (0 === e.length || U.includes(te.U.MAIN));
                    for (let r of (0, tg.Mm)(t)) {
                        let t = (0, tg._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === te.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, td.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, e9.Qs)(p, G),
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
            supportsOverlay: s?.preview_supported_surfaces?.includes(e3.q7.OVERLAY) === !0,
            previewAppChannels: V,
            previewViews: X,
            initialSelection: C?.previewSelection,
            onSelectionChange: _,
        }),
        eN = e8(s);
    ((0, e6.x)(q, (e) => {
        ee.modes.includes(e) && ea(e);
    }),
        eG(q, () => {
            (I(!0), E(!0));
        }));
    let eE = ee.modes.includes("frame"),
        e_ = (0, c.bG)([e2.A], () => e2.A.isPaused(q), [q]),
        eM = (function (e) {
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
                                          surface: te.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === te.U.APP_CHANNEL && n.length > 1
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
                x = (0, c.bG)([tW.A], () => tW.A.isBuilderPreviewMobile()),
                v = eb.intl.string(x ? ev.default.tKGF0Q : ev.default.peqEOY),
                b = a.useCallback(() => (0, e1.GG)(!x), [x]),
                j = (0, c.bG)([tW.A], () => tW.A.isBuilderPreviewLandscape()),
                y = eb.intl.string(j ? ev.default.tunI2l : ev.default.DoNdjA),
                w = a.useCallback(() => (0, e1.Lw)(!j), [j]),
                k = (0, tg.jS)(t),
                A = o?.customId,
                C = a.useMemo(() => (0, tg.Op)(k, r, A), [k, r, A]),
                S = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, tg.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tK.A)(t?.preview_application_id ?? null, C),
                N = (0, tK.A)(t?.preview_application_id ?? null, tH.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, tH.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, tg.Mm)(E.applicationId))
                            (0, tH.x1)(e) && !e.data.proxyTicketRefreshing && tB.A.refreshProxyTicket(e.id);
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
            frameLaunchParams: eS,
            setMode: ea,
            setFrameSurface: ef,
            setAppChannel: ek,
            setView: eC,
        }),
        { previewSurface: eP, backgroundPreviewSurfaces: eR, previewFrame: eT } = eM,
        e$ = (0, v.A)(eT),
        eD = eE && !e_,
        eq = em(q),
        eF = e$.isPoppedOut ? ev.default.pmkK8i : e_ ? ev.default.Yet11p : null,
        e4 = null != eF;
    function e5(e) {
        return null == eF ? e : eb.intl.formatToPlainString(eF, { label: e });
    }
    let e7 = a.useCallback(() => I(!1), []),
        {
            designFeedbackActive: tt,
            designFeedbackToggleRef: tn,
            agentDrivingPreview: tl,
            designFeedbackLabel: tv,
            handleToggleDesignFeedback: tb,
        } = (function (e, t, n) {
            let { active: l } = U(e);
            a.useEffect(() => {
                null != e && l && !t && O(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, ez.Zv)(e),
                s = eb.intl.string(i ? ev.default.Sme0T0 : l ? ev.default.vn5Rzu : ev.default["cl/Jyl"]),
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
        })(q, eD && (!e$.isPoppedOut || eq), T),
        [tj] = a.useState(() => y.isPlatformEmbedded && (0, tG.qM)());
    a.useEffect(() => {
        null != q && eq && !eD && eo(q);
    }, [q, eq, eD]);
    let ty = a.useCallback(() => {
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
        tw = a.useCallback(
            (e) => {
                if (null != q) {
                    T();
                    for (let t of ((ej = { projectId: q, text: e }), ey)) t();
                }
            },
            [q, T],
        ),
        tk = a.useCallback(() => {
            null != q && eu(q);
        }, [q]),
        tA =
            e4 && !eq
                ? e5(eb.intl.string(ev.default["XWU+XF"]))
                : eb.intl.string(eq ? ev.default.tuQ5f3 : tl ? ev.default.agwlrD : ev.default["XWU+XF"]),
        tC = e4 ? e5(eb.intl.string(ev.default["cl/Jyl"])) : tv,
        tS = a.useCallback(() => {
            E((e) => !e && (I(!0), !0));
        }, []),
        tI = a.useCallback(() => E(!1), []),
        tN = a.useCallback(() => {
            null != q && (0, e1._j)(q);
        }, [q]),
        tE = a.useCallback(() => {
            null != q && (e_ ? (0, e1._j)(q) : (0, e1.di)(q, eT?.id));
        }, [q, e_, eT?.id]),
        t_ = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = eT?.id), (0, eO.Bn)(e), (0, td.r)(t), (0, e1.rO)(e)), w());
        }, [s, eT?.id, w]),
        tM =
            ((t = (0, ex.z)(s)),
            (l = a.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, ep.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, eh.A)({
                              title: eb.intl.formatToPlainString(ev.default["Gm+u1+"], { name: s.name }),
                              subtitle: eb.intl.string(ev.default.M7H3sJ),
                              confirmText: eb.intl.string(ev.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  R();
                                  try {
                                      await (0, eg.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, d.P0)({ text: (0, eg.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, R],
            )),
            { onExport: t, onImport: (r = (0, ep.yN)(l)).open, importInput: r.input }),
        tP = a.useCallback(async () => {
            null == q ||
                (await (async function (e, t) {
                    return (0, ti.Qq)(tr.Ay.getIntegrationStatus(e))
                        ? (await (0, ts.b)(e), tr.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, ta.vL)(e, t)) !== "failed";
                })(q, k)) ||
                (0, d.P0)({ text: eb.intl.string(ev.default.ThLkCA), variant: "critical" });
        }, [q, k]),
        tR = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, e3._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && i && t?.preview_ready === !0 && (0, ti.Qq)(t),
                u = (0, c.bG)([eO.Ay], () => null != l && eO.Ay.isPreviewBotReady(l), [l]),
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
            ? (0, e9.aN)(et, {
                  installScope: s?.install_scope ?? null,
                  previewReady: W,
                  integrationInstalled: z?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: tP, loading: B }
                : K && null == z
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        tT = (0, c.bG)([tr.Ay], () => null != q && tr.Ay.isProjectDeleting(q), [q]);
    a.useEffect(() => {
        ((null == s && u) || tT) && w();
    }, [s, u, tT, w]);
    let tL = (0, tY.A)(q, k, K || B),
        { publishOptions: t$, pendingChanges: tD } = tL,
        tq = (0, tX.A)(s),
        tF = a.useCallback(() => {
            null != s && (0, tZ.A)(s, k);
        }, [s, k]),
        tJ = "frame" === et && !e_ && (0, tH.x1)(eT) && (e$.isPoppedOut || e$.canPopout),
        t1 = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: L?.status === "restoring",
                    onRestoreVersion: (e, t) => D(e, t, !0),
                }),
                    (0, eH.mM)(async () => {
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
    (0, eW.z)(q, t1);
    let t2 = null == s || J ? void 0 : () => (0, tQ.A)(s.id, { guildId: k, isPreview: !0 }),
        t3 = ee.modes.includes("widget") && "available" === ee.profileState ? eI : null,
        t4 = null == s ? null : (0, i.jsx)(pu, { project: s, button: tL }),
        t5 = eb.intl.string(ev.default.FzfmQ8),
        t7 = eb.intl.string(ev.default.xjJAQm),
        t8 = (0, i.jsx)(pd, {
            title: s?.name ?? eb.intl.string(ev.default.G1WwgK),
            project: s,
            onOpenProjectSettings: t2,
            draft: tD,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: pa.FO,
                          children: [
                              (0, i.jsx)(eL, { projectId: s.id, guildId: k }),
                              null != t2
                                  ? (0, i.jsx)(b.A.Icon, {
                                        icon: f.SettingsIcon,
                                        tooltip: t5,
                                        "aria-label": t5,
                                        onClick: t2,
                                    })
                                  : null,
                              (0, i.jsx)(gA, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, tr.PV)(s),
                                  onExport: tM.onExport,
                                  onHistory: t1,
                                  onConnectTool: P ? () => (0, eK.A)(s.id) : void 0,
                                  onToggleDebug: M ? tS : void 0,
                                  debugOpen: N,
                                  onRemix: tq && (0, tr.H_)(s) ? tF : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: pa.Cl,
                                  children: [(0, i.jsx)(t0, { projectId: s.id }), t4],
                              }),
                              S || J
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: pa.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(b.A.Icon, {
                                                icon: m.PanelOpenIcon,
                                                tooltip: t7,
                                                "aria-label": t7,
                                                onClick: R,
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
                    ? { mode: e, surface: te.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(et, es, ew, eA),
        ne = eE
            ? tj
                ? (0, i.jsx)(b.A.Icon, {
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tA,
                      "aria-label": tA,
                      role: "switch",
                      "aria-checked": eq,
                      selected: eq,
                      disabled: (e4 || tl) && !eq,
                      onClick: eq ? tk : ty,
                  })
                : (0, i.jsx)(b.A.Icon, {
                      ref: tn,
                      icon: h.ExperimentalDirectSelectIcon,
                      tooltip: tC,
                      "aria-label": tC,
                      role: "switch",
                      "aria-checked": tt,
                      selected: tt,
                      disabled: e4 || tl,
                      onClick: tb,
                  })
            : null,
        nt =
            null != s && (null == Y ? Z : "nothing_built" !== Y)
                ? (0, i.jsx)(g1, {
                      solid: P,
                      editToggle: ne,
                      project: s,
                      toolbar: eM,
                      activeMode: et,
                      activeTarget: t9,
                      onCloseApp: t_,
                      onAdd: tw,
                      widgetRefreshApplicationId: t3,
                      previewPaused: e_,
                      onTogglePreviewPaused: tE,
                      onTogglePopout: tJ ? (e$.isPoppedOut ? e$.popIn : e$.popOut) : void 0,
                      poppedOut: e$.isPoppedOut,
                      agentDrivingPreview: tl,
                      previewControlsBlocked: e4,
                      blockedPreviewControlLabel: e5,
                      previewPanelId: t6,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(pa.nj, pf.T),
        children: [
            tM.importInput,
            (0, i.jsx)("main", {
                className: pa.JX,
                children: G
                    ? (0, i.jsx)("div", {
                          className: pa.j5,
                          children: (0, i.jsx)("div", {
                              className: pa.sD,
                              children: (0, i.jsx)(g.D, {
                                  variant: "heading-lg/semibold",
                                  children: eb.intl.string(ev.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: pa.j5,
                            children: [
                                t8,
                                (0, i.jsxs)("div", {
                                    className: pa.sD,
                                    children: [
                                        (0, i.jsx)(g.D, {
                                            variant: "heading-lg/semibold",
                                            children: eb.intl.string(ev.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(p.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: eb.intl.string(ev.default.fINulo),
                                        }),
                                        (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: eb.intl.string(ev.default["WFJ/vb"]),
                                            onClick: () => (0, tU.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : J
                        ? (0, i.jsxs)("div", {
                              className: pa.j5,
                              children: [
                                  t8,
                                  (0, i.jsx)("div", {
                                      className: pa.sD,
                                      children: (0, i.jsx)(g.D, {
                                          variant: "heading-lg/semibold",
                                          children: eb.intl.string(ev.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(ta.bI.Provider, {
                              value: t$,
                              children: (0, i.jsx)(
                                  go,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tn,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: eP,
                                      frameLaunchParams: eS,
                                      backgroundPreviewSurfaces: eR,
                                      header: t8,
                                      controlBar: nt,
                                      solidToolbar: P,
                                      previewPanelId: null == nt ? void 0 : t6,
                                      previewPanelLabelledBy: null == nt || null == t9 ? void 0 : tO(t6, t9),
                                      chatOpen: S,
                                      onCloseChat: e7,
                                      debugOpen: M && N,
                                      onCloseDebug: tI,
                                      onRestoreVersion: D,
                                      onImportProject: (0, tr.PV)(s) ? tM.onImport : void 0,
                                      restoreState: L,
                                      previewReady: W,
                                      previewGate: tR,
                                      availability: ee,
                                      activeMode: et,
                                      widgetApplicationId: eI,
                                      overlayWidgetSize: eN,
                                      previewPaused: e_,
                                      onResumePreview: tN,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
