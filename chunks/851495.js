n.d(t, { A: () => gJ });
var l,
    r,
    i = n(477900),
    a = n(582128),
    s = n.t(a, 2),
    u = n(503698),
    o = n.n(u),
    c = n(855986),
    d = n(858899),
    f = n(866665),
    m = n(43990),
    h = n(625903),
    g = n(259730),
    p = n(604525),
    x = n(534514),
    v = n(834730),
    b = n(289873),
    j = n(646973),
    y = n(742589),
    w = n(287809),
    k = n(723702),
    A = n(839214);
n(321073);
let S = Object.freeze({ x: 0.5, y: 0.5 });
function C(e) {
    return "" !== e.trim();
}
function I(e) {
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
function N(e) {
    let { kind: t, name: n } = I(e);
    return [t, n].filter((e) => "" !== e).join(" ");
}
function E(e) {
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
let _ = "[conjure:selected] ",
    M = " \u2014 ";
function P(e) {
    if (!e.startsWith(_)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(_.length),
        i = r.indexOf(M),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
let R = Object.freeze({ active: !1, annotations: Object.freeze([]), context: null }),
    T = new Map(),
    L = new Set();
function $(e) {
    return T.get(e) ?? R;
}
function D(e, t) {
    for (let n of (t.active || 0 !== t.annotations.length ? T.set(e, t) : T.delete(e), [...L]))
        try {
            n();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function O(e) {
    let t = $(e);
    t.active || D(e, { ...t, active: !0 });
}
function q(e) {
    let t = $(e);
    t.active && D(e, { ...t, active: !1 });
}
function F(e) {
    T.has(e) && D(e, R);
}
function G(e, t) {
    let n = $(e);
    n.active && D(e, { ...n, context: t });
}
function U(e, t) {
    return null != t && e.authorId === t;
}
function z(e) {
    return (
        L.add(e),
        () => {
            L.delete(e);
        }
    );
}
function B(e) {
    let t = a.useCallback(() => (null == e ? R : $(e)), [e]);
    return a.useSyncExternalStore(z, t, t);
}
(n(134528), n(947204));
let K = { past: [], present: [], future: [] };
function W(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function H(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function V(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => H(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: H(e.from, t, n), to: H(e.to, t, n) };
        case "text":
            return { ...e, at: H(e.at, t, n) };
    }
}
function X(e) {
    return e.some((e) => "erase" !== e.kind);
}
function Y(e, t) {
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
function Z(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function Q(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function J(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => Q(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = Q(e.from, t),
                l = Q(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = Q(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function ee(e) {
    return X(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let et = [3, 6, 12],
    en = [10, 20, 40],
    el = new Map(),
    er = (0, A.D)(() => ({ byProject: {} })),
    ei = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: K,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function ea(e) {
    return er.getState().byProject[e] ?? null;
}
function es(e, t) {
    let n = ea(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = er.getState();
    er.setState({ byProject: { ...r, [e]: l } });
}
function eu(e, t) {
    null == t ? el.delete(e) : el.set(e, t);
}
function eo(e) {
    return el.get(e)?.() ?? Promise.resolve(null);
}
function ec(e) {
    let t = ea(e);
    if (null != t) {
        if (!ee(t)) return void ed(e);
        (t.active && es(e, (t) => ({ ...t, active: !1, keptStill: eo(e) })), F(e));
    }
}
function ed(e) {
    if (null == ea(e)) return;
    let { [e]: t, ...n } = er.getState().byProject;
    (er.setState({ byProject: n }), F(e));
}
function ef(e, t) {
    null != ea(e) &&
        (es(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? O(e) : q(e));
}
function em(e, t) {
    es(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return W(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return W(
                        e,
                        e.present.map((e) => (e.id === t.id ? V(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : W(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : W(e, []);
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
function eh(e) {
    es(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function eg(e) {
    return er.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var ep = n(314116),
    ex = n(949757),
    ev = n(800202),
    eb = n(258576),
    ej = n(792996);
let ey = null,
    ew = new Set();
function ek(e) {
    return (
        ew.add(e),
        () => {
            ew.delete(e);
        }
    );
}
var eA = n(540665);
let eS = new Set(),
    eC = null;
function eI(e, t) {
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
                eS.add(t),
                () => {
                    eS.delete(t);
                }
            );
        }, [e]));
}
var eN = n(400421),
    eE = n(573083),
    e_ = n(971079),
    eM = n(61577),
    eP = n(686507),
    eR = n(192308),
    eT = n(128761),
    eL = n(503922),
    e$ = n(967008),
    eD = n(777847),
    eO = n(227007),
    eq = n(398773),
    eF = n(735769),
    eG = n(513845),
    eU = n(802905),
    ez = n(951178);
let eB = { width: 320, height: 240 };
function eK(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eB;
}
function eW(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eH(e) {
    return eK(e?.preview_overlay_widget ?? null);
}
var eV = n(855859),
    eX = n(238490),
    eY = n(991690);
function eZ(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var eQ = n(696645);
function eJ(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e0 = n(260498),
    e1 = n(814662),
    e2 = n(738604),
    e3 = n(378749),
    e4 = n(598748),
    e5 = n(294323),
    e7 = n(627363),
    e6 = n(457827),
    e8 = n(25451),
    e9 = n(46653),
    te = n(373677),
    tt = n(754027);
let tn = [],
    tl = [];
var tr = n(52724),
    ti = n(939249),
    ta = n(165862),
    ts = n(477782),
    tu = n(265872),
    to = n(408278),
    tc = n(499373),
    td = n(323384),
    tf = n(983851),
    tm = n(794083),
    th = n(861004),
    tg = n(687966),
    tp = n(430392);
let tx = { [eY.U.APP_CHANNEL]: td.AppsIcon, [eY.U.VOICE_CHANNEL]: tf.VoiceNormalIcon, [eY.U.MAIN]: tm.ActivitiesIcon };
function tv(e) {
    switch (e.mode) {
        case "frame":
            return tx[e.surface];
        case "widget":
            return th.UserSquareIcon;
        case "overlay":
            return tg.GameControllerIcon;
        case "bot":
            return tp.RobotIcon;
    }
}
var tb = n(989171);
let tj = [
    {
        id: "app-channel",
        icon: tv({ mode: "frame", surface: eY.U.APP_CHANNEL }),
        label: eb.default.giV2I7,
        prompt: eb.default.cmSEup,
    },
    { id: "bot", icon: tv({ mode: "bot" }), label: eb.default.hPEQqZ, prompt: eb.default.we48he },
    { id: "profile-widget", icon: tv({ mode: "widget" }), label: eb.default.UZRBAV, prompt: eb.default.fQjSfg },
    { id: "overlay-widget", icon: tv({ mode: "overlay" }), label: eb.default.SvQFfA, prompt: eb.default["2mTz98"] },
];
function ty(e) {
    let { onAdd: t, panelId: n, onCloseMenu: l } = e;
    return (0, i.jsx)(ta.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": ej.intl.string(eb.default.h2z6Lc),
        onClose: l,
        onSelect: l,
        children: (0, i.jsx)(ts.rX, {
            children: tj.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    ts.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: ej.intl.string(r),
                        action: () => t(`${ej.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function tw(e) {
    let t = a.useRef(null),
        n = ej.intl.string(eb.default.h2z6Lc);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tu.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(ty, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tb.W,
                children: (0, i.jsx)(f.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(to.K, {
                        icon: tc.PlusMediumIcon,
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
var tk = n(388155);
function tA(e, t) {
    return `${e}-tab-${eJ(t).replace(/\s+/g, "-")}`;
}
function tS(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tC(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: u } = e,
        c = null == n ? null : eJ(n),
        d = t.some((e) => eJ(e) === c) ? c : t.length > 0 ? eJ(t[0]) : null,
        f = a.useRef(null),
        m = a.useRef(null),
        h = a.useRef(null);
    a.useEffect(() => {
        let e = f.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [f]);
    let g = (function (e, t) {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tk.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(f, t);
    async function p(e) {
        let t,
            n = m.current;
        if (null == n) return;
        let l = (0, tr.C)({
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
    function x(e) {
        let t = f.current,
            n = e.currentTarget.closest(`.${tk.Mf}`);
        null != t && null != n && tS(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = f.current,
                t = h.current;
            null != e && null != t && tS(e, t);
        }, [c]),
        (0, i.jsxs)("div", {
            className: tk.Os,
            children: [
                (0, i.jsx)("div", {
                    ref: f,
                    className: o()(tk.vR, { [tk.e$]: g.left, [tk.Rh]: g.right }),
                    children: (0, i.jsx)("div", {
                        ref: m,
                        className: tk.gj,
                        role: "tablist",
                        "aria-label": ej.intl.string(eb.default.I2ucou),
                        children: t.map((e) => {
                            let t = eJ(e),
                                n = t === c,
                                a = (function (e, t) {
                                    if ("bot" === e.mode) return ej.intl.string(eb.default.gThNz6);
                                    if ("frame" === e.mode && null != e.view) return e.view.name;
                                    if ("frame" === e.mode && e.surface === eY.U.APP_CHANNEL) {
                                        let n = e.appChannel ?? eZ(t);
                                        if ("" !== n) return `#${n}`;
                                    }
                                    switch (e.mode) {
                                        case "frame":
                                            if (null != e.view) return e.view.name;
                                            return null == e.appChannel
                                                ? (0, eQ.X)(e.surface)
                                                : ej.intl.formatToPlainString(eb.default["6xVl+N"], {
                                                      surface: (0, eQ.X)(e.surface),
                                                      channel: e.appChannel,
                                                  });
                                        case "widget":
                                            return ej.intl.string(eb.default.y5GiL1);
                                        case "overlay":
                                            return ej.intl.string(eb.default["2940LX"]);
                                        case "bot":
                                            return ej.intl.string(eb.default.tjpaGN);
                                    }
                                })(e, l),
                                s = tv(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? h : void 0,
                                    className: o()(tk.Mf, { [tk.yR]: n }),
                                    children: (0, i.jsxs)(ti.D, {
                                        id: tA(u, e),
                                        className: tk.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? u : void 0,
                                        tabIndex: t === d ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: p,
                                        onFocus: x,
                                        children: [
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: tk.Ll }),
                                            (0, i.jsx)(v.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tk.Gn,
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
                (0, i.jsx)(tw, { onAdd: s, panelId: u }),
            ],
        })
    );
}
var tI = n(27184),
    tN = n(233470),
    tE = n(153207),
    t_ = n(625180),
    tM = n(672929),
    tP = n(111534),
    tR = n(165610),
    tT = n(485104),
    tL = n(141299);
async function t$(e, t) {
    let n = (0, e1.Zu)(await (0, tN.rj)(e, t)),
        l = new Set(null == n ? [] : (0, e1.PR)(n)),
        r = (0, e1.PR)(t).filter((e) => !l.has(e));
    if (0 === r.length) return;
    let i = tT.A.getPrompt(e);
    null != i && (0, tL.aS)(e)
        ? (0, tL.xy)(e, i.id, "added", r)
        : (0, eA.dv)(e, ej.intl.formatToPlainString(eb.default.vdTDw0, { permissions: r.join(", ") }));
}
var tD = n(789645),
    tO = n(286630);
function tq(e) {
    let { reason: t, permissions: n = [], loading: l, onAddBot: r, onDismiss: a } = e,
        s = n.length > 0,
        u = ej.intl.string(s ? eb.default.cSQsHm : eb.default.sRzJdk),
        o = ej.intl.string(eb.default.fTN8Xq);
    return (0, i.jsxs)("section", {
        className: tO.v,
        "aria-label": u,
        children: [
            (0, i.jsxs)("div", {
                className: tO.P,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: u }),
                    "" !== t &&
                        (0, i.jsx)(v.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            tag: "span",
                            children: ej.intl.formatToPlainString(s ? eb.default["y++jD4"] : eb.default.cbU1iq, {
                                reason: t,
                            }),
                        }),
                    s &&
                        (0, i.jsx)(v.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            tag: "span",
                            children: n.join(", "),
                        }),
                ],
            }),
            (0, i.jsx)(m.$, {
                variant: "primary",
                size: "sm",
                text: ej.intl.string(s ? eb.default.MPmoqj : eb.default.RGeB11),
                onClick: r,
                loading: l,
            }),
            (0, i.jsx)(f.m, {
                text: o,
                asContainer: !0,
                children: (0, i.jsx)(to.K, {
                    "aria-label": o,
                    icon: tD.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: a,
                    disabled: l,
                }),
            }),
        ],
    });
}
var tF = n(530165),
    tG = n(722701),
    tU = n(962998),
    tz = n(585412),
    tB = n(533835),
    tK = n(442433),
    tW = n(167483),
    tH = n(719593),
    tV = n(95264),
    tX = n(616334),
    tY = n(811587);
function tZ(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [e0.Ay, tG.A],
            () => {
                let e = e0.Ay.getProject(t),
                    n = tG.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, e0.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tY.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(tu.Q, {
              targetElementRef: r,
              position: "bottom",
              align: "right",
              ignoreModalClicks: !0,
              renderPopout: async () => {
                  let { default: e } = await Promise.all([
                      n.e(322479),
                      n.e(155326),
                      n.e(167867),
                      n.e(921799),
                      n.e(909915),
                      n.e(751977),
                  ]).then(n.bind(n, 159312));
                  return () => (0, i.jsx)(e, { projectId: t });
              },
              children: (e) =>
                  (0, i.jsx)(m.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: ej.intl.string(ej.t.RDE0Sc),
                  }),
          })
        : null;
}
var tQ = n(450030),
    tJ = n(812771),
    t0 = n(58736),
    t1 = n(743898),
    t2 = n(333007),
    t3 = n(621466),
    t4 = n(775121),
    t5 = n(989145),
    t7 = n(81369),
    t6 = n(826745),
    t8 = n(34595),
    t9 = n(470779);
function ne(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: s,
            onChange: u,
            onSubmit: c,
            onDismiss: d,
            canSubmit: m,
            closing: h,
            onUploadFile: g,
            anchor: p = "chip",
            allowAttachments: x = !0,
            placeholder: v,
            label: b,
        } = e,
        {
            drafts: j,
            addFiles: y,
            pasteFiles: w,
            removeDraft: k,
            settled: A,
            takeRefs: S,
        } = (0, t8.FM)({ projectId: t, surface: "design", onUploadFile: g }),
        C = a.useRef(null),
        I = (m || j.length > 0) && A && !h,
        N = a.useCallback(() => {
            if (!I) return;
            let e = S();
            c(e.length > 0 ? e : void 0);
        }, [I, S, c]),
        [E, _] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => _(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let M = a.useRef(null),
        [P, R] = a.useState(null);
    a.useLayoutEffect(() => {
        let e = M.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => R({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let T = P?.height ?? 44,
        L = l.left + 8,
        $ = l.top + 8,
        D = Math.max(n.x, L),
        O = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, $), Math.max($, l.top + l.height - T - 8));
    return (0, i.jsxs)("div", {
        ref: M,
        className: o()(t9.M0, { [t9.ho]: E && !h, [t9.ET]: h }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            x
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)("input", {
                              ref: C,
                              type: "file",
                              multiple: !0,
                              className: t9.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (y(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(f.m, {
                              position: "bottom",
                              text: ej.intl.string(eb.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: t9.tY,
                                  onClick: () => C.current?.click(),
                                  "aria-label": ej.intl.string(eb.default.lgvqSB),
                                  children: (0, i.jsx)(t7.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t9.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(t6.y, {
                autoFocus: !0,
                rows: 1,
                className: t9.hF,
                value: s,
                placeholder: v ?? ("" === r ? ej.intl.string(eb.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": b ?? ej.intl.string(eb.default.KCYqWL),
                onChange: (e) => u(e.target.value),
                onPaste: h || !x ? void 0 : w,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), d());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), N());
                },
            }),
            j.length > 0
                ? (0, i.jsx)("div", {
                      className: t9.ZO,
                      children: j.map((e) => (0, i.jsx)(t8.Nl, { draft: e, onRemove: k }, e.localId)),
                  })
                : null,
        ],
    });
}
function nt(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nn(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function nl(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? nt(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = nt(e());
                l((e) => (nn(e, t) ? e : t));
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
var nr = n(876798),
    ni = n(48507),
    na = n(193885),
    ns = n(744898),
    nu = n(803656),
    no = n(241326),
    nc = n(972213),
    nd = n(646514);
function nf(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nm(e, t, n) {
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
let nh = nm("red", nf(nd.A.unsafe_rawColors.RED_400), () => ej.intl.string(eb.default.tvXfjt)),
    ng = [
        nh,
        nm("yellow", nf(nd.A.unsafe_rawColors.YELLOW_300), () => ej.intl.string(eb.default.FYuaJ1)),
        nm("green", nf(nd.A.unsafe_rawColors.GREEN_360), () => ej.intl.string(eb.default["Vv+paS"])),
        nm("blue", nf(nd.A.unsafe_rawColors.BLUE_345), () => ej.intl.string(eb.default.k9b1QJ)),
        nm("white", nf(nd.A.unsafe_rawColors.WHITE), () => ej.intl.string(eb.default["1sOXwH"])),
    ];
function np(e) {
    return ng.find((t) => t.id === e) ?? nh;
}
var nx = n(39416);
function nv(e) {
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
function nb(e) {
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
            d: "M14.5 4.5 20 10l-8.5 8.5H7L4 15.5a1.5 1.5 0 0 1 0-2.1L14.5 4.5ZM9.5 9.5l5.5 5.5M7 18.5h13",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinejoin: "round",
        }),
    });
}
function ny(e) {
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
let nw = et.map((e) => ny(Math.min(16, e + 3))),
    nk = en.map((e) => ny(Math.min(16, e / 2.5))),
    nA = [eb.default.jZtZUr, eb.default.cTQdD0, eb.default.J3ucEg],
    nS = {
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
            label: () => ej.intl.string(eb.default.oIZQbm),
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
            label: () => ej.intl.string(eb.default.ARNVr7),
        },
    };
function nC(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(f.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nx.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(nr.k, {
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
    return (0, i.jsx)(f.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(to.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nN(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nx.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: nx.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nE(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = np(n.colorId),
        h = nS[o],
        g = ej.intl.string(eb.default.hUm825),
        p = ej.intl.string(eb.default.n5IA3a),
        x = ej.intl.string(eb.default.r5dX6t),
        v = ej.intl.string(eb.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nx.t$,
        children: [
            (0, i.jsx)("div", {
                className: nx.NT,
                children: (0, i.jsx)(nC, {
                    icon: nb,
                    label: ej.intl.string(eb.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ef(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nx.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ej.intl.string(eb.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nC, {
                        icon: nv,
                        label: ej.intl.string(eb.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ef(t, "move"),
                    }),
                    (0, i.jsx)(nC, {
                        icon: ni.LettersIcon,
                        label: ej.intl.string(eb.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ef(t, "text"),
                    }),
                    (0, i.jsx)(nN, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nC, {
                                icon: na.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ef(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nw.map((n, l) =>
                                (0, i.jsx)(
                                    nC,
                                    {
                                        icon: n,
                                        label: ej.intl.string(nA[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (es(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), q(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nN, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nC, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ef(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nS).map((n) =>
                                (0, i.jsx)(
                                    nC,
                                    {
                                        icon: nS[n].icon,
                                        label: nS[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ef(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nN, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nC, {
                                icon: nj,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ef(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nk.map((n, l) =>
                                (0, i.jsx)(
                                    nC,
                                    {
                                        icon: n,
                                        label: ej.intl.string(nA[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (es(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), q(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nN, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nI, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            ng.map((n) =>
                                (0, i.jsx)(
                                    nC,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                es(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)("div", { className: nx.Gz, role: "separator" }),
                    (0, i.jsx)(nI, {
                        icon: ns.UndoIcon,
                        label: ej.intl.string((0, k.cX)() ? eb.default["j/XmBQ"] : eb.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nI, {
                        icon: nu.RedoIcon,
                        label: ej.intl.string((0, k.cX)() ? eb.default.C7jhpn : eb.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nI, {
                        icon: no.TrashIcon,
                        label: ej.intl.string(eb.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nx.Gz, role: "separator" }),
                    (0, i.jsx)(nI, { icon: nc.XLargeIcon, label: ej.intl.string(eb.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let n_ = nd.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nM = nd.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nP = nd.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nR(e, t, n) {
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
                    (e.strokeStyle = nP),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nT(e) {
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
let nL = { dx: 0, dy: 0 },
    n$ = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nD = 1;
function nO(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = er.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = B(s),
        c = (0, eR.Rv)(),
        [d, f] = a.useState(!1);
    a.useEffect(() => {
        if (null != s)
            return () => {
                ea(s)?.active === !0 && ed(s);
            };
    }, [s]);
    let m = u?.active === !0 && "pick" === u.tool;
    a.useEffect(() => {
        null != s && m && !o && O(s);
    }, [s, m, o]);
    let h = a.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tI.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, t2.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tI.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (eu(s, h), () => eu(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nq, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function nq(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = nl(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nL),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = np(n.colorId),
        A = "pick" !== y,
        S = "marker" === n.tool ? et[n.markerSize] : "eraser" === n.tool ? en[n.eraserSize] : null,
        C = "eraser" === y ? null : k.value,
        I = a.useMemo(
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
                                  i(n, `fill="none" stroke="${nM}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${n_}" stroke-width="2"`),
                                  i(3, `fill="${t ?? n_}" stroke="${nM}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(S, C),
            [S, C],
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
            a = null == i ? w.present : w.present.map((e) => (e.id === i.id ? V(e, h.dx, h.dy) : e)),
            u = v.current;
        nR(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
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
                id: `mark-${nD++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (Y(n, s) && em(t, { type: "commit", shape: n }), o(null), eh(t));
        }, [t, k, s]),
        R = a.useCallback(() => {
            ((j.current = null), o(null), eh(t));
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
                            l = null == N ? null : J(N, s),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = Q(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => Q(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (Z(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = Q(e.from, n),
                                                                  r = Q(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => Z(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = Q(e.from, n),
                                                                  r = Q(e.to, n),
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
                                                              let t = J(e, n);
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
                        if (!X(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nD++}`,
                                kind: "erase",
                                width: en[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nD++}`,
                                kind: "marker",
                                color: k.value,
                                width: et[n.markerSize] / s.width,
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
                ((b.current = null), g(nL), em(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && Y(n, s) ? (em(t, { type: "commit", shape: n }), eh(t)) : _());
        }, [t, s, h, _]),
        D = a.useCallback(() => ec(t), [t]),
        O = a.useCallback(() => em(t, { type: "undo" }), [t]),
        q = a.useCallback(() => em(t, { type: "redo" }), [t]),
        F = a.useCallback(() => em(t, { type: "clear" }), [t]),
        G = a.useRef({ tool: y, selected: N, exit: D, undo: O, redo: q });
    if (
        (a.useLayoutEffect(() => {
            G.current = { tool: y, selected: N, exit: D, undo: O, redo: q };
        }),
        a.useEffect(() => {
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t3.Cw)((0, t3.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), em(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = n$[s];
                null != u && (e.preventDefault(), ef(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (t4.A.disable(), () => t4.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let U = Math.max(8, s.left - c - 8),
        z = null == N ? null : J(null == b.current ? N : V(N, h.dx, h.dy), s);
    return (0, t2.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nx.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nx.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: nx.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": ej.intl.string(eb.default["qlgN+X"]),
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
                                  className: nx.r1,
                                  style: { left: z.x, top: z.y, width: z.width, height: z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nx.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nx.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nx.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nx.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(ne, {
                          projectId: t,
                          anchor: "point",
                          at: { x: s.left + u.at.x * s.width, y: s.top + u.at.y * s.height },
                          bounds: s,
                          kind: "",
                          placeholder: ej.intl.string(eb.default["8gX1lw"]),
                          label: ej.intl.string(eb.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: u.value,
                          onChange: (e) => o((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, t5.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nx.ej,
                    style: { left: U, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nE, { projectId: t, state: n, onExit: D, onUndo: O, onRedo: q, onClear: F }),
                }),
            ],
        }),
        document.body,
    );
}
var nF = n(308081),
    nG = n(516521),
    nU = n(683071),
    nz = n(65593),
    nB = n(218394),
    nK = n(115982),
    nW = n(886540);
function nH(e) {
    return !(0, nW.BL)(e) && !0 !== e.stopRequested;
}
var nV = n(104317),
    nX = n(643278),
    nY = n(566424),
    nZ = n(683063),
    nQ = n(140735),
    nJ = n(847374),
    n0 = n(320448),
    n1 = n(138212);
function n2(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, ...s } = e;
    return (0, i.jsxs)("section", {
        className: o()(n1.Nr, r),
        ...s,
        children: [
            (0, i.jsxs)("header", {
                className: o()(n1.wx, null != n && n1.o5, a),
                children: [
                    (0, i.jsx)(v.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                    n,
                ],
            }),
            l,
        ],
    });
}
var n3 = n(148590);
function n4(e) {
    let { children: t } = e;
    return (0, i.jsx)(v.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function n5(e) {
    let {
            title: t,
            meta: n,
            superseded: l = !1,
            showLabel: r,
            hideLabel: s,
            bodyClassName: u,
            beforeBody: c,
            children: d,
            ...f
        } = e,
        m = a.useId(),
        [h, g] = a.useState(!l),
        [p, x] = a.useState(l);
    p !== l && (x(l), g(!l));
    let v = a.useCallback(() => g((e) => !e), []),
        b = h ? nJ.ChevronSmallDownIcon : n0.ChevronSmallRightIcon,
        j = null != n || l;
    return (0, i.jsxs)(n2, {
        ...f,
        title: t,
        trailing: j
            ? (0, i.jsxs)("span", {
                  className: n3.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(ti.D, {
                                className: n3.L$,
                                onClick: v,
                                "aria-expanded": h,
                                "aria-controls": m,
                                "aria-label": h ? s : r,
                                children: (0, i.jsx)(b, { size: "xs", color: "currentColor" }),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: h ? void 0 : n3.RG,
        "data-superseded": l ? "true" : void 0,
        children: [c, (0, i.jsx)("div", { id: m, className: o()(n3.rf, u), hidden: !h, children: d })],
    });
}
var n7 = n(883646);
let n6 = [];
function n8(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: o()(n7.xL, {
            [n7.Vb]: "in_progress" === t,
            [n7.cT]: "completed" === t,
            [n7.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return ej.intl.string(eb.default.KvBdun);
                case "in_progress":
                    return ej.intl.string(eb.default["m5G9+S"]);
                case "unfinished":
                    return ej.intl.string(eb.default.lRpwhD);
                default:
                    return ej.intl.string(eb.default.sPGeWi);
            }
        })(t),
        children: [
            (0, i.jsx)(b.y, {
                type: b.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: n7.Qd,
                itemClassName: n7.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: n7.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: n7.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function n9(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : n6), [n, t]),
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
        className: n7.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    nZ.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: n7.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, i.jsx)(s, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            p > 0
                ? (0, i.jsx)(v.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: n7.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function le(e) {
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
            ((t = (r ?? n6).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? n6),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: n7.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: o()(n7.AS, { [n7.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(n8, { status: n }),
                            (0, i.jsx)(v.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: n7.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: n7.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(n9, { agents: c.get(e.id) ?? n6, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: n7.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(n8, { status: "pending" }),
                          (0, i.jsx)(v.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: n7.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: n7.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function lt(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ej.intl.formatToPlainString(eb.default["P/I+JW"], { completed: u, total: o }),
        d = ej.intl.formatToPlainString(eb.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(n5, {
        title: ej.intl.string(eb.default.RtzECX),
        meta: (0, i.jsx)(n4, { children: c }),
        superseded: s,
        showLabel: ej.intl.string(eb.default.RKyN9q),
        hideLabel: ej.intl.string(eb.default.xydHoj),
        className: n7.Nr,
        bodyClassName: n7.rf,
        beforeBody: r && !s ? (0, i.jsx)(nQ.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(le, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var ln = n(308665),
    ll = n(59678),
    lr = n(903847);
function li(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: s, agents: u, onJumpToActivity: c } = e,
        d = null != n,
        [m, h] = a.useState(n ?? "top"),
        [g, p] = a.useState(d),
        [x, v] = a.useState(!1),
        [b, j] = a.useState(!1),
        [y, w] = a.useState(d);
    (y !== d && (w(d), null != n ? (h(n), p(!0)) : (v(!1), j(!1))),
        a.useEffect(() => {
            if (d || !g) return;
            let e = setTimeout(() => p(!1), 150);
            return () => clearTimeout(e);
        }, [d, g]),
        a.useEffect(() => {
            if (!g || !d) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => v(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [g, d]));
    let [k, A] = a.useState(!1),
        [S, C] = a.useState(!1),
        [I, N] = a.useState(b);
    (I !== b && (N(b), b ? A(!0) : C(!1)),
        a.useEffect(() => {
            if (b || !k) return;
            let e = setTimeout(() => A(!1), 150);
            return () => clearTimeout(e);
        }, [b, k]),
        a.useEffect(() => {
            if (!k || !b) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => C(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [k, b]));
    let E = null != l && l.length > 0,
        _ = a.useCallback(() => j((e) => !e), []);
    return g
        ? (0, i.jsxs)("div", {
              className: lr.qd,
              "data-placement": m,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: o()(lr.vK, { [lr.ho]: x && d, [lr.ET]: !d }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: o()(lr.Rk, ll.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nY.A, {
                                        glyph: (0, i.jsx)(ln.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(ti.D, {
                                    className: lr.pZ,
                                    onClick: c,
                                    "aria-label": ej.intl.string(eb.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(lr.Rk, ll.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nY.A, {
                                            glyph: (0, i.jsx)(ln.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          E
                              ? (0, i.jsx)(f.m, {
                                    text: ej.intl.string(eb.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(ti.D, {
                                        className: lr.BO,
                                        onClick: _,
                                        "aria-expanded": b,
                                        "aria-label": ej.intl.string(eb.default.RtzECX),
                                        children: (0, i.jsx)(nX.ClipboardListIcon, {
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
                  k && E
                      ? (0, i.jsx)("div", {
                            className: o()(lr.vB, { [lr.pg]: b && S, [lr.ui]: !b }),
                            children: (0, i.jsx)(lt, {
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
let la = new Map(),
    ls = (0, A.D)(() => ({ byMessageKey: {} }));
function lu(e, t) {
    let { [e]: n, ...l } = ls.getState().byMessageKey;
    ls.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var lo = n(195880),
    lc = n(287111),
    ld = n(16619);
function lf(e) {
    let t = (0, ld.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lm = n(337232),
    lh = n(890497),
    lg = n(103557),
    lp = n(29073),
    lx = n(590077);
function lv(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        u = (function (e, t, n, l, r) {
            let i = lf(e),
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
                S = d.trim(),
                C = n && !m && (k.length > 0 ? "" !== S : o.length > 0),
                I = a.useCallback(
                    (t) => {
                        b.current ||
                            ((b.current = !0),
                            h(!0),
                            null != r
                                ? r(t.map((e) => e.target))
                                : (0, lc.RQ)(
                                      e,
                                      (function (e) {
                                          let t = new Map();
                                          for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                          return Array.from(t, (e) => {
                                              let [t, n] = e,
                                                  l = n
                                                      .map((e) =>
                                                          ej.intl.formatToPlainString(eb.default.tcDZw9, {
                                                              name: e.name,
                                                              projectId: e.projectId,
                                                          }),
                                                      )
                                                      .join(", "),
                                                  r = ej.intl.formatToPlainString(eb.default.jZlNst, { targets: l });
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
                    if (!C) return;
                    if (0 === k.length) return void I(o);
                    (h(!0), p(!1));
                    let l =
                        ((t = e0.Ay.getProject(e)?.name ?? e),
                        (n = ej.intl.formatToPlainString(eb.default.ScoZLp, { name: t, projectId: e })),
                        `${S}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, lo.m)() }), x.current.set(e.projectId, t)),
                                (0, lm.s)(e.projectId, l, t.nonce)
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
                canSubmit: C,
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
        className: o()(lp.nd, lp.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: lp.wx,
                children: [
                    (0, i.jsx)(v.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lp.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(to.K, {
                        icon: tD.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": ej.intl.string(eb.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: lx.r,
                children: [
                    0 === c.length
                        ? (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.TbbzW5),
                          })
                        : (0, i.jsx)(lh.Z, {
                              label: ej.intl.string(eb.default["29gr8j"]),
                              placeholder: ej.intl.string(eb.default.twlOb6),
                              options: c,
                              selectionMode: "multiple",
                              wrapTags: !0,
                              value: [...u.targetIds],
                              onSelectionChange: u.setTargetIds,
                              disabled: u.sending,
                              maxOptionsVisible: 4,
                              fullWidth: !0,
                          }),
                    (0, i.jsx)(lg.f, {
                        label: ej.intl.string(eb.default.XZNsDA),
                        value: u.prompt,
                        onChange: u.setPrompt,
                        maxLength: 4e3,
                        disabled: u.sending,
                        autosize: !0,
                        rows: 3,
                        maxRows: 8,
                        error: u.failed ? ej.intl.string(eb.default.kMZz8G) : null,
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: lp.qr,
                children: (0, i.jsx)("div", {
                    className: lp.zt,
                    children: (0, i.jsx)(m.$, {
                        variant: "primary",
                        size: "sm",
                        text: ej.intl.string(eb.default.gG4j6o),
                        disabled: !u.canSubmit,
                        loading: u.sending,
                        onClick: u.submit,
                    }),
                }),
            }),
        ],
    });
}
var lb = n(47167),
    lj = n(734057),
    ly = n(994500),
    lw = n(360047);
function lk(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lA = n(652215);
function lS(e) {
    return 0 === e.options.length && null == e.input;
}
function lC(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lI(e, t, n) {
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
function lN(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lE(e, t, n, l) {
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
let l_ = {
    [lA.rbe.GUILD_TEXT]: "text",
    [lA.rbe.GUILD_VOICE]: "voice",
    [lA.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lA.rbe.GUILD_STAGE_VOICE]: "stage",
    [lA.rbe.GUILD_FORUM]: "forum",
    [lA.rbe.GUILD_MEDIA]: "media",
};
function lM(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lj.A.getChannel(t)?.type) ? void 0 : l_[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = w.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let lP = { channel: "#", role: "@", user: "@", project: "", server: "" },
    lR = {
        channel: [eb.default["9+dfPT"], eb.default.pGSJqE],
        role: [eb.default["2VkCoD"], eb.default.c8YlX8],
        user: [eb.default.GZIAxl, eb.default["4bptbQ"]],
        project: [eb.default.twlOb6, eb.default.twlOb6],
        server: [eb.default.ZWXDeI, eb.default.ZWXDeI],
    };
function lT(e, t) {
    return ej.intl.string(lR[e][+!!t]);
}
var lL = n(658675),
    l$ = n(22231),
    lD = n(123292),
    lO = n(900797),
    lq = n(331322),
    lF = n(771871),
    lG = n(700915),
    lU = n(985965),
    lz = n(831819);
function lB(e) {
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
            className: lz.Nz,
            children: (0, i.jsxs)(lq.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(lG.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(lU.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lz.em,
                              children: [
                                  (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-subtle", children: o }),
                                  d && !r
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(v.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    "aria-hidden": !0,
                                                    children: "\xb7",
                                                }),
                                                (0, i.jsx)(lD.Q, {
                                                    text: ej.intl.string(eb.default.I5F6YX),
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
                              className: lz.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lF.z, {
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
var lK = n(344587),
    lW = n(155078);
function lH(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lV = [];
function lX(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ej.intl.string(eb.default.ZZ641e)
          : ej.intl.string(1 === e.options.length ? eb.default["2g3gk9"] : eb.default.dkzChE);
}
var lY = n(762026);
function lZ(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function lQ(e, t) {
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
var lJ = n(682163),
    l0 = n(300344),
    l1 = n(614733),
    l2 = n(904363),
    l3 = n(950902),
    l4 = n(136722),
    l5 = n(778858),
    l7 = n(808728),
    l6 = n(696451),
    l8 = n(71393),
    l9 = n(488926),
    re = n(426035),
    rt = n(246338);
let rn = l4.kg(lA.xBc.VIEW_CHANNEL, lA.xBc.SEND_MESSAGES);
var rl = n(384017);
function rr(e) {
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
        return lM(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: rl.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(lh.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(lh.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function ri(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, l0.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [e0.Ay],
                    () => {
                        let e = t ? e0.Ay.getProject(l) : null;
                        return null == e ? null : (0, re.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || l6.Ay.isMember(r, n) || l5.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [l7.A, l6.Ay, l8.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = l8.A.getGuild(r)?.safetyAlertsChannelId,
                            l = l7.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, rt.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && l6.Ay.isMember(r, n))
                            return l9.$3({ permission: rn, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? l4.BY;
                        return l4.X8(s, rn) ? null : a;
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
                            o(((e = []), lM("channel", [d.id], () => (0, lb.m1)(d, w.default, ly.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(rr, { ...r, guildId: n, options: s, placeholder: lT("channel", !0 === r.question.multi_select) });
}
function ra(e) {
    let { guildId: t, ...n } = e,
        l = (0, l2.A)(t);
    return (0, i.jsx)(rr, { ...n, guildId: t, options: l, placeholder: lT("role", !0 === n.question.multi_select) });
}
function rs(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, l1.A)(t);
    return (0, i.jsx)(rr, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lT("user", !0 === n.question.multi_select),
    });
}
function ru(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lf(t),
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
    return 0 === s.length ? n : (0, i.jsx)(rr, { ...l, options: s, placeholder: lT("project", !1) });
}
function ro(e) {
    let t = e.target;
    (0, t3.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rc(e) {
    let { fallback: t, ...n } = e,
        l = (0, ld.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lJ.Ay, { guild: e, size: lJ.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: ro,
              onMouseUp: ro,
              children: (0, i.jsx)(rr, { ...n, options: r, placeholder: lT("server", !1) }),
          });
}
function rd(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, l3.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(ru, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rc, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(ri, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(ra, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(rs, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rf = n(87221),
    rm = n(26430),
    rh = n(750943),
    rg = n(173936),
    rp = n(95477),
    rx = n(256905),
    rv = n(490707),
    rb = n(800284),
    rj = n(907702);
function ry(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rv._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(rj.Gt, rj.b6),
              children: [
                  (0, i.jsx)(rf.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(v.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ej.intl.string(eb.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(rj.Gt, { [rj.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rj.Sl,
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
function rw(e) {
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
            onPick: m,
            onView: h,
            onArrow: g,
            onMeasured: p,
            onRemove: x,
        } = e,
        b = ej.intl.formatToPlainString(eb.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: o()(rj.Vs, { [rj.Q9]: s, [rj.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(ti.D, {
                className: o()(rj.Up, { [rj.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: u ? (null != r.image ? () => h(r) : void 0) : () => m(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), g(r, t));
                },
                role: a ? "checkbox" : "radio",
                "aria-checked": s,
                "aria-label": ej.intl.formatToPlainString(eb.default.AQbxhf, { answer: r.label }),
                "aria-disabled": u,
                tabIndex: c && d ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rj.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(ry, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, i.jsx)("span", { className: rj.Gt }),
                            (0, i.jsx)("span", {
                                className: rj.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lL.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lF.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(v.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rj.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lW.E)(t) : "")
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
                      className: rj.B4,
                      children: (0, i.jsx)(f.m, {
                          text: ej.intl.string(eb.default.HQEXJM),
                          children: (0, i.jsx)(to.K, {
                              icon: no.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: x,
                              disabled: u,
                              "aria-label": ej.intl.string(eb.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: rj.B4,
                        children: (0, i.jsx)(f.m, {
                            text: ej.intl.string(eb.default["4/eeDD"]),
                            children: (0, i.jsx)(to.K, {
                                icon: rm.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => h(r),
                                "aria-label": b,
                                tabIndex: c && d ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function rk(e) {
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
                      label: ej.intl.string(eb.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [c.image]),
        j = a.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, t5.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rx.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rb.B)(t, n[l].image.attachment_id),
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
        className: rj.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(rj.fF, "gallery" === m ? rj.nV : rj.nM, { [rj.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rw,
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
                                    rw,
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
            (0, i.jsx)(rA, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ej.intl.string(/\bicons?\b/i.test(n.question) ? eb.default.qU4WN6 : eb.default.cbMDDB),
            }),
        ],
    });
}
function rA(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = a.useRef(null),
        [o, c] = a.useState(!1),
        [d, f] = a.useState(""),
        h = r ? 0 : -1,
        g = n.busy;
    function p() {
        "" !== d.trim() &&
            null == g &&
            n.onLink(d.trim()).then(
                (e) => {
                    e && (c(!1), f(""));
                },
                () => void 0,
            );
    }
    return (0, i.jsxs)("div", {
        className: rj.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rj.QJ,
                children: [
                    (0, i.jsx)(m.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rh.ImagePlusIcon,
                        text: s,
                        loading: "upload" === g,
                        disabled: l || "link" === g,
                        onClick: () => u.current?.click(),
                        tabIndex: h,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, i.jsx)(m.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: rg.LinkIcon,
                              text: ej.intl.string(eb.default["1TgOO+"]),
                              disabled: l || "upload" === g,
                              onClick: () => c(!0),
                              tabIndex: h,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, i.jsx)("input", {
                        ref: u,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: rj.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, lc.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: rj.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rj.Hs,
                              children: (0, i.jsx)(rp.k, {
                                  label: ej.intl.string(eb.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: ej.intl.string(eb.default.AVhvn8),
                                  value: d,
                                  onChange: (e) => f(e),
                                  onKeyDown: (e) => {
                                      "Enter" === e.key
                                          ? (e.preventDefault(), p())
                                          : "Escape" === e.key && (e.stopPropagation(), c(!1));
                                  },
                                  autoFocus: !0,
                                  type: "url",
                                  error: null == g && n.error?.source === "link" ? n.error.text : null,
                                  disabled: l,
                                  "data-conjure-own-image-link-input": !0,
                              }),
                          }),
                          (0, i.jsxs)("div", {
                              className: rj.gd,
                              children: [
                                  (0, i.jsx)(m.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ej.intl.string(eb.default.FbRbeM),
                                      loading: "link" === g,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(lD.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: ej.intl.string(eb.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, i.jsx)(v.E, {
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
function rS(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(ti.D, {
        className: o()(rl.uK, { [rl.ue]: l, [rl.h4]: !0 === u }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": ej.intl.formatToPlainString(d ? eb.default["2p6UFz"] : eb.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? c : void 0,
        "aria-disabled": l,
        role: null != u ? "checkbox" : void 0,
        "aria-checked": u,
        tabIndex: s ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": d ? "true" : void 0,
        children: [
            null != u
                ? (0, i.jsx)("span", { className: rl.dy, children: (0, i.jsx)(lL.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: rl.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: rl.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: rl.l8,
                        children: (0, i.jsx)(v.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: rl.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, i.jsx)(v.E, {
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
                ? (0, i.jsx)(v.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: rl.rM,
                      children: ej.intl.string(eb.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rC(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lH(n)
        ? (0, i.jsx)(rk, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rS,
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
let rI = [],
    rN = [];
function rE(e) {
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
        f = !0 === n.multi_select ? ej.intl.string(eb.default.tE8qbz) : lX(n);
    return (0, i.jsxs)("div", {
        className: o()(rl.Ge, rl.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(v.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: rl.aK,
                      children: f,
                  }),
            (0, i.jsx)(rC, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: lQ(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lH(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: rl.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rl.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(l$.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(rl.Pu, rl.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: rl.$0,
                      children: (0, i.jsx)(lD.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: ej.intl.string(eb.default.zxSq2q),
                          disabled: s,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function r_(e) {
    var t;
    let {
            projectId: n,
            clarification: l,
            onSubmit: r,
            onDismiss: s,
            submitText: u,
            onBack: d,
            backText: h,
            hideSubmit: g = !1,
            headingLines: p = 5,
        } = e,
        [x, b] = a.useState({}),
        [j, y] = a.useState({}),
        [w, k] = a.useState({}),
        [A, S] = a.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [C, I] = a.useState({}),
        { builds: N, linkFor: E } = (function (e, t, n) {
            let l = a.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lk(e, t, n[t.id] ?? []);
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
                                let l = await (0, lw.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [e0.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, e0.Ay.getProject(e)])),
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
                                callerHasPreview: null == h || (0, ez._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = s[a.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: d[a.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, lY.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, lY.Bw)(g, p),
                            value: p,
                            aria: (0, lY.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [a.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, A),
        [_, M] = a.useState(!1),
        [P, R] = a.useState(0),
        [T, L] = a.useState(null),
        [$, D] = a.useState(null),
        [O, q] = a.useState(null),
        [F, G] = a.useState(!1),
        U = a.useRef(null),
        [z, B] = a.useState(null),
        K = a.useRef(null),
        W = a.useRef(0),
        H = null == r,
        V = l.questions.length,
        X = Math.min(P, V - 1),
        Y = l.questions[X],
        [Z, Q] = a.useState({ id: Y.id, expanded: !1 }),
        J = Z.id === Y.id && Z.expanded,
        [ee, et] = a.useState(null),
        en = j[Y.id] ?? "",
        el = !0 === Y.multi_select,
        er = lH(Y),
        ei = el ? ej.intl.string(eb.default.tE8qbz) : lX(Y),
        ea = el
            ? (w[Y.id] ?? rI)
            : ((t = x[Y.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lV),
        es = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = ej.intl.string(eb.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : lZ(t[e.id])),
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
                        if (u) return lQ(h, f(a));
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
                                    null != l && (0, t5.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t5.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !lZ(e[d])) return e;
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
                                                error: { source: "upload", text: ej.intl.string(eb.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                g({ busy: "link", error: null }),
                                (0, t5.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        g({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : ej.intl.string(eb.default.l79PMc),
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
        })(n, x, b),
        eu = es.imageFor(Y.id),
        eo = es.selectedFor(Y),
        { text: ec, phase: ed } = (0, lK.Q)(Y.question),
        ef = ec === Y.question,
        em = ef && ee?.id === Y.id && ee.truncated;
    a.useLayoutEffect(() => {
        if (null == z || J || !ef) return;
        function e() {
            if (null == z) return;
            let e = z.scrollHeight > z.clientHeight + 1;
            et((t) => (t?.id === Y.id && t.truncated === e ? t : { id: Y.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(z), () => t.disconnect());
    }, [ef, z, Y.id, J]);
    let eh = ej.intl.string(J ? ej.t.iTcuma : ej.t.dcl9MQ),
        eg = a.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = lN(t, n);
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
                                              let r = lk(e, t, [n]);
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
                                              return (0, lw.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, N, r);
            },
            [l, N, r, n],
        ),
        ep = a.useCallback(
            (e, t) => {
                W.current += 1;
                let n = W.current;
                (L({ direction: t, moves: n }),
                    D({ question: Y, draft: en, selected: ea, ownImage: eu, ownSelected: eo, direction: t, moves: n }),
                    G(!0),
                    R(e));
            },
            [en, eu, eo, Y, ea],
        ),
        ex = a.useCallback(() => {
            let e = U.current,
                t = K.current;
            null != e && null != t && q({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    a.useLayoutEffect(() => {
        let e = U.current,
            t = K.current;
        if (null == e || null == t) return;
        ex();
        let n = new ResizeObserver(ex);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ex]);
    let ev = T?.moves;
    a.useEffect(() => {
        if (null == ev) return;
        let e = setTimeout(() => D(null), 400),
            t = setTimeout(() => G(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ev]);
    let ey = a.useCallback(
            (e) => {
                let t = lI(l, e, X);
                null == t ? eg(e) : ep(t, t < X ? "back" : "forward");
            },
            [l, X, eg, ep],
        ),
        ew = a.useCallback(
            (e) => {
                if (H) return;
                let t = { ...x, [Y.id]: e };
                (b(t), ey(t));
            },
            [ey, x, H, Y.id],
        ),
        ek = a.useCallback(() => {
            H || 0 === X || ep(X - 1, "back");
        }, [H, X, ep]),
        eA = 0 !== X || H ? void 0 : d,
        eS = (X > 0 && !H) || null != eA,
        eC = a.useCallback(
            (e) => {
                y((e) => ({ ...e, [Y.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                er ? H || b((e) => ({ ...e, [Y.id]: t })) : ew(t);
            },
            [H, er, Y.id, ew],
        ),
        eI = a.useCallback(() => {
            (y((e) => ({ ...e, [Y.id]: "" })), ew({ kind: "custom", text: ej.intl.string(eb.default.zxSq2q) }));
        }, [Y.id, ew]),
        { multiPartFor: eN } = es,
        eE = a.useMemo(() => (el ? lE(Y, ea, en, eN(Y)) : null), [en, el, eN, Y, ea]),
        e_ = A[Y.id] ?? rN,
        eM = E(Y.id),
        eP = a.useMemo(() => {
            var e, t;
            let n;
            return null != Y.input
                ? ((e = Y.input),
                  (t = C[Y.id]),
                  (n = en.trim()),
                  {
                      kind: "entities",
                      entities: e_,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...e_.map((t) => (t.name.startsWith(lP[e]) ? t.name : `${lP[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [en, C, e_, Y.id, Y.input]),
        eR = a.useCallback(
            (e, t) => {
                (S((t) => ({ ...t, [Y.id]: e })), I((e) => ({ ...e, [Y.id]: t })));
            },
            [Y.id],
        ),
        eT = a.useCallback(() => M(!0), []),
        eL = a.useCallback(() => M(!1), []),
        e$ = es.controlsFor(Y, H),
        eD = a.useMemo(() => {
            var e;
            let t;
            return (
                (e = x[Y.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: ej.intl.string(eb.default.wTsP5l) };
                    let n = e.options.find((e) => {
                        let { id: n } = e;
                        return t.optionIds.includes(n);
                    });
                    return null != n ? { kind: "option", optionId: n.id, text: n.label } : null;
                })(Y, e))
                    ? null
                    : "" === en.trim()
                      ? e?.kind === "multi"
                          ? t
                          : null
                      : "option" === t.kind
                        ? lE(Y, [t.optionId], en)
                        : lE(Y, [], en, t)
            );
        }, [x, en, Y]),
        eO = a.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eP, eE ?? eD, en),
            [en, eE, eD, eP],
        ),
        eq = a.useCallback(() => {
            null != eO && ew(eO);
        }, [eO, ew]),
        [eF, eG] = a.useState(!1),
        [eU, eB] = a.useState(!1);
    a.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eG(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eK = a.useCallback(() => {
            null != s && (eB(!0), setTimeout(s, 150));
        }, [s]),
        eW = eO ?? (null == eP && null == eE ? (x[Y.id] ?? null) : null),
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
                          return null == lI(e, r, n) && "" === lN(e, r) ? null : r;
                      })(l, x, X)
                    : null,
            [x, l, X, eW],
        ),
        eV = null != eH,
        eX = (null != eW || eV) && !H,
        eY = X === V - 1,
        eZ = a.useCallback(() => {
            H || (null != eW ? ew(eW) : null != eH && (b(eH), ey(eH)));
        }, [ey, H, eW, ew, eH]),
        eQ = a.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t3.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t3.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t3.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && eS
                            ? (e.preventDefault(), (eA ?? ek)())
                            : "ArrowRight" === e.key && eX && (e.preventDefault(), eZ())));
            },
            [eA, eS, eX, ek, eZ],
        ),
        eJ =
            er && !0 !== Y.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: rl.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: rl.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(l$.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(t6.y, {
                              value: en,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  y((e) => ({ ...e, [Y.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eq());
                              },
                              placeholder: ej.intl.string(lS(Y) ? eb.default.yLN1x6 : eb.default["tOC+tn"]),
                              "aria-label": ej.intl.formatToPlainString(eb.default["4JeYPB"], { question: Y.question }),
                              disabled: H,
                              rows: 1,
                              className: rl.Pu,
                              "data-conjure-clarification-other": Y.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(rl.$O, { [rl.fI]: eF && !eU, [rl.Oh]: eU }),
        role: "dialog",
        "aria-label": Y.question,
        "data-conjure-clarification": l.id,
        "data-state": H ? "inert" : "open",
        "data-question-expanded": J ? "true" : void 0,
        "data-picker-open": _ && !F ? "true" : void 0,
        "data-step": X,
        tabIndex: -1,
        onKeyDown: eQ,
        children: [
            (0, i.jsxs)("div", {
                className: rl.rf,
                style: null == O ? void 0 : { height: O.heading + O.rows },
                "data-moving": F ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: U,
                        className: rl.wx,
                        children: [
                            (0, i.jsx)(v.E, {
                                ref: B,
                                tag: "span",
                                id: `${Y.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: J ? void 0 : p,
                                className: o()(lp.TK, rl.R_, { [rl.TB]: "exit" === ed, [rl.JU]: "enter" === ed }),
                                children: ec,
                            }),
                            em || J
                                ? (0, i.jsx)("div", {
                                      className: lp.Q7,
                                      children: (0, i.jsx)(f.m, {
                                          text: eh,
                                          children: (0, i.jsx)(to.K, {
                                              icon: J ? lO.ChevronSmallUpIcon : nJ.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => Q({ id: Y.id, expanded: !J }),
                                              "aria-label": eh,
                                              "aria-controls": `${Y.id}-label`,
                                              "aria-expanded": J,
                                          }),
                                      }),
                                  })
                                : null,
                            null == s
                                ? null
                                : (0, i.jsx)(ti.D, {
                                      className: o()(lp.gb, lp.Q7),
                                      onClick: eK,
                                      "aria-label": ej.intl.string(eb.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(tD.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: rl.Cg,
                        style: null == O ? void 0 : { insetBlockStart: O.heading },
                        children: (0, i.jsxs)("div", {
                            className: rl.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: K,
                                    className: rl.Ge,
                                    role: "group",
                                    "aria-labelledby": `${Y.id}-label`,
                                    "data-direction": T?.direction,
                                    "data-parity": null == T ? void 0 : T.moves % 2,
                                    children: [
                                        null == ei
                                            ? null
                                            : (0, i.jsx)(v.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rl.aK,
                                                  children: ei,
                                              }),
                                        (0, i.jsx)(rC, {
                                            projectId: n,
                                            question: Y,
                                            selected: ea,
                                            disabled: H,
                                            onPick: (e) =>
                                                el
                                                    ? k((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [Y.id]:
                                                                  ((n = t[Y.id] ?? rI),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  Y.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : eC(e),
                                            own: e$,
                                        }),
                                        null != Y.input
                                            ? (0, i.jsx)(rd, {
                                                  projectId: n,
                                                  question: Y,
                                                  value: e_,
                                                  disabled: H,
                                                  onChange: eR,
                                                  onFocus: eT,
                                                  onBlur: eL,
                                                  fallback: lC(Y) ? null : eJ,
                                              })
                                            : null,
                                        null != eM ? (0, i.jsx)(lB, { link: eM, disabled: H }) : null,
                                        null != Y.note
                                            ? (0, i.jsx)(v.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: rl.aK,
                                                  children: Y.note,
                                              })
                                            : null,
                                        lC(Y) ? eJ : null,
                                        !0 === Y.upload
                                            ? (0, i.jsx)("div", {
                                                  className: rl.$0,
                                                  children: (0, i.jsx)(lD.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: ej.intl.string(eb.default.zxSq2q),
                                                      disabled: H,
                                                      onClick: eI,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == $
                                    ? null
                                    : (0, i.jsx)(
                                          rE,
                                          {
                                              projectId: n,
                                              question: $.question,
                                              draft: $.draft,
                                              selected: $.selected,
                                              ownImage: $.ownImage,
                                              ownSelected: $.ownSelected,
                                              direction: $.direction,
                                              disabled: H,
                                          },
                                          $.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            V > 1 || el || er || null != Y.input || null != d || !0 === Y.optional || lS(Y)
                ? (0, i.jsxs)("div", {
                      className: lp.qr,
                      children: [
                          (0, i.jsx)(v.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  V > 1
                                      ? ej.intl.formatToPlainString(eb.default.yzYUjq, { index: X + 1, total: V })
                                      : null,
                          }),
                          (0, i.jsxs)("div", {
                              className: lp.zt,
                              children: [
                                  eS
                                      ? (0, i.jsx)(lD.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: h ?? ej.intl.string(eb.default.Pk5lfA),
                                            onClick: eA ?? ek,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  g
                                      ? null
                                      : (0, i.jsx)(m.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: eY
                                                ? (u ?? ej.intl.string(ej.t.geKm7t))
                                                : ej.intl.string(eV ? eb.default.ZcrbKz : eb.default.w1nRmT),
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
var rM = n(557744),
    rP = n(223347),
    rR = n(611599);
n(205816);
var rT = n(155718),
    rL = n(886094);
function r$(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let rD = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function rO(e) {
    let t = Object.hasOwn(rD, e) ? rD[e] : e;
    return Object.hasOwn(lA.xBc, t) ? lA.xBc[t] : null;
}
function rq(e) {
    return e.type === rT.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === rT.kc.USER || e.type === rT.kc.MESSAGE
          ? ""
          : "/";
}
let rF = new rR.Vy("allowConjurePlanPermissions");
async function rG(e, t) {
    let n = (function (e, t) {
        let n = t.bot_permissions ?? [],
            l = e0.Ay.getProject(e),
            r = l?.guild_id == null ? null : l8.A.getGuild(l.guild_id),
            i = e0.Ay.getIntegrationStatus(e);
        if (0 === n.length || null == l || null == r || !(0, e1.Qq)(i)) return null;
        let a = l4.WQ(l4.iu(i?.approved_bot_permissions ?? "0"), l4.iu(i?.pending_bot_permissions ?? "0")),
            s = n.reduce((e, t) => {
                let n = rO(t);
                return null == n || l4.aI(n, lA.xBc.ADMINISTRATOR) || l4.X8(a, n) ? e : l4.WQ(e, n);
            }, l4.BY);
        return l4.aI(s, l4.BY) ? null : (0, re.sD)(l, r, s.toString());
    })(e, t);
    if (null != n)
        try {
            await (0, tN.rj)(e, n);
        } catch (e) {
            rF.warn("Could not allow the plan permissions", e);
        }
}
var rU = n(890698),
    rz = n(27232),
    rB = n(505930);
let rK = [1, 2, 3, 4, 5];
n(786986);
var rW = n(693654);
function rH(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rW.zm,
        children: [
            (0, i.jsx)(v.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, rU.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rW.uf,
                children: rK.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rz.StarIcon : rB.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rW.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rW.hF,
                                    "aria-label": (0, rU.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rW.d4, { [rW.cO]: a }),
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
function rV(e) {
    let { pending: t } = e,
        n = (0, rU.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rW.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rW.X8,
                children: (0, i.jsx)(f.m, {
                    text: ej.intl.string(ej.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(to.K, {
                        "aria-label": ej.intl.string(ej.t.WAI6xu),
                        icon: tD.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(lq.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(lq.B, {
                        gap: 4,
                        className: rW.wx,
                        children: [
                            (0, i.jsx)(x.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: ej.intl.string(eb.default.GVLtfq),
                            }),
                            (0, i.jsx)(v.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ej.intl.string(eb.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(lq.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rH,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, i.jsx)(v.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ej.intl.string(eb.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lg.f, {
                        label: ej.intl.string(eb.default.d28g0o),
                        placeholder: ej.intl.string(eb.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, i.jsx)(lq.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(m.$, {
                            variant: "primary",
                            size: "sm",
                            text: ej.intl.string(eb.default.CYQood),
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
var rX = n(894443),
    rY = n(525530),
    rZ = n(564963),
    rQ = n(442331),
    rJ = n(513425);
function r0(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ej.intl.string(eb.default.F2yVHg) };
}
var r1 = n(512976),
    r2 = n(661095);
let r3 = new Set(),
    r4 = new Set();
function r5(e) {
    return (
        r4.add(e),
        () => {
            r4.delete(e);
        }
    );
}
function r7(e) {
    if (!r3.has(e)) for (let t of ((r3 = new Set([...r3, e])), r4)) t();
}
function r6() {
    return a.useSyncExternalStore(r5, () => r3);
}
function r8(e) {
    if ("assistant" !== e.role) return null;
    let t = r0(e.projectEvent);
    return null != t ? t : (0, nW.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function r9(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? r8(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function ie(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ej.intl.string(eb.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != r8(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let it = [];
function il(e, t, n) {
    let l = r6(),
        r = (0, c.bG)([rJ.A], () => null != n && ie(n, rJ.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([rJ.A], () => null != n && r9(rJ.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [rQ.A, lj.A],
            () => {
                var n;
                let l = rQ.A.getSettings(e);
                return null == t || null == l
                    ? it
                    : ((n = (e) => lj.A.getChannel(e)?.name ?? null),
                      (0, r1.f8)(t, l).flatMap((e) => {
                          let t = (0, r1.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: ej.intl.formatToPlainString(eb.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? ej.intl.string(eb.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return ej.intl.string(
                                                                      !0 === t
                                                                          ? eb.default.nXtpn3
                                                                          : eb.default["0vfaMW"],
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
                                                                              : ej.intl.string(eb.default.Fw9G9A);
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? ej.intl.string(eb.default.nEv677)
                                                                      : ej.intl.string(eb.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return ej.intl.string(eb.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, r2.MQ)(l, t.def), n),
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
function ir(e, t) {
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
            let l = (0, r1.f8)(e, t);
            return l.length > 0 && 0 === (0, r1.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, r1.xn)(n, t),
        needed: (0, r1.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let ii = new Set();
function ia(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eR.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tX.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => r7(a) : void 0,
    });
}
var is = n(694264);
function iu(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => ia(t, n.form), [n, t]),
        s = ej.intl.string(eb.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: is.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: is.P,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: ej.intl.formatToPlainString(eb.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(m.$, { variant: "primary", size: "sm", text: ej.intl.string(eb.default.OCzOAI), onClick: r }),
            (0, i.jsx)(f.m, {
                text: ej.intl.string(eb.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(to.K, {
                    "aria-label": ej.intl.string(eb.default["920tul"]),
                    icon: tD.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var io = n(975571),
    ic = n(427123);
let id = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var im = n(874421),
    ih = n(932111),
    ig = n(940874),
    ip = n(404373),
    ix = n(89222);
function iv(e) {
    return "" !== ix.A.getDraft(e).trim();
}
var ib = n(29080);
function ij(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nK.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nK.Lf)(r) }),
    };
}
var iy = n(62617),
    iw = n(182368);
let ik = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    iA = {
        snail: () => eb.default.ABeVsS,
        goat: () => eb.default.dhXay8,
        frog: () => eb.default.SHeweG,
        bunny: () => eb.default.FytFE1,
        cat: () => eb.default["5c+sHs"],
        caterpillar: () => eb.default["/FYcne"],
        butterfly: () => eb.default["Ib/AxK"],
        dog: () => eb.default.zDjBR1,
        spider: () => eb.default["6sxyrN"],
        bee: () => eb.default.cVtefg,
        bot: () => eb.default.MjCw0v,
    },
    iS = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, iy.Z)(),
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
                        () => (0, iy.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, iy.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: iw.u, tint: "var(--illo-purple-40)" },
    };
function iC(e) {
    return { ...iS[e], name: ej.intl.string(iA[e]()) };
}
function iI(e) {
    return ik.includes(e) ? iC(e) : void 0;
}
function iN(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % ik.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, ik[(t + n) % ik.length]);
            }),
            l
        );
    })(e))
        t.set(n, iC(l));
    return t;
}
var iE = n(615839);
function i_(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ej.intl.string(eb.default.KcFvbo);
}
var iM = n(60160),
    iP = n(101147);
function iR(e) {
    let t = (0, nK.SY)(e.steps);
    return null != t ? (0, nK.WQ)(t) : i_(e.task);
}
function iT(e) {
    let t = iN(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? iI(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: i_(e.task),
                      todoId: e.task.todoId,
                      line: iR(e),
                  },
              ];
    });
}
function iL(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nK.SY)(n.steps),
        d = o
            ? iR(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(i_(e));
                  switch (e.status) {
                      case "failed":
                          return ej.intl.formatToPlainString(eb.default.YrVgOf, { task: t });
                      case "cancelled":
                          return ej.intl.formatToPlainString(eb.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return ej.intl.formatToPlainString(eb.default["++9woZ"], {
                                  task: t,
                                  duration: (0, iE.MB)(e.durationMs),
                              });
                          return ej.intl.formatToPlainString(eb.default.nmI9Uh, { task: t });
                      default:
                          return ej.intl.formatToPlainString(eb.default.nmI9Uh, { task: t });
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
                                    className: ll.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(
                                            iP.A,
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
                                      className: ll.iq,
                                      children: (0, i.jsx)(iM.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nY.A, {
        glyph: (0, i.jsx)(nZ.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: i_(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: ll.nC,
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
var i$ = n(998445),
    iD = n(643210),
    iO = n(648127),
    iq = n(372795),
    iF = n(163897);
let iG = "conjure-browser-viewer";
function iU(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [iD.A],
            () =>
                n.flatMap((e) => {
                    let n = iD.A.getTab(t, e);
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
        className: iF.kR,
        "aria-label": ej.intl.string(eb.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(iz, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iz(e) {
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
        c = (0, eR.Ry)(iG),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iO.i)(l.session);
    return (0, i.jsxs)(ti.D, {
        innerRef: s,
        className: o()(iF.Nr, h && iF.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eR.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iG },
                )
            );
        },
        "aria-label": ej.intl.formatToPlainString(eb.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: iF.Gt,
                children: [
                    (0, i.jsx)(iq.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: iF.Ji,
                        "aria-label": ej.intl.formatToPlainString(eb.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: iF.qf,
                              children: (0, i.jsx)(i$.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: iF.HS,
                              children: (0, i.jsx)(v.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: ej.intl.string(eb.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: iF.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(iF.W9, h && iF.oM) }),
                    (0, i.jsx)(v.E, {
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
var iB = n(268409);
let iK = new WeakMap(),
    iW = new WeakMap();
function iH(e) {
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
            [rJ.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iK.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iW.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iW.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iK.set(e, n), n);
                })(rJ.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iB.h, children: (0, i.jsx)(iU, { projectId: t, sessionIds: u }) });
}
var iV = n(469393);
function iX(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eT.lG)(t.authored_at);
    return (0, i.jsx)(n2, {
        title: ej.intl.string(eb.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: iV.r,
            children: [
                (0, i.jsxs)("div", {
                    className: iV.z,
                    children: [
                        (0, i.jsx)(v.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, i.jsx)(v.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, i.jsx)(m.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ej.intl.string(eb.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var iY = n(288610),
    iZ = n(493490),
    iQ = n(17742);
let iJ = [];
function i0(e) {
    let t = (0, c.bG)([iZ.A], () => (null != e ? iZ.A.getCaptures(e) : iJ)),
        n = (0, c.bG)([iZ.A], () => (null != e ? iZ.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iQ._F)(e, n);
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
function i4(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([i1.A], () => (null != e ? i1.A.getBackground(e) : null)),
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
                m = null == l || (null != f && f === s) ? t : f,
                h = a.useCallback(() => {
                    m === f && u(f);
                }, [m, f]);
            return { src: null == e || null != n || o ? m : null, blurred: n?.blur !== !1, handleError: h };
        })(t, "/assets/7cec34541705c795.webp"),
        u = i0(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: i3.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(i3.LO, { [i3.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
function i5(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let i7 = ["command", "user_command", "message_command", "message"],
    i6 = new Set([rT.kc.CHAT, rT.kc.USER, rT.kc.MESSAGE]);
function i8(e) {
    return e.type ?? rT.kc.CHAT;
}
function i9(e) {
    return i6.has(i8(e));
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
                switch (i8(e)) {
                    case rT.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case rT.kc.MESSAGE:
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
        [ez.q7.APP_CHANNEL]: eb.default["3/aHX6"],
        [ez.q7.VOICE_CHANNEL]: eb.default["3/aHX6"],
        [ez.q7.ACTIVITY]: eb.default["3/aHX6"],
        [ez.q7.OVERLAY]: eb.default["rPpf5/"],
        [ez.q7.PROFILE_WIDGET]: null,
        [ez.q7.AUTOMOD]: null,
        [ez.q7.BOT]: null,
        [ez.q7.APPLICATION_COMMANDS]: null,
    },
    aa = [ez.q7.ACTIVITY, ez.q7.APP_CHANNEL, ez.q7.VOICE_CHANNEL, ez.q7.OVERLAY];
function as(e) {
    return aa.find((t) => i5(e, t)) ?? null;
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
    ah = (((l = {}).IMAGE = "image"), l),
    ag = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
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
    aN = n(619019),
    aE = n(427262);
let a_ = new aI.nA({ id: "1337", guild_id: "1337", type: lA.rbe.GUILD_TEXT, name: "preview" });
function aM(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([w.default], () => w.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, ak.nj)(new aN.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let aP = /^@\S+/;
var aR = n(775602);
let aT = [eb.default["3eTjcV"], eb.default.l3j5nS];
var aL = n(97808),
    a$ = n(778712),
    aD = n(486020),
    aO = n(46054),
    aq = n(200700);
let aF = {
        alert: { label: () => ej.intl.string(eb.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ej.intl.string(eb.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ej.intl.string(eb.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ej.intl.string(eb.default.RGzFNK), blockedStyle: !1 },
    },
    aG = {
        blocked: { label: () => ej.intl.string(eb.default.YdnZ8q), tone: "red" },
        alert: { label: () => ej.intl.string(eb.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ej.intl.string(eb.default.RGzFNK), tone: "green" },
    },
    aU = ["blocked", "alert", "allowed"],
    az = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aB(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ej.intl.formatToPlainString(ej.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aq.getFriendlyDurationString)(n))
                              ? l
                              : n % 604800 == 0
                                ? ej.intl.formatToPlainString(ej.t.EmoBD2, { weeks: n / 604800 })
                                : n % 86400 == 0
                                  ? ej.intl.formatToPlainString(ej.t["k2UNz+"], { days: n / 86400 })
                                  : n % 3600 == 0
                                    ? ej.intl.formatToPlainString(ej.t.xCjYxK, { hours: n / 3600 })
                                    : n % 60 == 0
                                      ? ej.intl.formatToPlainString(ej.t.opVZ9q, { mins: n / 60 })
                                      : ej.intl.formatToPlainString(ej.t["4zv/jq"], { secs: n })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === r ? null : r;
}
var aK = n(984097),
    aW = n(13673);
let aH = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aV(e) {
    let { example: t } = e,
        n = aB(t);
    return null == n
        ? null
        : (0, i.jsx)(v.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: n,
          });
}
let aX = ["glazedgamer", "sprinkles", "donutking"];
function aY(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = aF[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(aK.nM, { [o()(aK.HV, aW.DX)]: s }),
        children: [
            (0, i.jsx)(nQ.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: aK.my,
                children: (0, i.jsx)(aL.eu, {
                    src: (0, aD.AE)(void 0, void 0),
                    size: a$._3.SIZE_24,
                    "aria-label": ej.intl.string(eb.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: aK.fw,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aO.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(aV, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aZ(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = aG[t.section],
        s = new Set(t.examples.map(aB)),
        u = 1 === s.size ? t.examples.map(aB)[0] : null;
    return (0, i.jsxs)("div", {
        className: aK.UO,
        children: [
            (0, i.jsxs)("div", {
                className: aK.RZ,
                children: [
                    (0, i.jsx)(v.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aH[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != u
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(v.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: aK.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, i.jsx)(v.E, {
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
                className: aK.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(aY, { example: e, username: aX[(n + t) % aX.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aQ(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aU
                .map((e) => ({ section: e, examples: t.filter((t) => az[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: aK.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: aK.hk,
                      children: (0, i.jsx)(v.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            l.map((e, t) =>
                (0, i.jsx)(
                    aZ,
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
var aJ = n(276293),
    a0 = n(460905),
    a1 = n(110384),
    a2 = n(365199),
    a3 = n(633018),
    a4 = n(763754),
    a5 = n(267508),
    a7 = n(194085),
    a6 = n(20851),
    a8 = n(692508),
    a9 = n(798819);
function se(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(a9.item, a9.labelContainer, a9.colorDefault, {
            [a9.focused]: !0 === t.highlighted,
            [a9.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: a9.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: a9.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(a9.label, a8.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: a9.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: a9.icon }),
                  })
                : null,
        ],
    });
}
function st(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, a8.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ej.intl.string(ej.t["5IEsGx"]), icon: a1.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ej.intl.string(ej.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(a9.menu, a8.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: a9.scroller,
            children: [
                (0, i.jsx)(se, { item: s }),
                (0, i.jsx)("div", { className: a9.separator }),
                (0, i.jsx)(se, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function sn() {}
function sl(e) {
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
        { projectId: p, exchanges: x } = e,
        {
            items: b,
            botIcon: j,
            appIconSrc: y,
        } = ((t = (0, c.bG)([w.default], () => w.default.getCurrentUser())),
        (n = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([aA.A], () => aA.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ej.intl.string(eb.default.JEYq8M)),
        (u = (0, c.bG)([w.default], () => (null != l ? w.default.getUser(l) : void 0), [l])),
        (f = aM("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = aM("31338", ej.intl.string(eb.default["9iAOsw"]), { discriminator: "0003" })),
        (g = aM("31339", (0, aE.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, aS.rh)({
                                          ...(0, aC.Ay)({
                                              channelId: a_.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lA.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: lA.cmJ.SENT,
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
                                              messageType: lA.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lA.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(aP, `<@${a.id}>`)), s),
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
                                  targetMessage: ej.intl.string(eb.default["y+QYes"]),
                                  memberMessage: ej.intl.string(eb.default.BUTRDc),
                              },
                          ),
                [x, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = a_.name;
    return (0, i.jsxs)("div", {
        className: a8.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: a8.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aJ.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(a8.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? a8.Rz : void 0,
                            children: [
                                (0, i.jsx)(a6.A, {
                                    message: n,
                                    channel: a_,
                                    author: (0, a4.FT)(n.author, a_),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(a5.A, { message: n, channel: a_ }) : void 0,
                                    usernameClassName: r?.target === "user" ? a8.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: a8.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(a7.Ay, {
                                              children: [
                                                  (0, i.jsx)(a7.qv, {
                                                      label: ej.intl.string(ej.t.lfIHs4),
                                                      icon: a0.ReactionIcon,
                                                      onClick: sn,
                                                  }),
                                                  (0, i.jsx)(a7.qv, {
                                                      label: ej.intl.string(ej.t["5IEsGx"]),
                                                      icon: a1.ArrowAngleLeftUpIcon,
                                                      onClick: sn,
                                                  }),
                                                  (0, i.jsx)(a7.qv, {
                                                      label: ej.intl.string(ej.t["UKOtz+"]),
                                                      icon: a2.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: sn,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? a8.ET : a8.je,
                                          inert: !0,
                                          children: (0, i.jsx)(st, {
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
                className: a8.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(a3.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: ej.intl.formatToPlainString(ej.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
n(381941);
var sr = n(332173);
function si(e) {
    let { name: t } = e;
    return (0, i.jsxs)(sr.A, { children: ["/", t] });
}
function sa(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(ar());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(si, { name: e.name }, e.start) : e.text));
}
n(827669);
var ss = n(757789),
    su = n(26137),
    so = n(231483),
    sc = n(558393);
let sd = { frame: eb.default.Z2bt4u, bot: eb.default.EbvC13, commands: eb.default.EbvC13, automod: eb.default.tiMvei },
    sf = {
        user_widget: { server: eb.default.VlI3et, personal: eb.default.njJ4YL },
        overlay_widget: { server: eb.default.nUcjJ1, personal: eb.default.RDpKqP },
    };
function sm(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var sh = n(573634);
let sg = {
    frame: tg.GameControllerIcon,
    overlay_widget: ss.WindowTopIcon,
    user_widget: su.UserCircleIcon,
    bot: tp.RobotIcon,
    commands: tp.RobotIcon,
    automod: so.ShieldIcon,
};
function sp(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(sh.e7, l),
        children: [(0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sx(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: sh.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: sh.jw,
                    children: (0, i.jsx)(v.E, {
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
function sv(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: sh.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(sh.Vo, sh.G),
                children: (0, i.jsx)(td.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: sh.aV,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sb(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: sh.wZ,
        children: t.map((e, t) => {
            let n = rq(e),
                l = e.description?.trim() ?? "";
            return (0, i.jsx)(
                "li",
                {
                    children: (0, i.jsxs)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, i.jsx)(si, { name: e.name })
                                : (0, i.jsx)(sr.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sj(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: sh.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: sh.Aw,
                    children: (0, i.jsx)(v.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(sa, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sy(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = sm(t) ? td.AppsIcon : sg[t.kind],
        o = (function (e, t) {
            if (sm(e)) return ej.intl.string(eb.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = sf[e.kind];
                return ej.intl.string(t ? n.server : n.personal);
            }
            return ej.intl.string(sd[e.kind]);
        })(t, n),
        c = n && t.kind in sf ? ej.intl.string(eb.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: sh.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: sh.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: sh.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(v.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: sh.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(v.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(sa, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sj, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: sh.PG, children: a }) : null,
        ],
    });
}
function sw(e) {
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
    return (0, i.jsxs)("div", {
        className: sh.aN,
        children: [
            (0, i.jsxs)("div", {
                className: sh.Lv,
                children: [(0, i.jsx)(x.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: sh.yF, role: "separator" }),
                            (0, i.jsx)(sy, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? sc.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eb.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = rO(e)) ? (0, rL.A)(t, r) : r$(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eb.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: r$,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: ej.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, i.jsx)(
                                                      sp,
                                                      { caption: n, children: (0, i.jsx)(sx, { labels: l }) },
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
                                                        let n = ej.intl.string(eb.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(ez.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: eZ(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(ez.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(ez.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                sp,
                                                                {
                                                                    className: sh.Iw,
                                                                    caption: ej.intl.formatToPlainString(
                                                                        eb.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: sh.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sv,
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
                                                            ? [ej.intl.string(eb.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [ej.intl.string(eb.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, i.jsx)(
                                                                    sp,
                                                                    {
                                                                        caption: ej.intl.string(eb.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sx, { labels: r }),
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
                                                              sp,
                                                              {
                                                                  caption: ej.intl.string(ej.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sb, { commands: e.commands }),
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
var sk = n(633075),
    sA = n(591410),
    sS = n(27399);
function sC(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([w.default], () => w.default.getCurrentUser()),
        r = a.useMemo(() => new sk.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sS.H,
              children: (0, i.jsx)(sA.A, {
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
var sI = n(443863);
function sN(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: ao(a.width * t, 1920), height: ao(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(i4, { projectId: n }),
            (0, i.jsx)("div", {
                className: sI.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": ac,
                    "--custom-conjure-plan-overlay-widget-end": ad,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sI.M7, onError: s }),
            }),
        ],
    });
}
function sE(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t5.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rx.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rb.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function s_(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sM(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await s_(50);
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
            className: o()(sI.nj, sI.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(au) },
            children: (0, i.jsx)(sN, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sP(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rv._)(t, r);
    return s
        ? null
        : (0, i.jsx)(ti.D, {
              className: sI.xX,
              onClick: () => sE(t, [{ id: r, alt: l }], 0),
              "aria-label": ej.intl.string(eb.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sI.sN, onError: u }),
          });
}
function sR(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rv._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: p,
            labels: x,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([aR.Ay], () => aR.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aT.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: aT.map((e) => ej.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ej.intl.string(eb.default.mjryK4),
        y = ej.intl.string(eb.default["rPpf5/"]),
        { generateImage: w } = (0, iY.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sM, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sI.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(ti.D, {
                      className: o()(sI.xX, sI.nj, { [sI.qQ]: 0 === p }),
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
                                  t = await (0, t5.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), s_(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, rx.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rb.B)(n, l) },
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
                      "aria-label": ej.intl.string(eb.default.TvAPIm),
                      children:
                          null == s
                              ? null
                              : 0 === p
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sI.Ac, onError: d })
                                : (0, i.jsx)(sN, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sI._4,
                      role: "group",
                      "aria-label": ej.intl.string(eb.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, i.jsx)(
                              ti.D,
                              {
                                  className: o()(sI.c, { [sI.Cw]: p === t }),
                                  "aria-pressed": p === t,
                                  onClick: () => b(t),
                                  children: (0, i.jsx)(v.E, {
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
function sT(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rv._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(ti.D, {
                  className: sI.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sI.rA, onError: u }),
              }),
          });
}
function sL(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ej.intl.formatToPlainString(eb.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sI.Op,
              children: (0, i.jsxs)("div", {
                  className: sI.uW,
                  children: [
                      (0, i.jsx)(v.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ej.intl.string(eb.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sI.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(sT, { projectId: t, id: r, alt: a, onOpen: () => sE(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function s$(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        h,
        g,
        { projectId: p, proposal: x, version: b, onApprove: j } = e,
        { botExchanges: y } =
            ((n = i5(x, ez.q7.APPLICATION_COMMANDS)),
            (l =
                i5(x, ez.q7.BOT) || n
                    ? null != x.bot
                        ? x.bot.interaction
                        : n && x.commands.some(i9)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : an(x, l, {
                              message: ej.intl.string(eb.default.J7qggf),
                              reply: ej.intl.string(eb.default.nqYtiy),
                              event: ej.intl.string(eb.default["05lU9W"]),
                          }),
                [x, l],
            )),
            { botInteraction: l, botExchanges: r }),
        w = (function (e, t) {
            let { widget_config: n, widget_preview: l = ab } = t,
                r = (0, c.bG)([ap.default], () => ap.default.locale),
                i = (0, c.bG)([e0.Ay], () => {
                    let t = e0.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(av);
                    return (
                        a.useEffect(() => {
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
                                  return null == a[e4.m.WIDGET_TOP] || null == a[e4.m.WIDGET_BOTTOM]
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
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return a.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(p, x),
        k = b?.superseded === !0,
        A = x.what_changed?.trim() ?? "",
        S =
            ((t = x.commands),
            a.useMemo(
                () =>
                    t
                        .filter((e) => "/" === rq(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        C =
            ((u =
                null == (s = as(x))
                    ? null
                    : (x.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = x.design_image) && o.id !== af(x)?.id ? o : null),
            (f = af(x)),
            (h =
                x.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? u),
            (g =
                x.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? u),
            {
                ui: null != d && null != h ? { experienceId: h, design: d } : null,
                overlay:
                    null != f && null != g ? { experienceId: g, design: f, size: eK(x.overlay_widget ?? null) } : null,
            }),
        I = a.useMemo(
            () =>
                x.commands.some(i9)
                    ? an({ ...x, bot: void 0 }, "commands", {
                          message: ej.intl.string(eb.default.J7qggf),
                          reply: ej.intl.string(eb.default.nqYtiy),
                          event: ej.intl.string(eb.default["05lU9W"]),
                      })
                    : [],
            [x],
        ),
        N = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(p)?.name, [p]),
        E = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(p)?.install_scope === "guild", [p]),
        _ = (0, c.bG)(
            [e0.Ay, l8.A],
            () => {
                let e = e0.Ay.getProject(p)?.guild_id;
                return null != e ? (l8.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        M =
            k && null != b
                ? ej.intl.formatToPlainString(eb.default.YZ3qJs, { version: b.version })
                : ej.intl.string(eb.default["3b6e7o"]),
        P = k ? (0, i.jsx)(n4, { children: ej.intl.string(eb.default.hF2c41) }) : null;
    return (0, i.jsxs)(n5, {
        title: M,
        meta: P,
        superseded: k,
        showLabel: ej.intl.string(eb.default.yD8EJS),
        hideLabel: ej.intl.string(eb.default.nSPGNb),
        bodyClassName: sI.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sI.Qs,
                children: (0, i.jsx)(sw, {
                    appName: N ?? x.experiences?.[0]?.name ?? "",
                    inServer: E,
                    guild: _,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(v.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(sa, { text: x.summary, commandNames: S }),
                            }),
                            (0, i.jsx)(sL, { projectId: p, proposal: x }),
                            "" !== A
                                ? (0, i.jsxs)("section", {
                                      className: sI.uW,
                                      children: [
                                          (0, i.jsx)(v.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: ej.intl.string(eb.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(v.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(sa, { text: A, commandNames: S }),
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
                                        e.id === C.ui?.experienceId
                                            ? (0, i.jsx)(sP, {
                                                  projectId: p,
                                                  design: C.ui.design,
                                                  alt: ej.intl.string(
                                                      null == (t = as(x)) ? eb.default["3/aHX6"] : ai[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === C.overlay?.experienceId
                                            ? (0, i.jsx)(sR, {
                                                  projectId: p,
                                                  design: C.overlay.design,
                                                  size: C.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != w ? (0, i.jsx)(sC, { ...w }) : null;
                            case "automod":
                                return null != x.automod && x.automod.examples.length > 0
                                    ? (0, i.jsx)(aQ, { automod: x.automod })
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
                                })(e, y, I);
                                return t.length > 0 ? (0, i.jsx)(sl, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: S,
                }),
            }),
            null == j || k
                ? null
                : (0, i.jsxs)("div", {
                      className: sI.qr,
                      children: [
                          (0, i.jsx)(m.$, {
                              variant: "primary",
                              size: "sm",
                              text: ej.intl.string(eb.default["6S+wRM"]),
                              onClick: () => {
                                  (rG(p, x), j());
                              },
                          }),
                          (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: ej.intl.string(eb.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
var sD = n(289565);
function sO(e) {
    let { onDismiss: t, children: n } = e;
    return null == t
        ? (0, i.jsx)("div", { className: sD.m, children: n })
        : (0, i.jsxs)("div", {
              className: sD.Z,
              children: [
                  n,
                  (0, i.jsx)(f.m, {
                      text: ej.intl.string(ej.t.WAI6xu),
                      asContainer: !0,
                      children: (0, i.jsx)(to.K, {
                          "aria-label": ej.intl.string(ej.t.WAI6xu),
                          icon: tD.XSmallIcon,
                          variant: "icon-only",
                          size: "sm",
                          onClick: t,
                      }),
                  }),
              ],
          });
}
function sq(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sF(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sq(t, e.status);
}
let sG = new WeakMap();
function sU(e) {
    let { projectId: t, publish: n } = e,
        l = (0, tz.A)(t, n);
    return (0, i.jsx)(m.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sz(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e2.Ay)(t);
    return null != l && sF(l, n)
        ? (0, i.jsx)(sO, {
              children: (0, i.jsxs)(lq.B, {
                  gap: 12,
                  align: "start",
                  children: [
                      (0, i.jsx)(sU, { projectId: t, publish: l }),
                      null != l.failure
                          ? (0, i.jsx)(v.E, {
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
var sB = n(303345),
    sK = n(416473),
    sW = n(289830);
function sH(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [e0.Ay],
                    () => {
                        let t = e0.Ay.getProject(e);
                        return null != t && (0, e0.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sK.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sB.A ? e.message : ej.intl.string(eb.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ej.intl.formatToPlainString(eb.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return ej.intl.formatToPlainString(eb.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? ej.intl.formatToPlainString(eb.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? ej.intl.formatToPlainString(eb.default["q4AgE/"], { count: t / 60 })
                          : ej.intl.formatToPlainString(eb.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(n2, {
        title: ej.intl.string(eb.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sW.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sW.z,
                    children: [
                        (0, i.jsx)(v.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, i.jsx)(v.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, i.jsx)(v.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: ej.intl.string(eb.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(v.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: ej.intl.string(eb.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, i.jsx)(v.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, i.jsx)(m.$, {
                          variant: "secondary",
                          size: "sm",
                          text: ej.intl.string(eb.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var sV = n(478016),
    sX = n(989271);
function sY(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(ti.D, {
        className: o()(sX.nM, { [sX.f1]: s, [sX.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ej.intl.formatToPlainString(eb.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sX.jo,
                children: [
                    n
                        ? (0, i.jsx)(sV.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sX.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(v.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sX.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, i.jsx)(v.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function sZ(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(n2, {
        title: ej.intl.string(eb.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                sY,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var sQ = n(313537),
    sJ = n(125372);
let s0 = {
        add_to_server: eb.default["7SD3ul"],
        remove_from_server: eb.default.ErhKil,
        change_server: eb.default["1E5/ay"],
    },
    s1 = {
        add_to_server: eb.default["Wy+mGW"],
        remove_from_server: eb.default.vUWHZe,
        change_server: eb.default.MfnSEe,
    };
var s2 = n(404938),
    s3 = n(733791),
    s4 = n(680032),
    s5 = n(624048),
    s7 = n(947275),
    s6 = n(127062),
    s8 = n(280645),
    s9 = n(177953),
    ue = n(950305),
    ut = n(152367),
    un = n(664121),
    ul = n(32924);
let ur = {
    bots: tp.RobotIcon,
    channels: td.AppsIcon,
    test_app: s6.BeakerIcon,
    profile_widget: s8.IdCardIcon,
    overlay: tg.GameControllerIcon,
    automod: so.ShieldIcon,
    collaboration: s9.GroupIcon,
    only_you: ue.UserIcon,
    location: ut.MagicWandIcon,
    server: un.ServerIcon,
    settings: h.SettingsIcon,
};
function ui(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(lq.B, {
        gap: 8,
        children: [
            (0, i.jsx)(v.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ej.intl.string(eb.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: ul.aP,
                children: t.map((e) => {
                    let t = ur[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: ul.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: ul.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(v.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function ua(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tN.GO)(e.id), [e.id]);
            let i = (0, s3.Bs)(e.id),
                s = (0, c.bG)(
                    [e0.Ay, tG.A],
                    () => {
                        let t = tG.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                e0.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                g = a.useMemo(() => (0, s4.wJ)(e, d, f), [e, d, f]),
                p = a.useCallback(async () => {
                    (n(!0), r(null), o({ target: i, hasPreviewBuild: s }), (0, s5.u6)(e.id));
                    try {
                        await (0, tN.kY)(e.id);
                    } catch {
                        return ((0, s5.MX)(e.id), r(ej.intl.string(eb.default["d+wTRF"])), o(null), n(!1), null);
                    }
                    (n(!1), (0, s7.Ay)(e, "removed"));
                    let t = e0.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ej.intl.formatToPlainString(t ? eb.default.tOu7uv : eb.default.TWYUzf, { app: h });
                }, [h, s, i, e]);
            return {
                appName: h,
                rows: g,
                destructive: m,
                keptChannels: null == d ? null : (0, s3.Mi)(d),
                pending: t,
                error: l,
                submit: p,
            };
        })(t),
        { appName: s, rows: u, destructive: o, keptChannels: f, pending: m, error: h } = r;
    return (0, i.jsx)(s2.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: ej.intl.formatToPlainString(eb.default.cAxBIL, { app: s }),
        notice: null == h ? void 0 : { type: "critical", message: h, role: "alert" },
        actions: [
            { text: ej.intl.string(ej.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ej.intl.string(eb.default.ErhKil),
                variant: o ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eR.s7)(),
                        (0, eD.n0)(t.id, s, { kind: "wand" }));
                },
                loading: m,
                disabled: m,
            },
        ],
        children: (0, i.jsxs)(lq.B, {
            gap: 12,
            children: [
                (0, i.jsx)(ui, { rows: u }),
                null != f ? (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: f }) : null,
            ],
        }),
    });
}
var us = n(691885);
function uu(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, sJ.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: f, pending: m, error: h } = r,
        g = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lJ.Ay, { guild: e, size: lJ.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(s2.a, {
        transitionState: n,
        onClose: l,
        title: ej.intl.formatToPlainString(u ? eb.default.M4jq44 : eb.default.PE4egI, { app: s }),
        notice: null != h ? { type: "critical", message: h, role: "alert" } : void 0,
        actions: [
            { text: ej.intl.string(ej.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: m },
            {
                text: ej.intl.string(u ? eb.default.MHSKBb : eb.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, d.P0)({ text: e, variant: "success" }),
                        (0, eR.s7)(),
                        (0, eD.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: m,
                disabled: null == c || m,
            },
        ],
        children: (0, i.jsxs)(lq.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(us.l, {
                          label: ej.intl.string(eb.default.Uq5hU9),
                          options: g,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: m,
                          fullWidth: !0,
                      })
                    : null,
                f.length > 0 ? (0, i.jsx)(ui, { rows: f }) : null,
            ],
        }),
    });
}
function uo(e) {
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
        h,
        g,
        p,
        { projectId: x, change: b, current: j, onReply: y } = e,
        {
            project: w,
            action: k,
            done: A,
            note: S,
        } = ((n = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(x), [x])),
        (l = (0, sQ.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === b.action ? b.guild_id : l),
        (a = (0, c.bG)([l8.A], () => l8.A.getGuild(t)?.name, [t]) ?? ej.intl.string(eb.default["6bhivN"])),
        (s = (0, sJ.Y3)(x).length > 0),
        (u =
            (0, c.bG)(
                [rJ.A],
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
                    })(rJ.A.getMessages(x), b, l),
                [x, b, l],
            ) &&
            null != n &&
            ("remove_from_server" === b.action ? !r : r)),
        (o = "change_server" !== b.action || null == b.guild_id || l === b.guild_id),
        (d = null != n && ("add_to_server" === b.action ? !r : r) && o && !u),
        (f = null != n && (0, e0.PV)(n)),
        (h = "remove_from_server" !== b.action),
        (g = d && f ? { kind: b.action, label: ej.intl.string(s0[b.action]), disabled: h && !s } : null),
        (p = null),
        d && !f
            ? (p = ej.intl.string(eb.default.Kt9exT))
            : g?.disabled === !0 && (p = ej.intl.string(eb.default.NXvmoQ)),
        { project: n, action: g, done: u ? ej.intl.formatToPlainString(s1[b.action], { server: a }) : null, note: p }),
        C = b.keep_label,
        I = j && null != k,
        N = I && null != C && null != y,
        E = A ?? (j ? S : null);
    return null != E || I
        ? (0, i.jsxs)(lq.B, {
              gap: 8,
              children: [
                  I
                      ? (0, i.jsxs)(lq.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(m.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: k.label,
                                    disabled: k.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != w &&
                                            (k?.kind === "remove_from_server"
                                                ? ((e = { project: w }),
                                                  (0, eR.qf)((t) => (0, i.jsx)(ua, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, eR.qf)((e) => (0, i.jsx)(uu, { ...e, ...t }))));
                                    },
                                }),
                                N
                                    ? (0, i.jsx)(m.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: C,
                                          onClick: () => y(C),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != E ? (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: E }) : null,
              ],
          })
        : null;
}
var uc = n(431527),
    ud = n(530557),
    uf = n(628284),
    um = n(290713),
    uh = n(383668),
    ug = n(782973),
    up = n(971824),
    ux = n(162052),
    uv = n(114339);
function ub(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([rQ.A], () => rQ.A.getSettings(e), [e]),
                i = il(e, l?.request ?? null, l?.askId),
                s =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: ej.intl.string(eb.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          ej.intl.formatToPlainString(eb.default["Z+FC3j"], {
                                              label: e,
                                              value: ej.intl.string(eb.default["w0Pnu+"]),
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
                                  body: ej.intl.string(eb.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: a.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                u = ir(s.ask, r),
                o = (0, rZ.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && r7(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === ug.B;
            return {
                state: u,
                copy: {
                    title: ej.intl.string(eb.default["jZjP+I"]),
                    open: ej.intl.string(eb.default.d49riY),
                    saved: ej.intl.string(eb.default.AxBLLy),
                    superseded: ej.intl.string(eb.default["+uXDk+"]),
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
        f = o()(uv.Nr, ux.XR, { [up.O]: l.awaiting }),
        h = o()(f, { [uv.rO]: l.entering }),
        g =
            l.tags.length > 0
                ? (0, i.jsx)(uc.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: ud.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, i.jsx)(
            "article",
            {
                className: h,
                children: (0, i.jsx)(v.E, {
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
                className: h,
                children: [
                    (0, i.jsx)(v.E, {
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        tag: "span",
                        children: d.title,
                    }),
                    g,
                ],
            },
            r,
        );
    if ("pending" === r) return (0, i.jsx)("article", { className: f, children: g }, r);
    if ("saved" === r)
        return (0, i.jsxs)(
            "article",
            {
                className: h,
                children: [
                    (0, i.jsxs)("div", {
                        className: uv.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: uv.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(uf.CircleCheckIcon, {
                                    size: "xs",
                                    color: nd.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, i.jsx)(v.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: uv.o1,
                        children: (0, i.jsx)(m.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ej.intl.string(ej.t.bt75uw),
                            onClick: () => ia(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let p = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(v.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, i.jsx)(uh.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            g,
        ],
    });
    return "button" === s
        ? (0, i.jsxs)("article", {
              className: f,
              children: [
                  p,
                  (0, i.jsx)("div", {
                      className: uv.o1,
                      children: (0, i.jsx)(m.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => ia(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(um.A, {
              projectId: t,
              scopeKeys: u.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, submit: r } = e;
                  return (0, i.jsxs)("form", {
                      className: f,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await r());
                      },
                      children: [
                          p,
                          t,
                          (0, i.jsx)("div", {
                              className: uv.o1,
                              children: (0, i.jsx)(m.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: ej.intl.string(eb.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var uj = n(919790),
    uy = n(908492),
    uw = n(165648);
function uk(e) {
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
        x = a.useMemo(() => (0, nK.Jf)(n, l), [n, l]),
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
            className: ll.pj,
            "data-live": !1,
            children: (0, i.jsx)(nY.A, {
                glyph: (0, i.jsx)(ib.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ej.intl.string(eb.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nK.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = iN(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        S = iT(w);
    return (0, i.jsxs)("ol", {
        className: ll.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nV.Ay, {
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
                let l = null != e.task.helperMark ? iI(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          iL,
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
            (0, i.jsx)(iH, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: ll.YO,
                      children: (0, i.jsx)(lt, { todos: j, provisional: d, agents: S, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uA(e) {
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
            settingsRequest: p,
            settingsAskId: x,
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
            onCardReply: R,
        } = e,
        T = a.useMemo(
            () => ij({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: L, lastStreamedMessage: $, showsClosingMessage: D, closingContent: O } = T,
        q = (0, c.bG)([rQ.A], () => null != rQ.A.getSettings(t), [t]),
        F = (S ? C : void 0) ?? T.attachmentsHost,
        G = D && !S,
        U = null == d ? null : (0, i.jsx)(uj.A, { projectId: t, attachments: d }),
        z = null == U ? null : (0, i.jsx)("div", { className: ll.MT, children: U }),
        B = k
            ? (0, i.jsx)(v.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return ej.intl.string(eb.default.Mv5OmK);
                          case "queued":
                              return ej.intl.string(eb.default["Po/2mi"]);
                          case "restarting":
                              return ej.intl.string(eb.default.Vj0woh);
                          default:
                              return ej.intl.string(eb.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, i.jsxs)("div", {
        className: ll.ue,
        children: [
            L.length > 0 && !S
                ? (0, i.jsx)("ol", {
                      className: ll.dO,
                      children: L.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: ll.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: uw.PT,
                                          children: (0, uy.U)(e.content, !0, {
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
                ? (0, i.jsx)(s$, { projectId: t, proposal: r, version: s, onApprove: w })
                : G
                  ? (0, i.jsxs)("div", {
                        className: o()(ll.ky, ux.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(uw.PT, ll.cW),
                                children: (0, uy.U)(O, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === F ? z : null,
                            B,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(ub, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && q ? (0, i.jsx)(ub, { projectId: t, kind: "settings", request: p, askId: x ?? "" }) : null,
            "standalone" !== F && ("closing" !== F || G) ? null : U,
            null != b ? (0, i.jsx)(sz, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(sZ, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(iX, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(uo, { projectId: t, change: M, current: P, onReply: R }) : null,
            null != E ? (0, i.jsx)(sH, { projectId: t, proposal: E, current: _ }) : null,
            G ? null : B,
        ],
    });
}
var uS = n(286251),
    uC = n(146806),
    uI = n(475358),
    uN = n(783977),
    uE = n(559647),
    u_ = n(140177),
    uM = n(339200),
    uP = n(234320),
    uR = n(191023),
    uT = n(285796),
    uL = n(922329),
    u$ = n(153171);
function uD(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(uL.p, {
        name: ej.intl.string(eb.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nx.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(uR.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nx.OY,
                    children: (0, i.jsx)(l$.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, i.jsx)(v.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: ej.intl.string(eb.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: u$.o1,
            onClick: () => {
                ea(t)?.active === !1 ? ed(t) : es(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ej.intl.string(eb.default.N852dj),
            children: (0, i.jsx)(uT.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uO(e) {
    let { send: t } = e;
    return (0, i.jsxs)(uL.p, {
        compact: !0,
        name: ej.intl.string(eb.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(v.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: ej.intl.string(eb.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(b.y, { type: b.t.SPINNING_CIRCLE_SIMPLE, className: u$.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(lD.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ej.intl.string(eb.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uq = n(495642);
function uF(e) {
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
        (0, i.jsx)("span", { className: o()(uq.hN, { [uq.Oo]: n }), "aria-hidden": !0 })
    );
}
var uG = n(950189),
    uU = n(347111),
    uz = n(120234),
    uB = n(901173),
    uK = n(161431),
    uW = n(695184),
    uH = n(661191),
    uV = n(502472);
function uX(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uV.yv)(l),
        s = (0, c.bG)([e9.default], () => e9.default.getId()),
        u = null != l && (0, ez.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && uW.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [l6.Ay, l8.A, w.default],
            () => {
                if (null == o) return [];
                let e = null != u ? l8.A.getGuild(u) : null,
                    t = (t) => (0, uB.mO)(t, o, null != e ? l6.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uH.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : l6.Ay.getMemberIds(e.id)
                                  .map((e) => w.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (l6.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              l9.$3({ permission: lA.xBc.MANAGE_GUILD, user: l, context: e })),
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
var uY = n(957071),
    uZ = n(927659),
    uQ = n(351906),
    uJ = n(407653),
    u0 = n(322915);
function u1(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([uQ.A], () => uQ.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      uZ.Ay.User,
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
                      uZ.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(uJ.A, { projectId: n, file: e.file, className: u0.Vk }),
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
    return (0, i.jsx)(uZ.Ay, {
        id: t,
        className: u0.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ej.intl.string(eb.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(u2, { titleId: o, title: ej.intl.string(eb.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(u2, { titleId: d, title: ej.intl.string(eb.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function u2(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(v.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: u0.Gf, children: n }),
            l,
        ],
    });
}
var u3 = n(719442),
    u4 = n(355622),
    u5 = n(408018),
    u7 = n(186306),
    u6 = n(323350),
    u8 = n(35277),
    u9 = n(68059),
    oe = n(267102),
    ot = n(259691);
let on = (0, aI.createChannelRecord)({ id: "1", type: lA.rbe.DM });
function ol(e) {
    let t = uM.VW.end(e, []);
    return { anchor: t, focus: t };
}
function or(e) {
    return (0, u6.WO)(uM.VW.richValue(e), { mode: "raw" });
}
function oi(e, t) {
    ((e.children = (0, u5.x7)(t)), (e.selection = ol(e)), e.onChange());
}
function oa(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ih.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(ot.A, { attachmentId: r }), n] });
}
var os = n(366811);
function ou(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function oo(e) {
    let t = os.A.getState().path;
    return ou(window.location.pathname, e) && (null == t || ou(t, e));
}
function oc(e, t) {
    return null != t && (0, t3.vq)(e) && t.contains(e);
}
var od = n(497437),
    of = n(465410);
let om = "body-md/normal",
    oh = null;
function og(e) {
    let { text: t, offering: n, typed: l } = e,
        [r, s] = a.useState(t),
        u = a.useRef(null),
        d = a.useRef(null),
        f = a.useRef(0),
        [m, h] = a.useState(0),
        [g, p] = a.useState(0),
        [x, b] = a.useState({ frontFrom: 1e3, frontTo: 1e3, backFrom: 1e3, backTo: 1e3 });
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
            (p(a + i), h(s));
            let o = s + a,
                c = Math.max(n, l.offsetWidth) + i + a,
                f = 0 === c ? 1 : s / c,
                m = 0 === c ? 1 : o / c;
            b({
                frontFrom: 1e3 * (0, uC._R)(f),
                frontTo: 1e3 * (0, uC._R)(m),
                backFrom: 1e3 * (0, uC.T)(f),
                backTo: 1e3 * (0, uC.T)(m),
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
        S = a.useCallback(() => {
            (k(A.current ? (n ? "through" : "out") : n ? "in" : null), y((e) => e + 1));
        }, [n]);
    a.useEffect(() => {
        A.current = n;
    }, [n, t]);
    let C = "in" === w ? x.backFrom : x.frontFrom,
        I = "out" === w ? x.frontTo : x.backTo,
        N = (0, c.bG)([aR.Ay], () => aR.Ay.useReducedMotion),
        E = t === ej.intl.string(eb.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(od.VT, { [od.qk]: l }),
            style: l
                ? {
                      insetInlineStart: m,
                      "--custom-cap-wipe-delay": `${C}ms`,
                      "--custom-cap-wipe-duration": `${Math.max(1, I - C)}ms`,
                  }
                : void 0,
            "data-revealed": t ? "" : void 0,
            "data-wipe": l && j > 0 && null != w ? j % 2 : void 0,
            "data-wipe-kind": l ? (w ?? void 0) : void 0,
            children: (0, i.jsx)(uI.e, { shortcut: "tab", className: od.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(uS.o, {
                text: t,
                variant: om,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(od.xM, { [od.s2]: l }),
                onStart: S,
                onComplete: () => s(t),
            }),
            M(od.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: od.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(v.E, { variant: om, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: od.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(v.E, { variant: om, tag: "span", className: od.xM, children: t }),
                          M(od.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let op = a.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: s,
                aiPaused: u = !1,
                running: d,
                restoring: m = !1,
                onSend: h,
                onInterrupt: g,
                escapeScopeRef: p,
                onUploadFile: x,
                onApprove: v,
                onImport: b,
                onSendToOtherProjects: j,
                suggestion: y,
                questionOpen: w = !1,
                secretPending: k = !1,
                hasPendingContext: A = !1,
                onDraftHasTextChange: S,
                modelSettings: C,
                onModelSettingsChange: I,
                visible: N = !0,
            } = e,
            E = s && !u,
            _ = (function (e) {
                let t = a.useContext(oe.Ay),
                    [n] = a.useState(() => {
                        let n = (0, u3.ie)();
                        return (
                            (n.children = (0, u5.x7)(e)),
                            (n.selection = ol(n)),
                            (0, u9.a)({
                                editor: n,
                                chatInputType: u4.oU.GENERIC_RICH_TEXTAREA,
                                channel: on,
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
                                    for (let [t, l] of uM.VW.nodes(e, { at: [], match: uM.l5.isText }))
                                        for (let e of t.text.matchAll(ih.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u7.o.withMergedEntry(e, () =>
                                            uM.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    u8.b.textToVoid(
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
            })(ix.A.getDraft(r)),
            [M, P] = a.useState(() => or(_));
        (0, uz.N$)(M);
        let R = a.useRef(M),
            [T, L] = a.useState(null),
            D = a.useCallback(() => {
                let e = or(_);
                (e !== R.current && ((R.current = e), (0, uU.I)(r, e), P(e)),
                    L(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uM.ZF.isCollapsed(t)) return null;
                            let [n] = uM.VW.node(e, t.anchor.path);
                            return uM.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(_),
                    ));
            }, [_, r]),
            O = a.useCallback((e) => oi(_, e), [_]),
            q = "" !== M.trim();
        a.useEffect(() => S?.(q), [q, S]);
        let F = a.useRef(r);
        a.useLayoutEffect(() => {
            F.current !== r && ((F.current = r), oi(_, ix.A.getDraft(r)));
        }, [_, r]);
        let G = (0, c.bG)([aR.Ay], () => aR.Ay.isSubmitButtonEnabled),
            [U, z] = a.useState(!1),
            [B, W] = a.useState(!1);
        (a.useEffect(() => {
            d ? W(!1) : (U && W(!0), z(!1));
        }, [d, U]),
            a.useEffect(() => {
                if (!B) return;
                let e = setTimeout(() => W(!1), ov);
                return () => clearTimeout(e);
            }, [B]));
        let {
                drafts: H,
                addFiles: V,
                pasteFiles: X,
                removeDraft: Y,
                settled: Z,
                takeRefs: Q,
            } = (0, t8.FM)({ projectId: r, surface: "chat", onUploadFile: x }),
            J = er.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && ee(t);
            }),
            et = er.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            en = a.useRef(et);
        a.useEffect(() => {
            let e = en.current;
            ((en.current = et), E && null != e && null != et && et !== e && uM.VW.focus(_));
        }, [et, E, _]);
        let el = a.useRef(0),
            [ei, eu] = a.useState(0),
            ef = a.useRef(0),
            em = a.useCallback(() => {
                ((ef.current += 1), eu(ef.current));
            }, []),
            eh = a.useCallback(() => eu(0), []);
        ((t = (e) => {
            var t;
            let n;
            (O(
                ((t = R.current),
                "" === (n = t.trimEnd())
                    ? e
                    : `${n}
${e}`),
            ),
            E)
                ? (cancelAnimationFrame(el.current),
                  (el.current = requestAnimationFrame(() => {
                      (uM.VW.focus(_), (_.selection = ol(_)), _.onChange(), em());
                  })))
                : em();
        }),
            (n = a.useSyncExternalStore(ek, () => ey)),
            (l = a.useRef(t)),
            a.useLayoutEffect(() => {
                l.current = t;
            }),
            a.useEffect(() => {
                N && null != n && n === ey && n.projectId === r && ((ey = null), l.current(n.text));
            }, [n, r, N]),
            a.useEffect(() => () => cancelAnimationFrame(el.current), []));
        let eg = "" !== M.trim() || H.length > 0 || A || J,
            ep = E && eg && Z,
            [ex, ev] = a.useState(null);
        a.useEffect(() => {
            if (null == ex) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => ev(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [ex]);
        let ew = (0, uK.rU)(r),
            [eS, eC] = a.useState(null),
            [eI, eN] = a.useState(0),
            eE = a.useMemo(() => (null != T && E ? (0, uB.OG)(T, T.length) : null), [T, E]),
            e_ = eE?.start ?? null;
        a.useEffect(() => {
            null == e_ ? eC(null) : (0, uK.IP)(r);
        }, [e_, r]);
        let eM = e_ === eS ? null : eE,
            eP = uX(r, eM?.text ?? null),
            eR = uX(r, M.includes("@") ? "" : null, !1),
            eT = a.useMemo(() => (null == eM ? [] : (0, uB.l$)(eP, ew, eM.text)), [eM, eP, ew]),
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
                            (u8.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                u8.b.insertText(e, `${n} `));
                        })(_, eM.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eT, eM, _],
            ),
            eF = a.useCallback(() => {
                if (!ep) return;
                let e = Q(),
                    t = J
                        ? (function (e) {
                              let t = ea(e);
                              if (null == t || !ee(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? eo(e);
                              return (
                                  ea(e)?.active === !1
                                      ? ed(e)
                                      : es(e, (e) => ({ ...e, history: K, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: i, messageKey: a } = (0, eA.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (la.set(a, s),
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
                                              capture: (t) => (0 === t ? l : eo(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = nT(e),
                                                              r = nT(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              nR(r.ctx, t, e),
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
                                              send: (n) => (0, eA.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      lu(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (la.delete(a),
                                                          window.setTimeout(() => {
                                                              (lu(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                h((0, uB.wl)(M, eR), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == oh && (oh = document.createElement("canvas").getContext("2d"));
                    let a = oh;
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
                })(oj(eH.current), e2.current, (0, uB.Lj)(M));
                ("" !== n && ev(n), O(""), eC(null));
            }, [ep, J, r, M, eR, h, Q, O]),
            eG = a.useCallback(
                (e) => {
                    (e.preventDefault(), eF());
                },
                [eF],
            ),
            eU = a.useCallback(() => {
                null != g && !U && (z(!0), g(), E && uM.VW.focus(_));
            }, [g, U, E, _]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = oc(document.activeElement, l?.current);
                    function r(t) {
                        e = oc(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" === t.key &&
                            !t.isComposing &&
                            oo(n) &&
                            ea(n)?.active !== !0 &&
                            !$(n).active &&
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, t3.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!oc(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
        })({ active: d && null != g && N, projectId: r, scopeRef: p, onEscape: eU });
        let ez = (d && null != g) || B,
            eB = null == y || "" !== M || !E || m || A ? null : y,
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
                    if ("Escape" === e.key && ea(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), ec(r));
                        return;
                    }
                    if ("Escape" === e.key && d && null != g && oo(r)) {
                        (e.preventDefault(), e.stopPropagation(), eU());
                        return;
                    }
                    if ("Tab" === e.key && !e.shiftKey && null != eB) {
                        (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), O(eB));
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != v && (e.preventDefault(), v());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eF());
                },
                [eF, v, d, g, eU, eB, O, e$, eT.length, eD, eq, eM, r],
            ),
            eW = a.useCallback(
                (e) => {
                    E && X(e);
                },
                [E, X],
            );
        (0, uP.Vo)({
            event: lA.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eW(t);
            },
        });
        let eH = a.useRef(null),
            eV = a.useCallback(() => {
                let e = R.current;
                j?.((0, uB.Lj)(e), () => {
                    R.current === e && O("");
                });
            }, [j, O]),
            [eX, eY] = a.useState(0),
            [eZ, eQ] = a.useState(!1);
        a.useEffect(() => {
            if (0 === M.length) return void eQ(!1);
            let e = oj(eH.current);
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
            let t = setTimeout(() => eQ(!1), ox);
            return () => clearTimeout(t);
        }, [M]);
        let eJ = a.useMemo(() => ({ "--custom-glow-x": `${eX}px` }), [eX]),
            e0 = eZ ? ` ${od.EB}` : "",
            e1 = m
                ? ej.intl.string(eb.default.qqlUiW)
                : u
                  ? ej.intl.string(eb.default.Z0hyNL)
                  : E
                    ? A
                        ? ej.intl.string(eb.default.knUjL3)
                        : J
                          ? ej.intl.string(eb.default["6rXxwa"])
                          : k
                            ? ej.intl.string(eb.default.VxH5vv)
                            : w
                              ? ej.intl.string(eb.default.IevBEw)
                              : ej.intl.string(d ? eb.default["0BJa/0"] : eb.default.TEeU7z)
                    : ej.intl.string(eb.default.zZ9NgM),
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
            e6 = null != eB,
            e8 = ex ?? eB ?? e1,
            e9 = "" === M && "" !== e8;
        return (0, i.jsxs)("form", {
            onSubmit: eG,
            className: od.DA,
            children: [
                e$
                    ? (0, i.jsx)(u1, {
                          id: eO,
                          projectId: r,
                          suggestions: eT,
                          selectedIndex: eD,
                          onHover: eN,
                          onSelect: eq,
                      })
                    : null,
                H.length > 0 || J
                    ? (0, i.jsxs)("div", {
                          className: od.lN,
                          children: [
                              H.map((e) => (0, i.jsx)(t8.Nl, { draft: e, onRemove: Y }, e.localId)),
                              J ? (0, i.jsx)(uD, { projectId: r }) : null,
                          ],
                      })
                    : null,
                ei > 0
                    ? (0, i.jsx)("span", {
                          className: od.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uF, { onDone: eh }, ei),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${od.wg} ${od.LP}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${od.wg} ${od.L3}${e0}`, style: eJ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: od.VA,
                    ref: eH,
                    children: [
                        (0, i.jsx)(uY.A, {
                            navId: "conjure-composer-attach",
                            disabled: !E,
                            buttonClassName: `${od.Y0} ${od.nu}`,
                            iconClassName: od.Qu,
                            onAddFiles: V,
                            onImport: b,
                            onSendToOtherProjects: null != j ? eV : void 0,
                        }),
                        e9
                            ? (0, i.jsx)("div", {
                                  ref: e4,
                                  className: od.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      og,
                                      { text: e8, offering: e6 && null == ex, typed: null != ex },
                                      N ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(nQ.A, { id: e7, children: ej.intl.string(eb.default.ldNl9x) }),
                        (0, i.jsx)(ih.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(u_.A, {
                                editor: _,
                                containerClassName: o()(od.sq, of.dv),
                                className: od.jp,
                                readOnly: !E,
                                canFocus: E,
                                onChange: D,
                                onBlur: () => L(null),
                                onKeyDown: eK,
                                onPaste: eW,
                                renderExtraElement: oa,
                                "aria-labelledby": e7,
                                "aria-describedby": e9 ? e5 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": e$,
                                "aria-controls": e$ ? eO : void 0,
                                "aria-activedescendant": e$ ? ((0, uZ.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e9 ? (0, i.jsx)(nQ.A, { id: e5, children: e1 }) : null,
                        (0, i.jsx)("div", {
                            className: od.Sz,
                            onMouseDown: ez ? ob : void 0,
                            children: ez
                                ? (0, i.jsx)(f.m, {
                                      text: ej.intl.string(eb.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${od.Y0} ${od.$E} ${od.PG}`,
                                          disabled: U || !d,
                                          onClick: eU,
                                          "aria-label": ej.intl.string(eb.default.wiguT0),
                                          children: (0, i.jsx)(ib.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : null != C && null != I
                                  ? (0, i.jsx)(uG.A, {
                                        settings: C.tierSettings,
                                        tiers: C.tiers,
                                        choices: C.choices,
                                        disabled: !E,
                                        onChange: I,
                                        className: `${od.Y0} ${od.$E}`,
                                        icon: (0, i.jsx)(uN.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        G
                            ? (0, i.jsxs)("div", {
                                  className: od.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: od.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: od.rt,
                                          disabled: !ep,
                                          "aria-label": ej.intl.string(eb.default.rxW2cl),
                                          children: (0, i.jsx)(uE.SendMessageIcon, {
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
    ox = 1500,
    ov = 1e3;
function ob(e) {
    e.preventDefault();
}
function oj(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oy = n(772461),
    ow = n(825484);
function ok(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: a } = n;
    return (0, i.jsxs)(lq.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": ej.intl.string(eb.default.W4DsVo),
        children: [
            (0, i.jsx)(v.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: ej.intl.string(eb.default.W4DsVo),
            }),
            (0, i.jsx)(v.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: ej.intl.format(eb.default.E4Gc7e, { host: r }),
            }),
            "" !== a
                ? (0, i.jsx)(v.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: ej.intl.format(eb.default["5poqiN"], { reason: a }),
                  })
                : null,
            (0, i.jsxs)(ow.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, i.jsx)(m.$, {
                        variant: "primary",
                        onClick: () => (0, oy.kA)(t, l, "once"),
                        text: ej.intl.string(eb.default.B05C3K),
                    }),
                    (0, i.jsx)(m.$, {
                        variant: "secondary",
                        onClick: () => (0, oy.kA)(t, l, "always"),
                        text: ej.intl.string(eb.default["rGv+om"]),
                    }),
                    (0, i.jsx)(m.$, {
                        variant: "secondary",
                        onClick: () => (0, oy.kA)(t, l, "deny"),
                        text: ej.intl.string(eb.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
function oA(e) {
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
var oS = n(986109);
let oC = a.createContext(null);
function oI(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(oC),
        [f, m] = a.useState(() => aR.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: o()(oS.xk, { [oS.g5]: f, [oS.Qo]: s, [oS.q3]: u }),
        children: n,
    });
}
function oN(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function oE(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != oN(e) || r);
}
var o_ = n(165963);
let oM = {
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
            if (!t || n || r || i || a || oE(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    oP = new Map(),
    oR = "live_behind";
var oT = n(880084),
    oL = n(722268);
function o$(e, t, n) {
    let l = a.useMemo(() => r0(t), [t]),
        { saved: r, superseded: i } = il(e, l, n),
        s = (0, c.bG)(
            [rQ.A],
            () => {
                let t = rQ.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : ir({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oD = n(985751);
function oO(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function oq(e) {
    return (
        (e.intake?.questions.length ?? 0) > 0 ||
        null != e.clarification ||
        null != e.appBuildRequest ||
        null != e.restoreProposal ||
        null != e.serverChange ||
        null != e.publishScheduleProposal
    );
}
function oF(e) {
    return oq(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let oG = [6e4, 9e4, 12e4];
var oU = n(292771);
function oz(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([aR.Ay], () => aR.Ay.useReducedMotion),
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
            className: oU.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(oU.qd, e.leaving ? oU.dv : oU.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oB = n(247171);
function oK(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oB.row, r),
        children: [
            (0, i.jsx)(v.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oB.gutter, oB[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oB.content, children: a }),
        ],
    });
}
var oW = n(830205);
function oH(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oK, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oW.aK,
        children: (0, i.jsxs)("div", {
            className: oW.n8,
            children: [
                (0, i.jsx)(v.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oW.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: oW.X8,
                          children: (0, i.jsx)(f.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(to.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: tD.XSmallIcon,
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
function oV(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        s = a.useRef(!1),
        u = a.useRef(!1);
    if (null == n || null == r) return null;
    let o = "allow" === r ? (l ?? n) : n,
        c = (0, e1.PR)(o),
        f = c.join(", "),
        m = c.length,
        h = async () => {
            if (null != l && !s.current) {
                s.current = !0;
                try {
                    await t$(t, l);
                } catch {
                    (0, d.P0)({ text: ej.intl.string(eb.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    s.current = !1;
                }
            }
        },
        g = () => {
            !u.current &&
                ((u.current = !0),
                (0, eA.dv)(
                    t,
                    ej.intl.formatToPlainString(eb.default.tPn7DK, { permissions: (0, e1.PR)(n).join(", ") }),
                ) || (u.current = !1));
        };
    return (0, i.jsx)(oH, {
        icon: so.ShieldIcon,
        children:
            "turned_off" === r
                ? ej.intl.format(eb.default["R/h9HT"], { permissions: f, count: m, onRemove: g })
                : "remove" === r
                  ? ej.intl.format(eb.default.SKdPYf, { permissions: f, count: m, onRemove: g })
                  : "allow_or_remove" === r
                    ? ej.intl.format(eb.default.cfst54, { permissions: f, onAllow: h, onRemove: g })
                    : ej.intl.format(eb.default.wROpSg, { permissions: f, onAllow: h }),
    });
}
var oX = n(443865),
    oY = n(716502);
function oZ(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oK, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oY.Nr,
        children: (0, i.jsxs)("section", {
            className: oY.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: oY.X8,
                          children: (0, i.jsx)(f.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(to.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: tD.XSmallIcon,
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
function oQ(e) {
    let { children: t } = e;
    return (0, i.jsx)(v.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oY.DD,
        children: t,
    });
}
function oJ(e) {
    let { children: t } = e;
    return (0, i.jsx)(v.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oY.rf,
        children: t,
    });
}
function o0(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: oY.o1, children: t });
}
let o1 = {
    ...oM,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(oZ, {
            icon: oX.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(oQ, { children: ej.intl.string(eb.default.OJlbhX) }),
                (0, i.jsx)(oJ, { children: ej.intl.string(eb.default["3vJBni"]) }),
                (0, i.jsx)(o0, {
                    children: (0, i.jsx)(m.$, {
                        variant: "primary",
                        size: "sm",
                        text: ej.intl.string(eb.default["U/bLzU"]),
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
var o2 = n(95635);
function o3(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, tz.A)(t, n);
    return (0, i.jsx)(oH, {
        icon: o2.UploadIcon,
        onDismiss: l,
        children: ej.intl.format(eb.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let o4 = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && oE(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, i.jsx)(oV, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: oN(n),
                copy: (function (e) {
                    if (!oE(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = oN(e);
                    return null != t && null != n && l4.aI(l4.iu(t), l4.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || l4.aI(l4.iu(l), l4.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: oR,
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
                (null != n.publishCta && sF(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oR)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(o3, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    o1,
];
var o5 = n(817921);
function o7(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s = (function (e, t, n, l, r) {
                    let i,
                        s = (0, e2.Ay)(e),
                        u = (0, c.bG)([w.default], () => w.default.getCurrentUser()?.id),
                        o = t.at(-1),
                        d = null != o ? Math.max(o.created_at, o.finished_at ?? 0, o.settled_at ?? 0) : null,
                        f = (0, oL.Jm)(e),
                        m = null != f ? Math.max(d ?? 0, f) : null,
                        h = Math.max((0, oD.r)(d, r), (0, oD.r)(m, r)),
                        g = null != (0, rU.pL)(e),
                        p = (0, oL.$p)(e),
                        x = (0, c.bG)(
                            [tG.A],
                            () => tG.A.isProjectPublishing(e) || tG.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        v = (0, c.bG)(
                            [tG.A],
                            () => {
                                let t = tG.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, tY.l)(t);
                            },
                            [e],
                        ),
                        [b, j] = (0, c.yK)(
                            [e0.Ay, oT.Ay],
                            () => {
                                if (e0.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e1.Zu)(e0.Ay.getIntegrationStatus(e)),
                                    n = oT.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e1.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        y = a.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || oO(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, nW.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!oO(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, nW.BL)(n)) return n;
                                    if (!(0, nW.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != oA(t),
                        S = null == k || oF(k) ? null : k,
                        C = null == k || oq(k) || A ? null : k,
                        I = o?.projectEvent?.type === "remixed" ? o.projectEvent : null,
                        N = o$(e, I, o?.id),
                        E = I?.settings_keys?.length ?? 0,
                        _ = (0, c.bG)([rQ.A], () => E > 0 && null == rQ.A.getSettings(e), [E, e]),
                        M = (0, oy.WT)(e);
                    return {
                        projectId: e,
                        turn: S,
                        settledTurn: C,
                        publish: s,
                        pendingBotPermissions: b,
                        turnedOffBotPermissions: j,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, nW.Ji)(t)) || !!(0, nW.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !oF(k)) &&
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
                        settledTurns: y,
                        messagesSinceShown: (n) => {
                            let l = oP.get(`${e}:${n}`);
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
                        isDismissed: (t) => (0, o_.VS)(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, oG);
            ((0, o_.$p)(),
                (i = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    i && (0, o_.qv)(oM, t);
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
                                oP.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                d.map((e) => ({
                    ...e,
                    options: { context: s, dismiss: null != e.tip.dismissal ? () => (0, o_.qv)(e.tip, t) : void 0 },
                }))
            );
        })(o4, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(oI, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: o5.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(oz, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var o6 = n(52133),
    o8 = n(345942),
    o9 = n(727419),
    ce = n(576705);
function ct(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            ej.intl.format(n ? eb.default.esEGL5 : eb.default["XrN+Bg"], {
                onOpen: () => o9.A.open(t, lA.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var cn = n(976860);
function cl(e) {
    return (0, c.bG)([e0.Ay, aA.A], () => {
        let t = e0.Ay.getProject(e);
        return null == t ? "" : (aA.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var cr = n(951465),
    ci = n(591836);
function ca(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = cl(s),
        d =
            null ==
            (a = (0, c.bG)([e0.Ay, l8.A], () => {
                let e = e0.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (l8.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([e0.Ay, tG.A, l8.A, ce.A], () => {
            let e = e0.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(ez.q7.AUTOMOD) === !0 ||
                    tG.A.getPublishStatus(s)?.surface === "automod",
                n = l8.A.getGuild(e.guild_id),
                l = null != n && ce.A.can(lA.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(v.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            ej.intl.format(
                ((t = u),
                (n = d?.name ?? null),
                (l = f.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? eb.default.ESu5eZ
                        : eb.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? eb.default.ZnQW4S
                          : eb.default.ev23Cw
                      : t.update
                        ? r
                            ? eb.default["LuS8a/"]
                            : eb.default.gQzuLC
                        : l
                          ? eb.default.KORRGl
                          : r
                            ? eb.default["/npn7F"]
                            : eb.default.MOrR29),
                {
                    name: o,
                    server: d?.name ?? "",
                    onOpenServer: () => {
                        null != d && (0, o8.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(ct, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(cs, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cs(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(e2.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tG.A, e0.Ay],
                    () => {
                        let r = tG.A.getPublishStatus(e),
                            i = e0.Ay.getProject(e);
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
                                (0, e0.jf)(i),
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
                      ? ej.intl.format(eb.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, i.jsx)(
                                    ti.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: ci.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, cn.pX)(lA.BVt.CHANNEL(t, n, l));
                                            })(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : ej.intl.format(eb.default["6/zJpD"], {
                            onSend: () => {
                                let e = (function (e, t) {
                                    let { publishedRevision: n, fallbackGuildId: l } = t,
                                        r = e0.Ay.getProject(e),
                                        i = null == r ? null : (0, e2.KL)(r, l);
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
                                null != e && (0, cr.A)(e);
                            },
                        }),
              ],
          });
}
var cu = n(73153),
    co = n(505527),
    cc = n(367790),
    cd = n(354777),
    cf = n(491182),
    cm = n(74096),
    ch = n(549587),
    cg = n(448368),
    cp = n(21299),
    cx = n(538355),
    cv = n(715628),
    cb = n(752636),
    cj = n(9842),
    cy = n(589022),
    cw = n(967198),
    ck = n(531685),
    cA = n(503275);
let cS = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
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
function cN(e, t) {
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
function cE(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([aR.Ay], () => aR.Ay.useReducedMotion),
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
                      for (; i > 0 && cN(t, i);) i--;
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
                                for (; u < t.length && u - s < 32 && cN(t, u);) u++;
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
var c_ = n(624479),
    cM = n(890377),
    cP = n(92446),
    cR = n(957565),
    cT = n(180227);
function cL(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(cT.QE, { [cT.Rn]: t }),
              children: (0, i.jsx)(a7.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          a7.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function c$(e) {
    return cR.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ej.intl.string(ej.t.JrGD7E), icon: c_.CopyIcon, onClick: () => (0, cR.C)(e) }]
        : [];
}
function cD(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ej.intl.string(eb.default.CXtLD2),
                          tooltip: ej.intl.string(eb.default.DOb1HM),
                          icon: cM.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ej.intl.string(eb.default.urZwpN),
                          icon: tD.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(cL, { groupStart: n, actions: [...r, ...c$(t)] });
}
function cO(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: ej.intl.string(eb.default.H8Jfhu), icon: ns.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cP.BugIcon, onClick: r }];
    return (0, i.jsx)(cL, { groupStart: n, actions: [...a, ...c$(t), ...s] });
}
var cq = n(767059);
let cF = (0, aI.createChannelRecord)({ id: "conjure-builder", type: lA.rbe.DM }),
    cG = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cU(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(cT.Yq, { [cT.x1]: t }), children: e });
}
function cz(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cB = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cK(e, t, n) {
    let { content: l } = (0, cx.A)(e, cB),
        r = a.useMemo(() => ((0, ih.aW)(e.content) ? (0, cd.z2)(uy.U, e, cB).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cF, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cm.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cv.A)(s, r);
}
function cW(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cp.m)(e, cF, t.usernameProfile, l),
        u = (0, cp.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cw.A], () => cw.A.getGuildId()),
        d = (0, c.bG)([w.default], () => w.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = w.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(cy.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let cH = { formatInline: !0, allowGameMentions: !0 };
function cV(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cx.A)(n, cH),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, ih.aW)(n.content) ? (0, cd.z2)(uy.U, n, cH).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cT.GV,
                              children: [
                                  (0, i.jsx)(p.ExperimentalDirectSelectIcon, {
                                      className: cT.Rj,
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
            [ly.A],
            () => ({
                isReplyAuthorBlocked: ly.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: ly.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, a4.X4)(n),
        m = (0, a4.X4)(t),
        h = cW(n);
    return (0, i.jsx)(cg.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cF,
        referencedMessage: { state: cj.a.LOADED, message: n },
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
function cX(e) {
    let { message: t, author: n } = e,
        l = cW(t);
    return (0, i.jsx)(ch.Ay, {
        message: t,
        channel: cF,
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
function cY(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, cA.vm)(l),
        c = a.useMemo(() => (0, a4.FT)(o, null), [o]),
        d = a.useMemo(() => P(t), [t]),
        f = d?.body ?? t,
        m = (0, uB.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, aC.Ay)({ channelId: cF.id, content: f, author: o });
            return (0, aS.rh)({ ...e, timestamp: cz(n, e.timestamp), state: lA.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              cZ,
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
function cZ(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = cK(t, l);
    return (0, i.jsx)(cf.A, {
        className: cT.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cX, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cT.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cT.GV,
                              children: [
                                  (0, i.jsx)(p.ExperimentalDirectSelectIcon, {
                                      className: cT.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cT.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cU(a, "" !== l),
        childrenButtons: (0, i.jsx)(cD, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cQ(e) {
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
        { text: f, revealing: m } = cE(t, { streaming: (0, c.bG)([ck.A], () => o && ck.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, a4.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, cA.vm)(p),
        v = a.useMemo(() => (null == r ? null : P(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, aC.Ay)({ channelId: cF.id, content: v?.body ?? r.content, author: x });
            return (0, aS.rh)({ ...e, id: r.id, timestamp: cz(r.createdAt, e.timestamp), state: lA.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cF.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, aC.Ay)({ channelId: cF.id, content: "", author: cG })),
        w = a.useMemo(
            () =>
                (0, aS.rh)({
                    ...y,
                    timestamp: cz(n, y.timestamp),
                    state: lA.cmJ.SENT,
                    ...(null != j ? { type: lA.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, cb.A)({ message: w, channel: cF, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        S = cK(k, f, cT.OS);
    return (0, i.jsxs)("div", {
        className: cT.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(cf.A, {
                className: cT.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cV, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: S,
                childrenAccessories: cU(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: cT.st, src: cq, alt: "" }) : null,
        ],
    });
}
var cJ = n(981879);
function c0(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, aS.rh)(
                    { ...(0, aC.Ay)({ channelId: cF.id, content: "" }), id: `conjure:${t}`, state: lA.cmJ.SENT },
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
                (cu.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cF.id,
                    messageId: l.id,
                    users: [cG],
                    emoji: e,
                    reactionType: co.v6.NORMAL,
                }),
                    cu.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cF.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: co.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cu.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cu.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: cJ.H,
            children: (0, i.jsx)(cc.A, {
                message: l,
                channel: cF,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var c1 = n(990779),
    c2 = n(155899);
function c3(e) {
    let { onSelect: t, onClose: n = tK.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(ta.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(ts.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(ts.Dr, {
                          id: "restore-version",
                          label: ej.intl.string(eb.default.H8Jfhu),
                          icon: ns.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(ts.Dr, { id: "view-trace", label: "View Trace", icon: cP.BugIcon, action: r })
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
                (0, eN.BQ)() && "assistant" === x.role && (0, nW.BL)(x)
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
                          for (let n of ((eC = { projectId: e, traceId: t }), [...eS])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(oI, {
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
                          void (0, tK.jA)(t, (e) => (0, i.jsx)(c3, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(cQ, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(cO, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uA, {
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
    c6 = n(677683),
    c8 = n(677690),
    c9 = n(159711);
function de(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([c6.A], () => c6.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lj.A, w.default, ly.A],
                () => {
                    let e = t?.status === "pinned" ? lj.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lb.m1)(e, w.default, ly.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ej.intl.string(eb.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(n2, {
              title: s,
              children: (0, i.jsx)(v.E, {
                  className: c9.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ej.intl.formatToPlainString(eb.default.gKe6Lw, { channelName: a ?? "" })
                          : ej.intl.string(eb.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(n2, { title: s, children: (0, i.jsx)(dt, { projectId: l }) });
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
            let n = (0, c.bG)([e0.Ay], () => e0.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [l7.A, ce.A],
                        () =>
                            null == t
                                ? []
                                : l7.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lA.rbe.GUILD_VOICE && ce.A.can(lA.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, c8.pk)(f.id, m);
                    (u(!1), t ? (0, c8.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, c8.tg)(e, { status: "skipped" }), [e]);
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
        h = (0, l0.A)(n, "voice"),
        g = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (h ?? []).filter((t) => e.has(t.value));
        }, [l, h]);
    return (0, i.jsx)("div", {
        className: c9.r,
        children: (0, i.jsxs)(lq.B, {
            gap: 12,
            children: [
                (0, i.jsx)(v.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ej.intl.string(eb.default["1vVBAw"]),
                }),
                g.length > 0
                    ? (0, i.jsx)(lh.Z, {
                          selectionMode: "single",
                          label: ej.intl.string(eb.default.peOi1H),
                          placeholder: ej.intl.string(eb.default["9+dfPT"]),
                          options: g,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => s(e),
                          errorMessage: o ? ej.intl.string(eb.default.d7EeAm) : void 0,
                          disabled: u,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, i.jsx)(v.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ej.intl.string(eb.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: c9.o,
                    children: [
                        (0, i.jsx)(m.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ej.intl.string(eb.default.Iw0l8o),
                            disabled: u,
                            onClick: f,
                        }),
                        g.length > 0
                            ? (0, i.jsx)(m.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: ej.intl.string(eb.default.FYI3qr),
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
                (0, cA.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([w.default], () => (null == l ? null : w.default.getUser(l)), [l]),
                i = (0, aE.tx)(r),
                s = cl(e),
                u =
                    (0, c.bG)([l8.A], () => (null == t.guild_id ? null : l8.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ej.intl.string(eb.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([l8.A], () => (null == o ? null : l8.A.getGuild(o)?.name), [o]),
                f = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != o) {
                        let e = d ?? t.moved_to_guild_name ?? ej.intl.string(eb.default.R1tPlP);
                        return null == f
                            ? ej.intl.format(eb.default.NVM0sD, { app: s, server: u, newServer: e })
                            : ej.intl.format(eb.default["/hlliy"], { app: s, server: u, newServer: e, ...f });
                    }
                    return null == f
                        ? ej.intl.format(eb.default.Lwsrhg, { app: s, server: u })
                        : ej.intl.format(eb.default.qqePfT, { app: s, server: u, ...f });
                case "bot_removed":
                    return null == f
                        ? ej.intl.format(eb.default.mT7EQG, { app: s, server: u })
                        : ej.intl.format(eb.default["lA/crI"], { app: s, server: u, ...f });
                case "preview_bot_removed":
                    return null == f
                        ? ej.intl.format(eb.default["4LVIeo"], { app: s, server: u })
                        : ej.intl.format(eb.default.YJOV6D, { app: s, server: u, ...f });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == f
                        ? ej.intl.format(eb.default["4VQfid"], { channel: e, server: u })
                        : ej.intl.format(eb.default.RlMIJN, { channel: e, server: u, ...f });
                }
                case "remixed":
                    return ej.intl.format(eb.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return ej.intl.string(eb.default.UGAfl9);
                case "staff_notice":
                    return t.message;
            }
        })(t, l, dn),
        s = o$(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(de, { projectId: t });
    let u = (0, i.jsx)(v.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(lq.B, {
              gap: 8,
              children: [u, (0, i.jsx)(ub, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let dr = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    ls.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ih.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cY, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(uj.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uO, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(c0, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, ig.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cQ, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(uj.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uk, {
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
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cQ, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(ca, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cQ, {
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
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uk, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oI, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uk, {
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
                (0, o6.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, o6.A)(e.row, t.row, ["message"]) &&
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
                (0, o6.A)(e.replyTo, t.replyTo) &&
                (0, o6.A)(e.planVersion, t.planVersion) &&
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
            stickToBottomRef: p,
            pinned: x,
            onUnpin: j,
            onPinToBottom: y,
            onScrollToBottom: k,
            handleRef: A,
            onShowsLatestChange: S,
        } = e,
        C = a.useRef(null),
        [I, N] = a.useState(null),
        E = a.useCallback((e) => {
            ((C.current = e), N(e));
        }, []),
        [_, M] = a.useState(null),
        P = a.useRef(0);
    a.useEffect(() => () => window.clearTimeout(P.current), []);
    let R = a.useCallback((e) => {
            (M(e), window.clearTimeout(P.current), (P.current = window.setTimeout(() => M(null), 1600)));
        }, []),
        T = (0, c.bG)([tG.A], () => tG.A.getPublishStatus(t)),
        L = (0, c.bG)([w.default], () => w.default.getCurrentUser()?.id),
        $ = a.useMemo(() => {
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
                        let i = !(0, nW.BL)(e),
                            a = ij({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nK.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nK.CT)(u, { turnActive: i }),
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
                                        turnActive: nH(e),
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
                        if (null != l) return sq(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sG.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sG.set(t, n)), n);
                      })),
                f,
            );
        }, [n, T, f]),
        D = a.useMemo(() => $.map((e) => e.key), [$]),
        [O, q] = a.useState(null),
        F = (function (e, t, n) {
            if (null == t) return du(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dc(e, t.endKey, t.end - 1) + 1,
                i = dc(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), du(e, i, r));
        })(D, O, x),
        G = a.useRef(F),
        U = a.useRef(D),
        z = a.useRef($),
        B = a.useRef(null),
        K = a.useRef(null),
        W = a.useRef(new Set()),
        H = a.useRef(null),
        V = a.useRef(!1),
        X = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = V.current ? df(C.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    a.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == I) return;
        let t = () => {
            V.current = !1;
        };
        for (let n of dd) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of dd) e.removeEventListener(n, t);
        };
    }, [g, I]);
    let Y = a.useCallback(() => {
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
        Z = a.useCallback(() => {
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
            })(U.current, G.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, eA.P6)(t) : null != n && q(n);
        }, [g, p, t]);
    a.useImperativeHandle(
        A,
        () => ({
            handleScroll() {
                (Y(),
                    q((e) => {
                        let t = G.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    Z());
            },
            recordAnchor: Y,
            showLatest(e) {
                if (((V.current = !1), null == G.current.endKey)) {
                    ((K.current = null), q(null), e?.());
                    return;
                }
                ((K.current = e ?? null), q(null));
            },
            snapshot() {
                let e = B.current;
                return null == e ? null : { window: G.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!U.current.includes(n.key)) return !1;
                (j(), (B.current = n));
                let l = G.current;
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
        [Y, Z, j, g],
    );
    let Q = a.useRef(null),
        J = a.useCallback(
            (e) => {
                var n;
                let l;
                ((Q.current = null), (V.current = !1));
                let r = C.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (j(), q(G.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let i = z.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eA.P6)(t) && (Q.current = e);
                    return;
                }
                (j(),
                    (K.current = () => {
                        (C.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            R(e));
                    }),
                    q(((n = U.current), du(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [R, j, t],
        );
    a.useEffect(() => {
        let e = Q.current;
        null != e && J(e);
    }, [$, J]);
    let ee = a.useCallback(() => {
        null != k ? k() : g.current?.scrollToBottom();
    }, [k, g]);
    a.useLayoutEffect(() => {
        if (null == I) return;
        let e = I.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), p.current)) return void ee();
                    (X(), Y());
                }
            });
        return (t.observe(I), () => t.disconnect());
    }, [I, X, Y, ee, p]);
    let et = null == F.endKey;
    (a.useLayoutEffect(() => S?.(et), [et, S]),
        a.useLayoutEffect(() => {
            ((G.current = F), (U.current = D), (z.current = $));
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
                    })(H, t, n);
            if (null != e && null != l) {
                let t = B.current,
                    n = -1;
                for (let e = $.length - 1; e >= 0; e--)
                    if (W.current.has($[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? $.slice(n + 1) : [],
                    a = null != L && i.some((e) => "user" === e.kind && e.message.user_id === L),
                    s = V.current && i.some((e) => "user" === e.kind);
                if (r && p.current && null != df(l)) (j(), q(G.current), (V.current = !0), X());
                else if (a || s) ((V.current = !1), y?.(), q(null), ee());
                else if (p.current) ee();
                else if (V.current) X();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = K.current;
                ((K.current = null), u?.(), Y(), Z());
            }
            W.current = new Set(D);
        }, [t, n, $, D, F.start, F.end, L, g, ee, p, j, y, X, Y, Z]));
    let en = a.useMemo(() => oA(n), [n]),
        el = a.useMemo(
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
        er = a.useMemo(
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
        ei = a.useMemo(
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
        es =
            (ea?.role !== "assistant" || null == ea.awaitingUser || null == ea.secretRequest
                ? null
                : (0, nW.BL)(ea)
                  ? ea.awaitingUser
                  : null) ?? void 0,
        eu = (0, c.bG)([rQ.A], () => rQ.A.getSettings(t)?.secrets, [t]),
        eo = (0, oy.WT)(t),
        ec = a.useMemo(() => (0, rZ.Mv)(n, eu), [n, eu]);
    if (!(0, nW.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(oS.x7, oS.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: oS.Ub, children: (0, i.jsx)(b.y, {}) }),
            });
        let e = "unavailable" === l ? eb.default.Td4Sf4 : eb.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: oS.x7,
            children: (0, i.jsx)(oI, { role: "assistant", children: (0, i.jsx)(cQ, { content: ej.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(oC.Provider, {
        value: W,
        children: (0, i.jsxs)("ol", {
            ref: E,
            className: oS.x7,
            children: [
                $.slice(F.start, F.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            dr,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && _ === n.id,
                                currentUserId: "user" === e.kind ? L : void 0,
                            },
                            e.key,
                        );
                    let l = n === ea;
                    return (0, i.jsx)(
                        dr,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? ei.get(n.in_reply_to) : void 0,
                            onJumpTo: J,
                            planVersion: el.get(n.render_id),
                            pickedIdeaIds: er.get(n.render_id),
                            secretRequestAwaiting: l ? es : void 0,
                            secretRequestStatus: ec.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === en ? d : void 0,
                            onRestoreVersion: m,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                et
                    ? eo.map((e) =>
                          (0, i.jsx)(
                              oI,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(cQ, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(ok, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != es && et
                    ? (0, i.jsx)(oI, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(cQ, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(v.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ej.intl.string(eb.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                et ? (0, i.jsx)(o7, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var dh = n(731084),
    dg = n(336288),
    dp = n(187447);
function dx(e) {
    let { activity: t, id: n } = e,
        l = (0, nB.j)(),
        { text: r, revealing: s } = cE(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            children: (0, i.jsx)(nG.Ch, {
                ref: u,
                onScroll: f,
                className: dp.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(uw.PT, dp.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: aO.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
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
        p = a.useId(),
        [x, b] = a.useState(null),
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
        y = ej.intl.string(j),
        w = j === dh.kx["0"],
        [k, A] = a.useState(m ?? y),
        S = (0, nB.j)();
    (l || (0, dh.E4)(y, k) || (!S && !w)) && k !== y && A(y);
    let C = a.useRef(y);
    (a.useEffect(() => {
        C.current = y;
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
        ((E.current = w), !w && (0, dh.E8)(N.current) && A(C.current));
    }, [w]),
        a.useEffect(() => {
            if (!S) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, dh.E8)(N.current) ? _.current + 1 : 0), A((0, dh.Ov)(_.current)))
                    : C.current !== N.current
                      ? A(C.current)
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
        }, [S]));
    let M = null != t && "" !== t.text,
        P = t?.session ?? null,
        R = M && null != P && x === P,
        T = a.useCallback(() => {
            M && null != P && b((e) => (e === P ? null : P));
        }, [M, P]),
        L = a.useCallback(() => b(null), []);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: R,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(dx, { id: p, activity: t }),
        children: () =>
            (0, i.jsxs)(ti.D, {
                innerRef: g,
                className: o()(dv.hF, M && dv.Xd),
                "aria-label": ej.intl.string(
                    r
                        ? eb.default.qqlUiW
                        : j === eb.default.j8tmjK
                          ? eb.default.j8tmjK
                          : w
                            ? dh.kx["0"]
                            : eb.default["Uuj/gh"],
                ),
                "aria-expanded": R,
                "aria-describedby": R ? p : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": ej.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dv.bl,
                        children: (0, i.jsx)(dg.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dv.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: S
                            ? (0, i.jsx)(uS.o, {
                                  ref: I,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dv.yE,
                              })
                            : (0, i.jsx)(v.E, {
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
    return (0, i.jsx)(v.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dw.$,
        "data-conjure-turn-timer": !0,
        children: (0, iE.C7)(l),
    });
}
function dA(e) {
    let { startedAt: t } = e,
        n = dy(t, "minute");
    return (0, i.jsx)(nQ.A, { role: "timer", children: (0, iE.Us)(n) });
}
var dS = n(885574),
    dC = n(242779),
    dI = n(436804);
function dN(e) {
    return e.toLocaleString();
}
function dE(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: dI.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: dI.mf,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(v.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dN((0, dC.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(v.E, {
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
        n = (0, dC.wU)(t.compaction),
        l = (0, dC.wU)(t.classifier),
        r = (0, dC.wU)(t.image),
        a = (0, dC.wV)(t.orchestrator, t.codegen),
        s = (0, dC.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: dI.si,
        role: "dialog",
        "aria-label": ej.intl.string(eb.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: dI.Q$,
                children: (0, i.jsxs)("div", {
                    className: dI.mf,
                    children: [
                        (0, i.jsxs)(v.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dN((0, dC.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(v.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dE, { label: ej.intl.string(eb.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dE, { label: ej.intl.string(eb.default.ANCEo3), usage: n }),
            (0, i.jsx)(dE, { label: ej.intl.string(eb.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dE, { label: ej.intl.string(eb.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: dI.mf,
                children: [
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ej.intl.string(eb.default["8OUg09"]),
                    }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dC.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dC.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dM(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(d_, { project: t }),
        children: (e) =>
            (0, i.jsx)(ti.D, {
                innerRef: n,
                className: dI.Y$,
                "aria-label": ej.intl.string(eb.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dS.CircleInformationIcon, {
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
        n = ej.intl.string(eb.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dP.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dP.wx,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(v.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(nG.Ch, {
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
              children: (0, i.jsx)(v.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dP.AS,
              children: [
                  (0, i.jsx)(v.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dP.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(lD.Q, {
                            variant: "secondary",
                            textVariant: "body-xs/medium",
                            text: ej.intl.string(l ? eb.default.nEMoeN : eb.default["W+la29"]),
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
    return (0, i.jsx)(tu.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dR, { queued: t }),
        children: (e) =>
            (0, i.jsx)(ti.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, i.jsx)(v.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: ej.intl.formatToPlainString(eb.default.REnNUn, { count: t.length }),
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
            queued: p,
        } = e,
        x = (0, eE.Zv)(t),
        b = (0, c.bG)([tG.A], () => tG.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, dh.E8)(e) || e === ej.intl.string(eb.default.mKK6wB) || e === ej.intl.string(eb.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, dh.uc)(h),
        A = null != s,
        S = s ?? (n ? l : void 0),
        C = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: d$.jf,
        children: [
            (0, i.jsxs)("div", {
                className: d$.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    C || u || x || b
                        ? (0, i.jsx)(db, {
                              activity: d,
                              compacting: f,
                              saving: m,
                              restoring: r,
                              remixing: A,
                              recalling: u,
                              controlling: x,
                              publishPending: b && C,
                              publishing: b,
                              spoken: j,
                              onSpokenChange: w,
                          })
                        : null,
                    null != S ? (0, i.jsx)(dk, { startedAt: S }) : null,
                ],
            }),
            null != S ? (0, i.jsx)(dA, { startedAt: S }) : null,
            0 === p.length ? null : (0, i.jsx)(dL, { queued: p, className: o()(d$.BP, d$.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: d$.BP,
                      children: [
                          (0, i.jsx)(v.E, {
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
                : (0, i.jsx)(v.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ej.intl.formatToPlainString(eb.default["tCo+ZM"], { status: (0, dh.Db)(g) }),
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
let dF = [ej.intl.string(eb.default["9w+Chc"]), ej.intl.string(eb.default.WAvmdq), ej.intl.string(eb.default.SKsrzl)];
function dG(e) {
    let t,
        n,
        {
            projectId: l,
            restoreState: r,
            onRestoreVersion: s,
            onImportProject: u,
            escapeScopeRef: o,
            visible: h = !0,
        } = e,
        g = (0, c.bG)([rJ.A], () => rJ.A.getMessages(l), [l]),
        p = (0, c.bG)([eA.Ay], () => eA.Ay.getConnState(l), [l]),
        x = (0, c.bG)([rJ.A], () => rJ.A.getProjectUsage(l), [l]),
        b = (0, c.bG)([rJ.A], () => rJ.A.getThinkingActivity(l), [l]),
        j = (0, c.bG)([rJ.A], () => rJ.A.isCompacting(l), [l]),
        y = (0, c.bG)([rJ.A], () => rJ.A.isSaving(l), [l]),
        w = (0, c.bG)([rM.A], () => rM.A.getModelSettings(l), [l]),
        k = a.useRef(null),
        A = a.useRef(null),
        S = a.useRef(null),
        I = a.useRef(null),
        {
            stickToBottomRef: N,
            pinned: _,
            atBottom: M,
            unpin: P,
            pinToBottom: R,
            scrollToBottom: T,
            releasePinHold: L,
            showsLatest: $,
            showsLatestRef: D,
            handleShowsLatestChange: O,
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
        })(A),
        G = a.useCallback(() => {
            (R(), S.current?.showLatest(T));
        }, [R, T]),
        U = a.useCallback(() => {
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
            (L(), D.current ? e() : S.current?.showLatest(e));
        }, [L, D]),
        z = a.useCallback(() => {
            (q(), S.current?.handleScroll());
            let e = I.current;
            null != e && (e.position = N.current ? null : (S.current?.snapshot() ?? null));
        }, [q, N]),
        K = a.useContext(eO.A) === l;
    a.useLayoutEffect(() => {
        if (!K) return;
        let e = { position: eF.A.getProjectView(l).chatScroll };
        return ((I.current = e), () => (0, eq.g7)(l, { chatScroll: e.position }));
    }, [K, l]);
    let W = a.useRef(!K);
    (a.useLayoutEffect(() => {
        if (W.current || !(0, nW.i_)(g)) return;
        W.current = !0;
        let e = eF.A.getProjectView(l).chatScroll;
        null != e && S.current?.restore(e) !== !0 && null != I.current && (I.current.position = null);
    }, [g, l]),
        a.useLayoutEffect(() => {
            let e = k.current;
            if (null == e) return;
            let t = A.current?.getScrollerNode(),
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
                    r && (N.current ? T() : S.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [T, N]),
        a.useEffect(() => {
            (0, eA.ensureConnection)(l);
        }, [l]),
        (0, ip.E1)(l, (0, nB.j)()));
    let H = B(l),
        V = (function (e) {
            let t = (0, e2.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([l8.A], () => (null == n ? null : (l8.A.getGuild(n)?.name ?? null))),
                [r, i] = a.useState(null),
                s = t?.missingSurface ?? null;
            return null == s || r === e
                ? null
                : {
                      message: ej.intl.format("channel" === s ? eb.default["1cm4fj"] : eb.default.Lm7IRC, {
                          server: l ?? "",
                      }),
                      onDismiss: () => i(e),
                  };
        })(l),
        X = (function (e) {
            let t = (0, c.bG)([ic.A], () => ic.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : id.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = io.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? ej.intl.format(eb.default["bw/n4C"], { helpdeskURL: e })
                            : ej.intl.format(eb.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: ej.intl.formatToPlainString(eb.default.GHgG2B, { percent: l, limit: n }) };
        })(l),
        Y =
            ((t = (0, c.bG)([rX.A], () => rX.A.getFailure(l))),
            (n = a.useCallback(() => (0, rY.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: ej.intl.format(eb.default.Up6Ssw, { reason: t }),
                      retry: { text: ej.intl.string(eb.default["ywA+ET"]), onClick: n },
                  }),
        Z = (0, c.bG)([rX.A], () => rX.A.getSetupStartedAt(l), [l]),
        Q = a.useCallback(
            (e, t) => {
                (G(), (0, eA.dv)(l, e, t));
            },
            [G, l],
        ),
        J = a.useCallback(
            (e, t, n) => {
                null != n && G();
                let r = n ?? Q;
                0 === H.annotations.length
                    ? r(e, t)
                    : (r(
                          (function (e) {
                              let { annotations: t, metaComment: n, context: l } = e,
                                  r = t.filter((e) => C(e.comment)),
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
                                      i.push(`${t + 1}. ${E(e.target)}`),
                                      i.push(
                                          `   Feedback: ${(n = e.comment.trim()).length <= 1e3 ? n : `${n.slice(0, 1e3)}\u{2026}`}`,
                                      ));
                              });
                              let a = n.trim();
                              return ("" !== a && (i.push(""), i.push(`Note for the whole batch: ${a}`)), i.join("\n"));
                          })({ annotations: H.annotations, metaComment: e, context: H.context }),
                          t,
                      ),
                      F(l));
            },
            [H, G, Q, l],
        ),
        ee = a.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of la)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eA.re)(e, l.nonce),
                        (function (e) {
                            let t = la.get(e);
                            (la.delete(e), lu(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                rJ.A.isThinking(l)) &&
                (0, eA.fu)(l);
        }, [l]),
        et = a.useCallback(
            (e) => {
                (G(), (0, lc.RQ)(l, e.implementation_prompt));
            },
            [G, l],
        ),
        en = a.useCallback(
            (e) => {
                (G(), (0, lc.RQ)(l, e));
            },
            [G, l],
        ),
        [el, er] = (function (e) {
            let [t, n] = a.useState(() => iv(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? iv(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        ei = a.useCallback(() => Q(ej.intl.string(eb.default["t5CN3+"])), [Q]),
        ea = a.useCallback(
            (e, t, n) => {
                (G(), (0, lc.RQ)(l, e, { clarificationAnswers: t, attachments: n }));
            },
            [G, l],
        ),
        es = a.useCallback((e) => (0, rP.X)(l, e), [l]),
        eu = a.useCallback((e) => (0, t5.vX)(l, e), [l]),
        eo = a.useCallback((e) => (0, t8.gn)(l, "chat", Array.from(e), eu), [l, eu]),
        ec = r?.status === "restoring",
        ed = "open" === p && !ec,
        ef = g[g.length - 1],
        em = null != ef && "assistant" === ef.role && null != ef.proposal,
        eh = ef?.role === "assistant" ? (ef.proposal ?? null) : null,
        eg = a.useCallback(() => {
            (G(), null != eh && rG(l, eh), (0, lc.RQ)(l, ej.intl.string(eb.default.Zc7gML)));
        }, [G, l, eh]),
        [ep, ex] = a.useState(null),
        ev = a.useMemo(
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
                })(g),
            [g],
        ),
        ey = null != ev && ev.id !== ep ? ev : null,
        ew = a.useCallback(() => {
            null != ey && ex(ey.id);
        }, [ey]),
        [ek, eS] = a.useState(null),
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
                                summary: ej.intl.string(eb.default["o2++BO"]),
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
        eI = ef?.appBuildRequest != null && (0, nW.BL)(ef) && ef.appBuildRequest.id !== ek ? ef.appBuildRequest : null,
        eN = eC.request ?? (null == ey ? eI : null),
        eE = null == eC.request ? ey : null,
        e_ = null != eN && eN === eC.request,
        { close: eM, sent: eP } = eC,
        eR = eC.request?.id,
        eT = a.useCallback(() => {
            e_ ? eM() : null != eN && eS(eN.id);
        }, [eN, e_, eM]),
        eL = a.useCallback(
            (e) => {
                (null != eR && eP(eR),
                    (0, d.P0)({
                        text: ej.intl.formatToPlainString(eb.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eR, eP],
        ),
        e$ = (function (e, t) {
            let n = (0, c.bG)([rQ.A], () => rQ.A.getSettings(e), [e]),
                l = r6(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ii;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nW.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, rZ.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = r8(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: ie(e.id, t, l),
                                              superseded: r9(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = ir(i, t);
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
        })(l, g),
        [eD, eG] = a.useState(null),
        eU = eE?.id ?? eN?.id,
        ez = null != ey || null != eN;
    a.useLayoutEffect(() => {
        let e = A.current?.getScrollerNode(),
            t = eD?.firstElementChild;
        if (null == eD || null == e || !(0, t3.vq)(t, HTMLElement) || null == eU) return;
        function n() {
            N.current && T();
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
    }, [eD, eU, A, T, N]);
    let eB = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([rJ.A], () => rJ.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([rJ.A], () => rJ.A.isHistoryUnavailable(l), [l]),
            connState: p,
        }),
        eK = !(0, nW.i_)(g),
        eW = "loading" === eB && eK,
        eH = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dF[e % dF.length];
        }, [l]),
        eV = em ? ej.intl.string(eb.default.Zc7gML) : "greeting" === eB && eK ? eH : null,
        eX = a.useMemo(() => {
            for (let e = g.length - 1; e >= 0; e--) {
                let t = g[e];
                if ("assistant" === t.role && !(0, nW.BL)(t)) return t;
            }
        }, [g]),
        eY = null != eX,
        eZ = (0, rU.XY)(l, h, eY, el),
        eQ = a.useMemo(() => g.filter((e) => "user" === e.role && "queued" === e.disposition), [g]),
        eJ = null != eX ? (0, im.S)(eX) : void 0,
        e0 = em && ed ? eg : void 0,
        e1 = a.useCallback(() => {
            (G(), (0, lc.RQ)(l, ej.intl.string(eb.default.EMgIuY)));
        }, [G, l]),
        [e3, e4] = a.useState(null),
        [e5, e7] = a.useState(eY);
    (e5 !== eY && (e7(eY), eY || e4(null)),
        a.useEffect(() => {
            if (!eY) return;
            let e = A.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? e4(null)
                        : e4(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [eY, eX?.steps, $]));
    let e6 = $ ? e3 : "bottom",
        e8 = a.useMemo(() => (null != eX ? (0, nV.b9)(eX.steps) : ""), [eX]),
        e9 = a.useMemo(() => (null != eX ? ((0, nK.lt)(eX.steps) ?? eX.todos) : void 0), [eX]),
        te = eX?.provisionalTodo,
        tt = null != eX && nH(eX),
        tn = a.useMemo(() => {
            var e;
            return null != eX ? ((e = eX.steps), iT((0, nK.Jf)(e, !0).tasks)) : void 0;
        }, [eX]);
    return (0, i.jsxs)("section", {
        ref: k,
        "data-conjure-chat": !0,
        className: dq.TE,
        children: [
            ed
                ? (0, i.jsx)(nz.A, {
                      title: ej.intl.string(eb.default.gy7byi),
                      description: ej.intl.string(eb.default["dkv/WO"]),
                      icons: dO.ir,
                      onDrop: eo,
                  })
                : null,
            (0, i.jsx)(li, {
                onJumpToActivity: U,
                line: e8,
                placement: eY && "top" === e6 ? "top" : null,
                todos: e9,
                todosLive: tt,
                provisionalTodo: te,
                agents: tn,
            }),
            (0, i.jsxs)("div", {
                className: dq.JX,
                children: [
                    (0, i.jsx)(nG.Ch, {
                        ref: A,
                        onScroll: z,
                        scrollbarGutter: eW ? "both-edges" : "stable",
                        className: M ? dq.N$ : `${dq.N$} ${dq.hB}`,
                        children: (0, i.jsx)(ih.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(dm, {
                                projectId: l,
                                messages: g,
                                emptyState: eB,
                                liveClarificationId: eE?.id,
                                onPickIdea: ed ? et : void 0,
                                onAskForIdeas: ed ? ei : void 0,
                                draftHasText: el,
                                onApprovePlan: ed ? e1 : void 0,
                                onRestoreVersion: ec || eY ? void 0 : s,
                                onCardReply: ed ? en : void 0,
                                scrollerRef: A,
                                stickToBottomRef: N,
                                pinned: _,
                                onUnpin: P,
                                onPinToBottom: R,
                                onScrollToBottom: T,
                                handleRef: S,
                                onShowsLatestChange: O,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: dq.NJ,
                        children: (0, i.jsx)(dD, {
                            projectId: l,
                            thinking: eY,
                            turnStartedAt: eJ,
                            restoring: ec,
                            remixStartedAt: Z,
                            recalling: eW,
                            thinkingActivity: b,
                            compacting: j,
                            saving: y,
                            projectUsage: x,
                            connState: p,
                            queued: eQ,
                        }),
                    }),
                    null == eE
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eG,
                              className: dq.B5,
                              children: (0, i.jsx)(
                                  r_,
                                  { projectId: l, clarification: eE, onSubmit: ed ? ea : void 0, onDismiss: ew },
                                  eE.id,
                              ),
                          }),
                    null == eN
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eG,
                              className: dq.B5,
                              children: (0, i.jsx)(
                                  lv,
                                  { projectId: l, request: eN, canSend: ed, onDismiss: eT, onSent: e_ ? eL : void 0 },
                                  eN.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dq.Jx,
                children: [
                    (0, i.jsx)(li, {
                        onJumpToActivity: U,
                        line: e8,
                        placement: eY && "bottom" === e6 ? "bottom" : null,
                        todos: e9,
                        todosLive: tt,
                        provisionalTodo: te,
                        agents: tn,
                    }),
                    0 === H.annotations.length
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dq.g0,
                              "data-testid": "conjure-design-pending",
                              children: [
                                  (0, i.jsx)(v.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: ej.intl.formatToPlainString(eb.default["7b49dS"], {
                                          count: H.annotations.length,
                                      }),
                                  }),
                                  (0, i.jsx)(v.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: ej.intl.string(eb.default["5zG+CR"]),
                                  }),
                                  (0, i.jsx)(m.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: ej.intl.string(eb.default["/zOv9+"]),
                                      onClick: () => F(l),
                                  }),
                              ],
                          }),
                    null == eZ ? null : (0, i.jsx)(rV, { pending: eZ }, eZ.publishTurnId),
                    null == Y
                        ? null
                        : (0, i.jsx)("div", {
                              className: dq.qB,
                              children: (0, i.jsx)(nU.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: Y.message,
                                  action: Y.retry,
                              }),
                          }),
                    null == V
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dq.Db,
                              children: [
                                  (0, i.jsx)(nU.w, { type: "warning", role: "status", message: V.message }),
                                  (0, i.jsx)("div", {
                                      className: dq.jU,
                                      children: (0, i.jsx)(f.m, {
                                          text: ej.intl.string(ej.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(to.K, {
                                              "aria-label": ej.intl.string(ej.t.WAI6xu),
                                              icon: tD.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: V.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == X
                        ? null
                        : (0, i.jsx)("div", {
                              className: dq.qB,
                              children: (0, i.jsx)(nU.w, {
                                  type: X.blocked ? "critical" : "warning",
                                  role: X.blocked ? "alert" : "status",
                                  message: X.message,
                              }),
                          }),
                    null == e$.ask ? null : (0, i.jsx)(iu, { projectId: l, ask: e$.ask, onDismiss: e$.dismiss }),
                    (0, i.jsx)(op, {
                        projectId: l,
                        escapeScopeRef: o,
                        canSend: ed,
                        running: eY,
                        restoring: ec,
                        onSend: J,
                        hasPendingContext: H.annotations.length > 0,
                        onInterrupt: ed ? ee : void 0,
                        onUploadFile: eu,
                        onImport: u,
                        onSendToOtherProjects: ez ? void 0 : eC.open,
                        onApprove: e0,
                        suggestion: eV,
                        questionOpen: ez,
                        secretPending: e$.ask?.form.kind === "keys",
                        modelSettings: w,
                        onModelSettingsChange: es,
                        onDraftHasTextChange: er,
                        aiPaused: X?.blocked === !0,
                        visible: h,
                    }),
                ],
            }),
        ],
    });
}
var dU = n(283973);
function dz(e) {
    let { projectId: t } = e,
        l = (0, c.bG)(
            [e0.Ay],
            () => {
                let e = e0.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, e0.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = a.useRef(null);
    if (null == l) return null;
    let s = ej.intl.string(eb.default["08CnFY"]);
    return (0, i.jsx)(tu.Q, {
        targetElementRef: r,
        position: "bottom",
        align: "right",
        animationPosition: "top",
        ignoreModalClicks: !0,
        renderPopout: async () => {
            let { default: e } = await Promise.all([
                n.e(322479),
                n.e(155326),
                n.e(801342),
                n.e(167867),
                n.e(808375),
                n.e(909915),
                n.e(294468),
            ]).then(n.bind(n, 88495));
            return () => (0, i.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, i.jsx)(t0.Ay.Icon, {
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
var dB = n(761508),
    dK = n(209695),
    dW = n(207438),
    dH = n(683438),
    dV = n(564218),
    dX = n(488412),
    dY = n(667931);
function dZ(e, t) {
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
var dQ = n(36986),
    dJ = n(311540),
    d0 = n(747653),
    d1 = n(234096);
function d2(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var d3 = n(296032),
    d4 = n(872892);
let d5 = { running: d4.Vf, ok: d4.mo, error: d4.Sr };
function d7(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${d4.Om} ${d5[t]}`, role: "img", "aria-label": dX.Pv[t] });
}
function d6(e, t) {
    (0, eR.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function d8(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(ti.D, {
        className: d4.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: d4.sU,
                children: [
                    (0, i.jsx)(d7, { status: (0, dY.lQ)(t) }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: d4._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(v.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, dX.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(v.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, dX.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(v.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function d9(e) {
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
            (0, dV.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tu.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(ta.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(ts.rX, {
                    children: (0, i.jsx)(ts.Dr, {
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
            return (0, i.jsx)(to.K, {
                ...e,
                buttonRef: l,
                icon: a2.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function fe(e) {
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
            ((t = (0, c.yK)([c1.A], () => c1.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [e0.Ay],
                () => {
                    let e = e0.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([d0.A], () => d0.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, d1.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => dZ(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        dZ(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(d2(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(d2(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, dJ.J)(dQ.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return p.isEmpty
        ? (0, i.jsxs)("div", {
              className: d4.Ie,
              children: [
                  (0, i.jsx)(v.E, { variant: "body-sm/medium", color: "text-default", children: "No traces yet" }),
                  (0, i.jsx)(v.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children:
                          "Turns and project operations over 100ms show up here as they run. Periodic checks and live preview requests show up only when they take a second or fail. Launches of this app on this device show up as they finish.",
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: d4.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: d4.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: d4.fH,
                              children: (0, i.jsx)(dH.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(d9, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nG.Ch, {
                      className: d4.XG,
                      children: [
                          (0, i.jsx)(d3.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, i.jsx)(v.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: d4.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(d8, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eR.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            d6(e, t.trace.id);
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
function ft(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function fn(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function fl(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function fr(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function fi(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function fa(e) {
    return ej.intl.string("preview" === e ? eb.default["2yLYlG"] : eb.default.eiAi57);
}
let fs = ["all", "preview", "stable", "web"];
function fu(e) {
    switch (e.reason) {
        case "local":
            return ej.intl.string(eb.default.mUeKML);
        case "unconfigured":
            return ej.intl.string(eb.default.bGefb5);
        case "unauthorized":
            return ej.intl.string(eb.default.KLx6Bb);
        default:
            return null != e.detail
                ? ej.intl.formatToPlainString(eb.default.t09Q6q, { detail: e.detail })
                : ej.intl.string(eb.default["t+tG59"]);
    }
}
function fo(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ej.intl.formatToPlainString(eb.default["XO/bN4"], {
              p50: ft(e.memory_p50_bytes ?? 0),
              p999: ft(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fc = {
    db: () => eb.default["7l+DFG"],
    db_preview: () => eb.default.FAuffi,
    runtime: () => eb.default["Gkl+ab"],
    runtime_preview: () => eb.default.ynpJzv,
    bot: () => eb.default["5/i0cj"],
    bot_preview: () => eb.default.m2jsnw,
};
var fd = n(911608),
    ff = n(177427);
function fm(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: ff.KE,
        children: [
            (0, i.jsx)("div", {
                className: ff.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(b.y, { type: b.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(v.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: ej.intl.string(eb.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(v.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ej.intl.formatToPlainString(eb.default.INVO50, { time: fr(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(m.$, { variant: "secondary", size: "sm", text: ej.intl.string(eb.default.oKEgiu), onClick: l }),
        ],
    });
}
function fh(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: ff.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(v.E, { variant: "body-xs/semibold", color: "text-muted", className: ff.Gf, children: t }),
            n,
        ],
    });
}
function fg(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: ff.N8,
        children: [
            (0, i.jsxs)("div", {
                className: ff.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: ff.kS,
                        children: [a, (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: ff.kS,
                        children: [
                            s,
                            (0, i.jsx)(v.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, i.jsx)(v.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function fp(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: ff.N8,
        children: [
            (0, i.jsxs)("div", {
                className: ff.x7,
                children: [
                    (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fd.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? ff.dh : void 0,
            }),
        ],
    });
}
function fx(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(fg, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: ej.intl.string(eb.default.E5hKVi),
            hint: fu(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(fg, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: "\u2014",
            hint: ej.intl.string(eb.default.AGvoMJ),
        });
    let l = fo(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fg, { label: ej.intl.string(eb.default["H/X+FI"]), value: fn(n.cpu_ms) }),
            null != l && (0, i.jsx)(fg, { label: ej.intl.string(eb.default.lmFmMO), value: l }),
        ],
    });
}
function fv(e) {
    let { analytics: t } = e,
        n = ej.intl.string(eb.default.LoZwWn);
    if ("ok" !== t.status)
        return (0, i.jsx)(fh, {
            title: n,
            children: (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: fu(t) }),
        });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fc[t] : null) ? ej.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(fh, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(v.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ej.intl.string(eb.default.AGvoMJ),
                  })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          fg,
                          {
                              label: n,
                              value: ej.intl.formatToPlainString(eb.default["w/2voO"], { cpu: fn(t.cpu_ms) }),
                              hint: fo(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
var fb = n(678708),
    fj = n(414499),
    fy = n(714800),
    fw = n(81466),
    fk = n(424383),
    fA = n(816943),
    fS = n(268791),
    fC = n(514042),
    fI = n(738188),
    fN = n(872351),
    fE = n(708988),
    f_ = n(150934),
    fM = n(417270);
let fP = "Restart Agent",
    fR = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fT(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fL(e, t) {
    return { label: e, value: null != t && "" !== t ? fr(t) : "Unknown", icon: "calendar" };
}
function f$(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fD(e, t, n, l) {
    let [r, i] = fR[n.status];
    return { label: e, value: `${f$(n.bytes)} of ${f$(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fO(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = fr(e.at);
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
let fq = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fF(e) {
    let t = `container ${fT(e.local)} \xb7 remote ${fT(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fq[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${fl(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${fl(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${fl(n)} Ahead, ${fl(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fG = ["main", "wip"];
var fU = n(400154);
let fz = {
        checkout: fb.FolderIcon,
        edit: l$.PencilIcon,
        remote: fj.CloudIcon,
        commits: fy.ListNumberedIcon,
        calendar: fw.CalendarIcon,
        save: fk.SaveIcon,
        objects: un.ServerIcon,
        download: fA.CloudDownloadIcon,
        size: fS.SpeedometerIcon,
        file: fC.FileIcon,
    },
    fB = {
        ok: [uf.CircleCheckIcon, nd.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fI.WarningIcon, nd.A.colors.ICON_FEEDBACK_WARNING],
        error: [uT.CircleXIcon, nd.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fN.ArrowSmallUpIcon, nd.A.colors.ICON_MUTED],
        behind: [fE.ArrowSmallDownIcon, nd.A.colors.ICON_MUTED],
    };
function fK(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([c1.A], () => c1.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, dW.DK)(t), [t]),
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
                    `Updated ${fr(r)}`,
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
    return (0, i.jsxs)(fh, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: fU.Lj,
                children:
                    "" !== l.line &&
                    (0, i.jsx)(v.E, {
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
                    if (!e.running || null != e.localError) return [fO(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fO(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : fl(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fG.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fF))
                        : l.push(
                              { label: "Main", value: fT(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fT(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? fl(e.commits) : "Unknown", icon: "commits" },
                            fL("Oldest Commit", e.oldest),
                            fL("Newest Commit", e.newest),
                            fO(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${fl(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${fl(t.loose)} loose (${ft(t.looseBytes)}) \xb7 ${fl(t.packed)} packed in ${n} (${ft(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${fl(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${fl(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fD(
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
                                  fD("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = fz[r],
                        [u, o] = null != a ? fB[a] : [null, void 0];
                    return (0, i.jsx)(
                        fg,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nd.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fW(e) {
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
                null != i && i !== s.current && ((s.current = i), (0, dW.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = c1.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, dW.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cu.h.dispatch({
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
            let u = a.useCallback(() => (0, dW.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fP,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, ep.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fU.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fU.nM,
                children: [
                    (0, i.jsx)(f_.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(m.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fM.RetryIcon,
                        text: fP,
                        loading: l,
                        disabled: l,
                        onClick: d,
                    }),
                ],
            }),
            (0, i.jsx)(v.E, {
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
                            return `Restarted \xb7 new instance since ${fr(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${fr(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function fH(e, t) {
    return (0, i.jsx)(fg, {
        label: e,
        value: ej.intl.formatToPlainString(eb.default.yHJxuP, { count: fl((0, dC.aM)(t)) }),
        hint: `${fl(t.input_tokens)} in \xb7 ${fl(t.output_tokens)} out \xb7 ${fl(t.cache_read_input_tokens)} cache read`,
    });
}
function fV(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        o,
        d,
        f,
        h,
        { projectId: g, status: p, fetchState: x, onRefresh: b } = e,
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
        } = ((t = (0, c.bG)([c1.A], () => c1.A.getLastTurnUsage(g), [g])),
        (n = (0, c.bG)([c1.A], () => c1.A.getLastCompaction(g), [g])),
        (l = (0, c.bG)([c1.A], () => c1.A.getLastCompactionDecline(g), [g])),
        (r = (0, c.bG)([c1.A], () => c1.A.getForceCompactionState(g), [g])),
        (s = (0, c.bG)([c1.A], () => c1.A.getSandboxRestartState(g), [g])),
        (u = (0, c.bG)([rJ.A], () => rJ.A.isThinking(g), [g])),
        (o = a.useCallback(() => (0, dW.Lj)(g), [g])),
        (d = a.useCallback(() => (0, dW.Lj)(g, !0), [g])),
        (f = a.useCallback(() => (0, dW.bq)(g), [g])),
        (h = p?.agent?.limits ?? null),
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
            limits: h,
            session: p?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? h?.context_window_tokens ?? null,
        });
    return (0, i.jsxs)("div", {
        className: fU.Mf,
        children: [
            (0, i.jsx)(fm, { generatedAt: p?.generated_at ?? null, fetchState: x, onRefresh: b }),
            (0, i.jsx)(fh, {
                title: ej.intl.string(eb.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fg, {
                                      label: ej.intl.string(eb.default["9nqym2"]),
                                      value: fl((0, dC.a7)(E.cost_usd)),
                                      hint: ej.intl.formatToPlainString(eb.default.NCdUIh, { count: fl(E.turns) }),
                                  }),
                                  fH(ej.intl.string(eb.default.xtxP0e), E.orchestrator),
                                  fH(ej.intl.string(eb.default["9Sj3SX"]), E.codegen),
                                  fH(ej.intl.string(eb.default.ANCEo3), (0, dC.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(fg, {
                                          label: ej.intl.string(eb.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${fl(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(fh, {
                title: ej.intl.string(eb.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  fH(ej.intl.string(eb.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(fg, {
                                      label: ej.intl.string(eb.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dC.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(fh, {
                title: ej.intl.string(eb.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fp, {
                                      label: ej.intl.string(eb.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: fl,
                                  }),
                                  (0, i.jsx)(fg, {
                                      label: ej.intl.string(eb.default.mRbSns),
                                      value: `${fl(y.tokensBefore)} \u{2192} ${fl(y.tokensAfter)}`,
                                      hint: ej.intl.formatToPlainString(eb.default.Vq3skS, {
                                          count: fl(y.retainedMessages),
                                          time: fr(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? ej.intl.formatToPlainString(eb.default.GMLCNv, { ceiling: fl(P) })
                                      : ej.intl.string(eb.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(fg, {
                            label: ej.intl.string(eb.default["4BX5KK"]),
                            value: `${fl(w.projected)} / ${fl(w.threshold)}`,
                            critical: !0,
                            hint: ej.intl.formatToPlainString(eb.default["6ngCax"], { time: fr(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fU.Lj,
                        children: [
                            (0, i.jsx)(m.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ej.intl.string(eb.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: C,
                            }),
                            (0, i.jsx)(v.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ej.intl.string(eb.default.wox6Ev);
                                    if ("pending" === e) return ej.intl.string(eb.default.OcPHQ1);
                                    let t = fr(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return ej.intl.formatToPlainString(eb.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? eb.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? eb.default.YZb4hK
                                              : eb.default.ZoUSVK;
                                    return ej.intl.formatToPlainString(n, {
                                        reason: e.reason ?? "no reason given",
                                        time: t,
                                    });
                                })(k),
                            }),
                            "object" == typeof k &&
                                !0 === k.pendingTurn &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(m.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: ej.intl.string(eb.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, i.jsx)(v.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ej.intl.string(eb.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fU.Lj,
                        children: [
                            (0, i.jsx)(m.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ej.intl.string(eb.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || S,
                                onClick: N,
                            }),
                            (0, i.jsx)(v.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof A && "restarted" !== A.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ej.intl.string(eb.default.mlok8D);
                                    if ("pending" === e) return ej.intl.string(eb.default["1ugSyK"]);
                                    let t = fr(e.observedAt);
                                    return ej.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eb.default["76mfqO"] : eb.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(fW, { projectId: g }),
                ],
            }),
            (0, i.jsx)(fK, { projectId: g }),
            (null != M || p?.analytics != null) &&
                (0, i.jsxs)(fh, {
                    title: ej.intl.string(eb.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(fg, {
                                        label: ej.intl.string(eb.default.CLXHAs),
                                        value: fr(M.instance_since),
                                        hint: ej.intl.string(eb.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(fg, {
                                        label: ej.intl.string(eb.default["8V8e1Z"]),
                                        value: fl(M.sockets),
                                    }),
                                    (0, i.jsx)(fg, {
                                        label: ej.intl.string(eb.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ej.intl.string(eb.default.Wv025I)
                                            : ej.intl.string(eb.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(fg, {
                                            label: ej.intl.string(eb.default["3oUYnv"]),
                                            value: fl(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, i.jsx)(fx, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(fh, {
                    title: ej.intl.string(eb.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(fg, {
                            label: ej.intl.string(eb.default.IlDBN3),
                            value: fl(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(fg, {
                            label: ej.intl.string(eb.default["ZdzKR+"]),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: fl(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(fg, {
                            label: ej.intl.string(eb.default.cIhN2W),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: fl(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(fg, {
                            label: ej.intl.string(eb.default["+fOn/q"]),
                            value: fl(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(fg, { label: ej.intl.string(eb.default.kIHga0), value: fl(_.max_build_attempts) }),
                        (0, i.jsx)(fg, { label: ej.intl.string(eb.default.Iw03yW), value: fl(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var fX = n(237528),
    fY = n(629584),
    fZ = n(697361),
    fQ = n(531893);
function fJ(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: fQ.ut,
              children: (0, i.jsx)(v.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ej.intl.string(eb.default.h1SE6R),
              }),
          });
}
function f0(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: fQ.qf,
              children: [
                  (0, i.jsx)(v.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ej.intl.string(eb.default.h1SE6R),
                  }),
                  (0, i.jsx)(v.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ej.intl.string(eb.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: fQ.qf,
              children: [
                  (0, i.jsx)(v.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(v.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function f1(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: fQ.ps,
              children: (0, i.jsx)(v.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default.V7Ri8H),
              }),
          })
        : null;
}
var f2 = n(109079);
let f3 = a.memo(function (e) {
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
        className: f2.vK,
        children: [
            (0, i.jsx)(v.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: f2.Mt,
                selectable: !0,
                children: (0, fZ.R)(n.ts) ?? n.ts,
            }),
            (0, i.jsx)(v.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: f2.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: f2.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: f2.Cq, children: (0, i.jsx)(fX.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: f2.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(fX.v, {
                                text: ej.intl.string(eb.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != o
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  "" !== o.prefix &&
                                      (0, i.jsxs)(v.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [o.prefix, " "],
                                      }),
                                  (0, i.jsxs)(ti.D, {
                                      className: f2.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ej.intl.string(eb.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(nJ.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(n0.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, i.jsxs)(v.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  o.marker,
                                                  " ",
                                                  ej.intl.formatToPlainString(
                                                      "[\u2026]" === o.marker
                                                          ? eb.default.kUhyUv
                                                          : eb.default["N+fphl"],
                                                      { count: o.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, i.jsx)(v.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: f2.dF,
                                          selectable: !0,
                                          id: u,
                                          children: o.pretty,
                                      }),
                              ],
                          })
                        : (0, i.jsx)(v.E, {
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
function f4(e) {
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
                fs.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return fa(e);
                            case "web":
                                return ej.intl.string(eb.default.IVzfVV);
                            default:
                                return ej.intl.string(eb.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, i.jsxs)("div", {
        className: f2.$F,
        children: [
            (0, i.jsxs)("div", {
                className: f2.y4,
                children: [
                    (0, i.jsx)(fY.I, {
                        look: "pill",
                        "aria-label": ej.intl.string(eb.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: f2.KT,
                        children: (0, i.jsx)(dH.I, {
                            query: u,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: ej.intl.string(eb.default["m2+37Y"]),
                            "aria-label": ej.intl.string(eb.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, i.jsx)(fJ, { state: l }),
            (0, i.jsxs)(nG.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: f2.sx,
                children: [
                    (0, i.jsx)(f1, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(f0, {
                              state: l,
                              emptyTitle: ej.intl.string(eb.default.S7qlPG),
                              emptyBody: ej.intl.string(eb.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(v.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ej.intl.string(eb.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(f3, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
function f5(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(fh, {
            title: t,
            children:
                s.length > 0
                    ? s
                    : (0, i.jsx)(v.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ej.intl.string(eb.default.umcjif),
                      }),
        })
    );
}
function f7(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(fg, {
                      label: ej.intl.formatToPlainString(eb.default["01ZMS4"], { env: fa(n) }),
                      value: ((t = l.connected), ej.intl.string(t ? eb.default.Wv025I : eb.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(fg, {
                      label: ej.intl.string(eb.default["z1dh+F"]),
                      value: fl(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${fr(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(fg, { label: ej.intl.string(eb.default.Iz5GnJ), value: fl(l.guild_count) }),
                  (0, i.jsx)(fg, {
                      label: ej.intl.string(eb.default["7UqtNv"]),
                      value: fl(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ej.intl.formatToPlainString(eb.default.MasSly, {
                                    code: l.last_close_code,
                                    time: fr(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0 &&
                      (0, i.jsx)(fg, {
                          label: ej.intl.string(eb.default["x3+JXJ"]),
                          value: fl(l.dispatch_errors),
                          critical: !0,
                      }),
              ],
          })
        : (0, i.jsx)(fg, { label: fa(n), value: ej.intl.string(eb.default.lTHQss) });
}
function f6(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(fg, {
        label: fa(t),
        value: ej.intl.formatToPlainString(eb.default["Xq+wHT"], {
            requests: fl(n.requests),
            failures: fl(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ej.intl.formatToPlainString(eb.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: fr(n.last_failure.at),
                  })
                : ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: fr(n.since) }),
    });
}
function f8(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fg, {
                label: ej.intl.formatToPlainString(eb.default["92gVTm"], { env: fa(t) }),
                value: fl(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    fg,
                    {
                        label: ej.intl.formatToPlainString(eb.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? ej.intl.formatToPlainString(eb.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? ej.intl.formatToPlainString(eb.default.wxAWNv, { time: fr(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function f9(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(fg, {
        label: fa(t),
        value: ej.intl.formatToPlainString(eb.default.suAOj9, { calls: fl(n.calls), errors: fl(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function me(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(fh, {
            title: t,
            children: (0, i.jsx)(v.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: ej.intl.string(eb.default["Noami/"]),
            }),
        });
    let r = n.cpu_ms_total / n.requests,
        a = n.cpu_ms_total > 0;
    return (0, i.jsxs)(fh, {
        title: t,
        children: [
            (0, i.jsx)(fg, {
                label: ej.intl.string(eb.default.xtD4Zp),
                value: fl(n.requests),
                hint: ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: fr(n.since) }),
            }),
            (0, i.jsx)(fg, { label: ej.intl.string(eb.default.gfRhR3), value: fl(n.errors), critical: n.errors > 0 }),
            a
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fp, {
                              label: ej.intl.string(eb.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: fn,
                          }),
                          (0, i.jsx)(fg, {
                              label: ej.intl.string(eb.default.mSKImM),
                              value: fn(r),
                              hint: ej.intl.formatToPlainString(eb.default.JqMU05, {
                                  total: fn(n.cpu_ms_total),
                                  wall: fn(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(fg, {
                      label: ej.intl.string(eb.default.LEJ5r3),
                      value: ej.intl.string(eb.default["2Ekb2b"]),
                      hint: ej.intl.string(eb.default.G0aq7i),
                  }),
            !a &&
                n.wall_ms_total > 0 &&
                (0, i.jsx)(fg, { label: ej.intl.string(eb.default.xvmL1D), value: fn(n.wall_ms_total) }),
            n.exceeded_cpu > 0 &&
                (0, i.jsx)(fg, {
                    label: ej.intl.string(eb.default["4sQYwH"]),
                    value: fl(n.exceeded_cpu),
                    critical: !0,
                }),
            (0, i.jsx)(fg, {
                label: ej.intl.string(eb.default.bQenOy),
                value: fl(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ej.intl.formatToPlainString(eb.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build && (0, i.jsx)(fg, { label: ej.intl.string(eb.default.xgpn4Y), value: fi(n.build) }),
        ],
    });
}
function mt(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ej.intl.string(eb.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: ej.intl.string(eb.default["2yLYlG"]), metrics: l },
                  { key: "stable", label: ej.intl.string(eb.default.eiAi57), metrics: n },
              ];
    return (0, i.jsx)(fh, {
        title: ej.intl.string(eb.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(fg, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(fg, {
                                  label: ej.intl.formatToPlainString(eb.default.u7kJJ4, { env: n }),
                                  value: ft(l.r2_bytes),
                                  hint: ej.intl.formatToPlainString(
                                      l.r2_truncated ? eb.default.lH0oQw : eb.default.m9h02S,
                                      { count: fl(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes &&
                                  (0, i.jsx)(fp, {
                                      label: ej.intl.formatToPlainString(eb.default.mnbPqt, { env: n }),
                                      used: l.db_bytes,
                                      max: s.db_bytes,
                                      formatValue: ft,
                                  }),
                          ],
                      },
                      t,
                  );
        }),
    });
}
function mn(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fU.Mf,
        children: [
            (0, i.jsx)(fm, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(me, {
                            title: ej.intl.string(eb.default.o5xzvl),
                            metrics: t.worker.preview,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(me, {
                            title: ej.intl.string(eb.default.n2X3ZK),
                            metrics: t.worker.stable,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(mt, { status: t }),
                        null != t.bot &&
                            (0, i.jsx)(f5, {
                                title: ej.intl.string(eb.default["7mahem"]),
                                preview: t.bot.preview,
                                stable: t.bot.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f7, { env: e, bot: t }),
                            }),
                        null != t.outbound &&
                            (0, i.jsx)(f5, {
                                title: ej.intl.string(eb.default.THneIO),
                                preview: t.outbound.preview,
                                stable: t.outbound.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f6, { env: e, metrics: t }),
                            }),
                        null != t.runtime &&
                            (0, i.jsx)(f5, {
                                title: ej.intl.string(eb.default.vboq04),
                                preview: t.runtime.preview,
                                stable: t.runtime.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f8, { env: e, runtime: t }),
                            }),
                        null != t.ai &&
                            (0, i.jsx)(f5, {
                                title: ej.intl.string(eb.default.UzhuEq),
                                preview: t.ai.preview,
                                stable: t.ai.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f9, { env: e, metrics: t }),
                            }),
                        null != t.analytics && (0, i.jsx)(fv, { analytics: t.analytics }),
                        (0, i.jsxs)(fh, {
                            title: ej.intl.string(eb.default.fQMpFp),
                            children: [
                                (0, i.jsx)(fg, {
                                    label: ej.intl.string(eb.default["2yLYlG"]),
                                    value:
                                        null != t.deployments.preview_build
                                            ? fi(t.deployments.preview_build)
                                            : "\u2014",
                                }),
                                (0, i.jsx)(fg, {
                                    label: ej.intl.string(eb.default.eiAi57),
                                    value:
                                        null != t.deployments.stable_build ? fi(t.deployments.stable_build) : "\u2014",
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var ml = n(592465);
function mr(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eN.BQ)(),
        [r, s] = a.useState(() => (l && eC?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([c1.A], () => c1.A.getStatus(t), [t]),
        o = (0, c.bG)([c1.A], () => c1.A.getFetchState(t), [t]),
        f = a.useCallback(() => {
            ((0, dW.R7)(t), (0, dW.DK)(t));
        }, [t]);
    (a.useEffect(() => f(), [f]), a.useEffect(() => (0, eA.Rw)(t), [t]));
    let m = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eC || eC.projectId !== e) return null;
            let { traceId: t } = eC;
            return ((eC = null), t);
        })(t);
        return null != e && (d6(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        m();
    }, [m]),
        eI(t, () => {
            m() && s("trace");
        }));
    let h = a.useCallback(() => {
            (0, cR.C)(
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
                () => (0, d.P0)({ text: ej.intl.string(eb.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        g = ej.intl.string(eb.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: ml.nd,
        "aria-label": g,
        children: [
            (0, i.jsxs)(t0.Ay, {
                "aria-label": g,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t0.Ay.Icon, {
                            icon: c_.CopyIcon,
                            tooltip: ej.intl.string(eb.default.TkHqy2),
                            onClick: h,
                        }),
                        (0, i.jsx)(t0.Ay.Icon, {
                            icon: tD.XSmallIcon,
                            tooltip: ej.intl.string(ej.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(t0.Ay.ChannelIcon, { icon: cP.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(t0.Ay.Title, { children: g }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: ml.rf,
                children: [
                    (0, i.jsxs)(dB.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ej.intl.string(eb.default.RvvWIh),
                        className: ml.vR,
                        children: [
                            (0, i.jsx)(dB.V.Item, { id: "logs", children: ej.intl.string(eb.default["+VRYCm"]) }),
                            (0, i.jsx)(dB.V.Item, { id: "worker", children: ej.intl.string(eb.default["50D0FZ"]) }),
                            (0, i.jsx)(dB.V.Item, { id: "agent", children: ej.intl.string(eb.default.UkbTK1) }),
                            l ? (0, i.jsx)(dB.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(f4, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(mn, { status: u, fetchState: o, onRefresh: f })
                          : "trace" === r && l
                            ? (0, i.jsx)(fe, { projectId: t })
                            : (0, i.jsx)(fV, { projectId: t, status: u, fetchState: o, onRefresh: f }),
                ],
            }),
        ],
    });
}
var mi = n(365912),
    ma = n(873715);
function ms(e) {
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
let mu = Object.freeze({ x: -1, y: -1 });
function mo(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = ms(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var mc = n(192888);
function md(e, t) {
    return (0, mc.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mo, () => ({ status: "failed" }));
}
var mf = n(108308);
let mm = { x: 25, y: 21 };
function mh(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mg(e, t, n, l) {
    let r = mh(e, n, l);
    return { x: r.left + r.width * t.x, y: r.top + r.height * t.y };
}
function mp(e, t) {
    return {
        left: Math.min(Math.max(e.x - 12, t.left), t.left + t.width - 24),
        top: Math.min(Math.max(e.y - 12, t.top), t.top + t.height - 24),
    };
}
function mx(e) {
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
function mv(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o, annotations: d } = B(u),
        f = (0, eE.Zv)(u),
        h = (0, eR.Rv)(),
        g = (0, c.bG)([w.default], () => w.default.getCurrentUser()),
        p = g?.id ?? null,
        [x, b] = a.useState(null),
        [j, y] = a.useState(!1),
        [k, A] = a.useState(!1),
        [P, R] = a.useState(null),
        [T, L] = a.useState(!1),
        O = a.useRef(null),
        q = a.useRef(null),
        z = a.useRef(null),
        [K, W] = a.useState(null),
        [H, V] = a.useState(!1),
        [X, Y] = a.useState(null),
        [Z, Q] = a.useState(null),
        J = a.useRef(!1),
        [ee, et] = a.useState(!1),
        [en, el] = a.useState(null),
        er = o && !f && !h;
    null == X || (er && X.projectId === u) || Y(null);
    let ei = X?.projectId ?? null;
    a.useEffect(() => {
        if (null != ei) return () => (0, lc.xJ)(ei, "design");
    }, [ei]);
    let es = nl(r, er);
    a.useEffect(() => {
        if (!er || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void A(!0);
        (y(!0), A(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, ma.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    y(!1);
                    let n = "completed" === t.status ? mx(t.response) : null;
                    null == n ? A(!0) : (b(n), G(u, { url: n.url, title: n.title, viewport: n.viewport }));
                },
                () => {
                    e && (y(!1), A(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [er, r, u]);
    let eu = a.useRef(null);
    (a.useEffect(() => {
        if (!er || null == es || null == u) return;
        if (null == x) {
            eu.current = es;
            return;
        }
        if (nn(eu.current, es)) return;
        let e = window.setTimeout(() => {
            let e = r();
            if (null == e) return;
            eu.current = es;
            let t = [];
            for (let e = 0; e < d.length; e += 24) t.push(d.slice(e, e + 24));
            (0 === t.length && t.push([]),
                t.forEach((t, n) => {
                    let l = t.map((e) => ({
                        action: "locate",
                        target: { ref: e.target.ref, selector: e.target.path },
                    }));
                    (0, ma.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                        steps: l.length > 0 ? l : [{ action: "snapshot" }],
                        snapshot: 0 === n && l.length > 0,
                        timeoutMs: 8e3,
                        passive: !0,
                    }).then((e) => {
                        let n;
                        if ("completed" !== e.status || !em.current) return;
                        let l = mx(e.response);
                        null != l && (b(l), G(u, { url: l.url, title: l.title, viewport: l.viewport }));
                        let r = new Map();
                        (e.response.results.forEach((e, n) => {
                            let l = t[n];
                            if (null == l || "locate" !== e.action || !e.ok) return;
                            let i = ms(e.element);
                            null != i && r.set(l.id, i);
                        }),
                            (n = $(u)).active &&
                                0 !== r.size &&
                                D(u, {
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
    }, [er, es, x, d, u, r]),
        a.useEffect(() => {
            if (!er)
                return () => {
                    (R(null), Y(null), el(null), b(null));
                };
        }, [er]));
    let eo = a.useRef(null),
        ed = a.useRef(null),
        ef = a.useRef(!1),
        em = a.useRef(!1);
    a.useEffect(() => {
        ((em.current = er), er || ((eo.current = null), (ed.current = null), (z.current = null), L(!1)));
    }, [er]);
    let eh = a.useCallback(
            function e() {
                if (ef.current) return;
                let t = eo.current;
                if (null == t) return;
                eo.current = null;
                let n = r();
                null != n &&
                    ((ef.current = !0),
                    md(n, t).then((t) => {
                        if (((ef.current = !1), em.current)) {
                            if ("picked" !== t.status || mA(t.target, ey.current.rect, ey.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? R(null)
                                    : "unsupported" === t.status && V(!0);
                            else {
                                let e = I(t.target);
                                (W((t) => (mk(t, e) ? t : e)),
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
            let e = setTimeout(() => Q(null), my);
            return () => clearTimeout(e);
        }, [Z]));
    let ep = null == x || null == es || x.viewport.width < 1 ? 1 : es.width / x.viewport.width,
        ex = null != x || k,
        ev = a.useMemo(() => x?.elements ?? [], [x]),
        ey = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        ey.current = { rect: es, scale: ep };
    }, [es, ep]);
    let ew = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, lc.xJ)(u, "design"),
                    el(null),
                    (J.current = !1),
                    Y({ projectId: u, target: e, anchor: t, draft: "", at: n, label: I(e) }));
            },
            [u],
        ),
        ek = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / ep, y: (e.clientY - t.top) / ep }), [ep]),
        eS = a.useCallback(() => {
            let e = z.current;
            if (null == e) return;
            let t = O.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = q.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(eS);
    let eC = a.useCallback(
            (e) => {
                if (null == es || null != en) return;
                if (((z.current = { x: e.clientX, y: e.clientY }), eS(), L(!0), null != X)) {
                    (Math.abs(e.clientX - X.at.x) > mw || Math.abs(e.clientY - X.at.y) > mw) && (J.current = !0);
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
                        })(ev, t.x, t.y),
                        n = null != e && mA(e, es, ep) ? null : e;
                    if (null != n) {
                        let e = I(n);
                        W((t) => (mk(t, e) ? t : e));
                    }
                    R((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = ed.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((ed.current = n), (eo.current = n), eh());
            },
            [es, ep, ex, ek, H, ev, X, en, eS, eh],
        ),
        eI = null == en ? null : d.find((e) => e.id === en.id),
        eN = er && (T || X?.target.marker != null || eI?.target.marker != null);
    a.useEffect(() => {
        if (eN)
            return () => {
                let e = r();
                null != e && md(e, mu);
            };
    }, [eN, r]);
    let e_ = a.useCallback(() => {
        (L(!1), R(null), (ed.current = null), (eo.current = null));
    }, []);
    a.useEffect(() => {
        if (!er || !T || !ex || H || null != X || null != en) return;
        let e = z.current,
            { rect: t, scale: n } = ey.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((ed.current = l), (eo.current = l), eh());
    }, [er, T, ex, H, X, en, eh]);
    let eM = a.useCallback(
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
                            ? S
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(P, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [P, es, ek, X, en, ew, eg],
        ),
        eP = a.useCallback(() => {
            null != u && (R(null), ea(u)?.active === !0 ? ec(u) : F(u));
        }, [u]),
        eT = a.useCallback(() => {
            null != u &&
                (null != X
                    ? eg()
                    : en?.confirmingRemove === !0
                      ? el({ ...en, confirmingRemove: !1 })
                      : null != en
                        ? el(null)
                        : eP());
        }, [u, X, en, eg, eP]),
        eL = a.useRef(eT),
        e$ = a.useRef(u),
        eD = a.useRef(eP);
    a.useLayoutEffect(() => {
        ((eL.current = eT), (e$.current = u), (eD.current = eP));
    });
    let eO = a.useRef(null);
    a.useEffect(() => {
        if (er)
            return (
                t4.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t4.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eL.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t3.vq)(t) ||
                eO.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, mi.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == e$.current || ea(e$.current)?.active !== !0) && eD.current());
        }
    }, [er, s]);
    let eq = a.useCallback(
            (e) => {
                if (null == u) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), eT());
                    return;
                }
                if (null != X || null != en || 0 === ev.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == P ? -1 : ev.findIndex((e) => e.ref === P.ref);
                    R(ev[(n + (t ? 1 : -1) + ev.length) % ev.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != P &&
                    (e.preventDefault(),
                    ew(P, S, { x: (es?.left ?? 0) + P.rect.x * ep, y: (es?.top ?? 0) + P.rect.y * ep }));
            },
            [u, X, en, ev, P, ew, eT, es, ep],
        ),
        eF = a.useCallback(
            (e) => {
                null == u ||
                    null == X ||
                    ((C(X.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eA.dv)(
                            u,
                            (function (e, t) {
                                let { kind: n, name: l } = I(e),
                                    r = [n, l].filter((e) => "" !== e).join(": ");
                                return `${_}${r}${M}${E(e)}
${t.trim()}`;
                            })(X.target, X.draft),
                            e,
                        ),
                        eg(),
                        R(null)));
            },
            [u, X, eg],
        ),
        eG = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t5.vX)(u, e)), [u]),
        eU = a.useCallback(() => {
            if (null != u && null != en && null != p && C(en.draft)) {
                var e, t;
                let n, l;
                ((e = en.id),
                    (t = en.draft.trim()),
                    null != (l = (n = $(u)).annotations.find((t) => t.id === e)) &&
                        U(l, p) &&
                        D(u, { ...n, annotations: n.annotations.map((n) => (n.id === e ? { ...n, comment: t } : n)) }),
                    el({ ...en, editing: !1 }));
            }
        }, [u, en, p]),
        ez = a.useCallback(() => {
            if (null != u && null != en && null != p) {
                var e;
                let t, n;
                ((e = en.id),
                    null != (n = (t = $(u)).annotations.find((t) => t.id === e)) &&
                        U(n, p) &&
                        D(u, { ...t, annotations: t.annotations.filter((t) => t.id !== e) }),
                    el(null));
            }
        }, [u, en, p]),
        eB = o
            ? j
                ? ej.intl.string(eb.default["Eb/YV9"])
                : k
                  ? ej.intl.string(eb.default.FD30bh)
                  : ej.intl.formatToPlainString(eb.default.dTSqLF, { count: d.length })
            : "",
        eK = er && null != es,
        eW = T && null == en,
        eH = X?.target ?? eI?.target ?? null,
        eV = X ?? Z,
        eX = X ?? (Z?.instant === !0 ? null : Z),
        eY =
            null != eI && null != es
                ? (function (e, t) {
                      let { left: n, top: l } = mp(e, t);
                      return { x: n + 12, y: l + 12 };
                  })(mg(eI.target, eI.anchor, es, ep), es)
                : null;
    return (
        a.useEffect(() => {
            let e = r();
            if (eI?.target.marker == null || null == e) return;
            let { target: t, anchor: n } = eI;
            md(e, { x: Math.round(t.rect.x + t.rect.width * n.x), y: Math.round(t.rect.y + t.rect.height * n.y) });
        }, [eI, r]),
        (0, t2.createPortal)(
            (0, i.jsxs)("div", {
                ref: eO,
                className: mf.Li,
                children: [
                    (0, i.jsx)(nQ.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-design-announcer",
                        children: eB,
                    }),
                    eK
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)("div", {
                                      className: mf.MT,
                                      style: { left: es.left, top: es.top, width: es.width, height: es.height },
                                      "data-plain-cursor": eW ? void 0 : "",
                                      "data-testid": "conjure-design-surface",
                                      role: "application",
                                      "aria-label": ej.intl.string(eb.default["speb/9"]),
                                      tabIndex: 0,
                                      onMouseMove: eC,
                                      onMouseLeave: e_,
                                      onClick: eM,
                                      onKeyDown: eq,
                                  }),
                                  null != P && null == P.marker && null == X && null == en
                                      ? (0, i.jsx)(mS, { box: mh(P, es, ep) })
                                      : null,
                                  (0, i.jsx)("div", {
                                      ref: O,
                                      className: mf.aZ,
                                      children: (0, i.jsx)("div", {
                                          className: mf.xz,
                                          "data-shown": null != P && null == en && null == X ? "" : void 0,
                                          "data-instant": ee ? "" : void 0,
                                          children: (0, i.jsxs)(v.E, {
                                              variant: "body-xs/medium",
                                              className: mf.Ux,
                                              children: [
                                                  null == K
                                                      ? null
                                                      : (0, i.jsx)("span", { className: mf.Tl, children: K.kind }),
                                                  null == K || "" === K.name
                                                      ? null
                                                      : (0, i.jsxs)("span", {
                                                            className: mf.kh,
                                                            children: [" ", K.name],
                                                        }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  (0, i.jsx)("div", {
                                      ref: q,
                                      className: mf.Y,
                                      children: eW ? (0, i.jsx)("div", { className: mf.u }) : null,
                                  }),
                                  null == eX
                                      ? null
                                      : (0, i.jsx)("div", {
                                            className: mf.aZ,
                                            style: {
                                                transform: `translate3d(${eX.at.x + 20}px, ${eX.at.y + 20}px, 0)`,
                                            },
                                            children: (0, i.jsx)("div", {
                                                className: mf.xz,
                                                "data-shown": "",
                                                "data-locked": "",
                                                "data-closing": null == X ? "" : void 0,
                                                children: (0, i.jsxs)(v.E, {
                                                    variant: "body-xs/medium",
                                                    className: mf.Ux,
                                                    children: [
                                                        (0, i.jsx)("span", {
                                                            className: mf.Tl,
                                                            children: eX.label.kind,
                                                        }),
                                                        "" === eX.label.name
                                                            ? null
                                                            : (0, i.jsxs)("span", {
                                                                  className: mf.kh,
                                                                  children: [" ", eX.label.name],
                                                              }),
                                                    ],
                                                }),
                                            }),
                                        }),
                                  null != eH && null == eH.marker
                                      ? (0, i.jsx)("div", {
                                            className: mf.D0,
                                            style: mh(eH, es, ep),
                                            "aria-hidden": !0,
                                        })
                                      : null,
                                  d.map((e, t) => {
                                      let n = mg(e.target, e.anchor, es, ep),
                                          l = { id: e.id, editing: !1, draft: e.comment, confirmingRemove: !1 };
                                      return (0, i.jsx)(
                                          "button",
                                          {
                                              type: "button",
                                              className: mf.xL,
                                              style: { ...mp(n, es), width: 24, height: 24 },
                                              "aria-label": ej.intl.formatToPlainString(eb.default.SxaIQA, {
                                                  index: t + 1,
                                                  target: N(e.target),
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
                                              children: (0, i.jsx)(mb, { authorId: e.authorId }),
                                          },
                                          e.id,
                                      );
                                  }),
                                  null == eV || null == u
                                      ? null
                                      : (0, i.jsx)(ne, {
                                            projectId: u,
                                            at: { x: eV.at.x + 20, y: eV.at.y + 20 },
                                            bounds: es,
                                            kind: eV.label.kind,
                                            value: eV.draft,
                                            canSubmit: null != X && C(eV.draft),
                                            onChange: (e) => {
                                                null != X && Y({ ...X, draft: e });
                                            },
                                            onSubmit: eF,
                                            onDismiss: eg,
                                            onUploadFile: eG,
                                            closing: null == X,
                                        }),
                                  null != eI && null != en && null != eY
                                      ? (0, i.jsxs)(mj, {
                                            point: eY,
                                            frame: es,
                                            authorId: eI.authorId,
                                            title: N(eI.target),
                                            testId: "conjure-design-popout",
                                            onDismiss: () => {
                                                en.confirmingRemove ? el({ ...en, confirmingRemove: !1 }) : el(null);
                                            },
                                            onMouseLeave: () => {
                                                en.editing || en.confirmingRemove || el(null);
                                            },
                                            children: [
                                                en.editing
                                                    ? (0, i.jsx)(lg.f, {
                                                          autoFocus: !0,
                                                          label: ej.intl.string(eb.default.KCYqWL),
                                                          hideLabel: !0,
                                                          value: en.draft,
                                                          maxLength: 1e3,
                                                          rows: 3,
                                                          onChange: (e) => el({ ...en, draft: e }),
                                                          onKeyDown: (e) => {
                                                              "Enter" !== e.key ||
                                                                  e.shiftKey ||
                                                                  (e.preventDefault(), eU());
                                                          },
                                                      })
                                                    : (0, i.jsx)(v.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-default",
                                                          className: mf.aC,
                                                          children: eI.comment,
                                                      }),
                                                U(eI, p)
                                                    ? (0, i.jsx)("div", {
                                                          className: mf.eB,
                                                          children: en.confirmingRemove
                                                              ? (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(v.E, {
                                                                            variant: "body-xs/normal",
                                                                            color: "text-muted",
                                                                            className: mf.nv,
                                                                            children: ej.intl.string(eb.default.wOHvts),
                                                                        }),
                                                                        (0, i.jsx)(m.$, {
                                                                            variant: "secondary",
                                                                            size: "sm",
                                                                            text: ej.intl.string(eb.default["W/HWvP"]),
                                                                            onClick: () =>
                                                                                el({ ...en, confirmingRemove: !1 }),
                                                                        }),
                                                                        (0, i.jsx)(m.$, {
                                                                            variant: "critical-primary",
                                                                            size: "sm",
                                                                            text: ej.intl.string(eb.default.friIzR),
                                                                            "data-testid":
                                                                                "conjure-design-remove-confirm",
                                                                            onClick: ez,
                                                                        }),
                                                                    ],
                                                                })
                                                              : (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(m.$, {
                                                                            variant: "critical-secondary",
                                                                            size: "sm",
                                                                            text: ej.intl.string(eb.default.friIzR),
                                                                            onClick: () =>
                                                                                el({
                                                                                    ...en,
                                                                                    editing: !1,
                                                                                    confirmingRemove: !0,
                                                                                }),
                                                                        }),
                                                                        en.editing
                                                                            ? (0, i.jsx)(m.$, {
                                                                                  variant: "primary",
                                                                                  size: "sm",
                                                                                  disabled: !C(en.draft),
                                                                                  text: ej.intl.string(
                                                                                      eb.default.iicRP9,
                                                                                  ),
                                                                                  onClick: eU,
                                                                              })
                                                                            : (0, i.jsx)(m.$, {
                                                                                  variant: "secondary",
                                                                                  size: "sm",
                                                                                  text: ej.intl.string(
                                                                                      eb.default["6eW9lg"],
                                                                                  ),
                                                                                  onClick: () =>
                                                                                      el({
                                                                                          ...en,
                                                                                          editing: !0,
                                                                                          draft: eI.comment,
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
function mb(e) {
    let { authorId: t } = e,
        n = (0, c.bG)([w.default], () => w.default.getUser(t), [t]);
    return (0, i.jsx)(aL.eu, {
        src: null == n ? null : aD.Ay.getUserAvatarURL(n),
        size: a$._3.SIZE_16,
        "aria-hidden": !0,
    });
}
function mj(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        { point: o, frame: c, authorId: d, title: f, testId: m, onDismiss: h, onMouseLeave: g, children: p } = e,
        x = a.useRef(null),
        b = a.useRef(null),
        [j, y] = a.useState(mm);
    a.useLayoutEffect(() => {
        let e = x.current?.getBoundingClientRect(),
            t = b.current?.getBoundingClientRect();
        if (null == e || null == t || e.width < 1 || t.width < 1) return;
        let n = { x: t.left + t.width / 2 - e.left, y: t.top + t.height / 2 - e.top };
        y((e) => (0.5 > Math.abs(e.x - n.x) && 0.5 > Math.abs(e.y - n.y) ? e : n));
    }, []);
    let {
            left: w,
            top: k,
            originX: A,
            originY: S,
        } = ((n = Math.max((t = c.left + 8), c.left + c.width - 300 - 8)),
        (r = Math.max((l = c.top + 8), c.top + c.height - 160 - 8)),
        (s = Math.min(Math.max(o.x - j.x, t), n)),
        { left: s, top: (u = Math.min(Math.max(o.y - j.y, l), r)), originX: o.x - s, originY: o.y - u }),
        C = { left: w, top: k, "--custom-conjure-card-origin-x": `${A}px`, "--custom-conjure-card-origin-y": `${S}px` };
    return (0, i.jsxs)("div", {
        ref: x,
        className: mf.Nr,
        style: C,
        "data-testid": m,
        onMouseLeave: g,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), h());
        },
        children: [
            (0, i.jsxs)("div", {
                className: mf.MY,
                children: [
                    (0, i.jsx)("span", { ref: b, className: mf.ip, children: (0, i.jsx)(mb, { authorId: d }) }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        className: mf.Qc,
                        children: f,
                    }),
                ],
            }),
            (0, i.jsx)("div", { className: mf.zI, children: p }),
        ],
    });
}
let my = 300,
    mw = 2;
function mk(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function mA(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mS(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: mf.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mC = n(318774),
    mI = n(91242),
    mN = n(253932),
    mE = n(697744),
    m_ = n(130324);
function mM(e) {
    let t = (0, mE.c)(),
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
    let r = (0, nB.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mP(e) {
    let { className: t } = e,
        { Component: n, events: l } = mM(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, m_.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(v.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: m_.ol,
                children: ej.intl.string(eb.default.AyiQEp),
            }),
        ],
    });
}
var mR = n(251363),
    mT = n(944142),
    mL = n(532247),
    m$ = n(501628);
function mD(e) {
    let { progress: t } = e,
        { Component: n } = mM(1500),
        l = mN.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: m$.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: m$.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, i.jsx)(v.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function mO(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([mT.A], () => (s ? mT.A.getLiveReload(t) : null), [s, t]),
        o = (0, tM.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mL.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mL.QP)(e, s)));
            let f = (0, c.bG)(
                    [mI.A],
                    () => {
                        let e = mI.A.getFrame(n);
                        return (0, tR.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, mR.ow)(null, n) && e();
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
        h = f ? null : (0, mL.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nQ.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: m$.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mD, { progress: h }),
                  })
                : null,
        ],
    });
}
let mq = 0;
var mF = n(782134),
    mG = n(878014),
    mU = n(357858),
    mz = n(343030),
    mB = n(759829),
    mK = n(11411),
    mW = n(206600),
    mH = n(240666);
function mV() {
    return (0, i.jsx)(nQ.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: ej.intl.string(ej.t.ZTNur7),
    });
}
let mX = { width: 1 / 0, height: 1 / 0 };
function mY(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mX;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var mZ = n(685364),
    mQ = n(944100);
function mJ(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let m0 = { opacity: "", visibility: "", clipPath: "" };
var m1 = n(178630),
    m2 = n(924464);
function m3(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tP.A], () => ({
            mobile: tP.A.isBuilderPreviewMobile(),
            landscape: tP.A.isBuilderPreviewLandscape(),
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
            r = m0;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, m0), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = mQ.A.getFrameEntry(n)?.container ?? null,
                        u = mQ.A.getWinningTarget(n),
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
                                        null != l && ((n *= mJ(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, mJ(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = mQ.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, m]);
    let y = b.mobile !== u || b.landscape !== d,
        w = y && !s && !r;
    (y && !w && j({ mobile: u, landscape: d }),
        a.useLayoutEffect(() => {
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
        }, [l]),
        a.useLayoutEffect(() => {
            let e = m.current;
            if (null != e)
                return (
                    s || (p.current = (0, mZ.Tr)()),
                    () => {
                        e.classList.contains(m1.I0) || (0, mZ.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight });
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
            null != e && null != t && null != x && ((p.current = null), (0, mZ.JR)(e, t, !1));
        }, [b, x]));
    let k = null != x && x.width > 0 ? x : null,
        A = b.mobile
            ? mY(
                  b.landscape,
                  null == k ? void 0 : { width: k.width - k.borderWidth, height: k.height - k.borderHeight },
              )
            : null,
        S = null == A ? void 0 : { width: A.width + (k?.borderWidth ?? 0), height: A.height + (k?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: m2.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(m2.hq, { [m1.Gt]: l, [m1.kH]: !s, [m1.I0]: r, [m1.Zy]: w }),
            style: S,
            children: (0, i.jsx)("div", { ref: g, className: o()(m2.R9, m1.hv), children: t }),
        }),
    });
}
var m4 = n(347927);
function m5(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(m4.Bf, l && m4.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: m4.Ux,
                children: [
                    (0, i.jsx)(x.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, i.jsx)(v.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var m7 = n(332383),
    m6 = n(957272);
let m8 = o()(m6.qs, m1.Gt);
function m9(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.screenExpected ? (0, i.jsx)(he, { ...e, onRetry: l }, t) : (0, i.jsx)(ht, { ...e, onRetry: l }, t);
}
function he(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, tR.VA)(t, n),
        o = null != (0, mB.A)(u),
        { data: c, isLoading: d } = (0, e7.YY)(t),
        f = null != c && !(0, mG.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            try {
                await (0, tN.$N)(t);
            } catch {}
            x(!1);
        }, [t]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != mI.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await t_.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(ht, { ...e })
        : f
          ? (0, i.jsx)(hl, { state: mW.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(hl, { state: h ? mW.n.Error : mW.n.Loading, framed: r, onRetry: s });
}
function ht(e) {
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
        { frame: d, state: f } = (0, mW.A)({ applicationId: t, surface: n, launch: l }),
        [m, h] = a.useState(!1),
        g = a.useCallback(async () => {
            h(!0);
            try {
                await (0, tN.$N)(t);
            } catch {}
            h(!1);
        }, [t]);
    if (((0, mH.A)(t, n), f === mW.n.Launched)) {
        let e = (0, i.jsx)(mK.A, { frameId: d.id, level: mz.A.WithinAppContent, className: m6.Z7, overlay: r });
        return (0, tt.Q5)(n) ? (0, i.jsx)(hn, { frame: d, framed: s, children: e }) : e;
    }
    return u && f === mW.n.DoesNotSupportSurface
        ? (0, i.jsx)(hl, { state: mW.n.Error, framed: s, onRetry: g, retrying: m })
        : (0, i.jsx)(hl, { state: f, framed: s, isAutomod: o, onRetry: c });
}
function hn(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, m7.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mV, {}),
            (0, i.jsx)(m3, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function hl(e) {
    let { state: t, framed: n, isAutomod: l = !1, onRetry: r, retrying: a = !1 } = e,
        s = n ? m8 : m6.qs;
    switch (t) {
        case mW.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m5, {
                    title: ej.intl.string(eb.default["9kpdo7"]),
                    body: ej.intl.string(eb.default.iIA8Nj),
                }),
            });
        case mW.n.NoApplication:
            return (0, i.jsx)(mP, { className: n ? m6.Fw : m6.qs });
        case mW.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: s,
                children: (0, i.jsx)(m5, {
                    wide: l,
                    title: ej.intl.string(l ? eb.default.JZvIcM : eb.default["7k4GyN"]),
                    body: ej.intl.string(l ? eb.default.VXcQmF : eb.default.zdIy3R),
                }),
            });
        case mW.n.Error:
            return (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)(x.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: ej.intl.string(eb.default.lTPbnG),
                    }),
                    (0, i.jsx)(v.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: m6.tj,
                        children: ej.intl.string(eb.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: m6.pb,
                        children: (0, i.jsx)(m.$, {
                            size: "sm",
                            variant: "secondary",
                            text: ej.intl.string(eb.default["WFJ/vb"]),
                            onClick: r,
                            loading: a,
                        }),
                    }),
                ],
            });
        case mW.n.AwaitingLaunch:
        case mW.n.Loading:
            return n ? (0, i.jsx)(mV, {}) : (0, i.jsx)("div", { className: s, children: (0, i.jsx)(b.y, {}) });
    }
}
var hr = n(308528),
    hi = n(334738),
    ha = n(5206),
    hs = n(365971),
    hu = n(703462);
function ho(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(hu.fB, m1.Gt),
        children: [
            (0, i.jsx)(td.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(v.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hc(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, mZ.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(hu.gK, m1.Gt, m1.kH),
            children: (0, i.jsx)("div", {
                className: o()(hu.$w, m1.hv),
                children: (0, i.jsx)(ha.A, { channel: t, guild: null, chatInputType: u4.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hd(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        [s, u] = a.useState(null),
        o = s?.previewApplicationId === r ? s.channelId : null,
        d = (0, c.bG)([lj.A], () => (null != o ? lj.A.getChannel(o) : null), [o]);
    ((t = d?.id ?? null),
        a.useEffect(() => {
            null != t && hr.A.preload(lA.ME, t);
        }, [t]),
        (n = (0, c.bG)([ck.A], () => ck.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, hs.Xg)();
            return (
                (0, hi.yl)(t, e),
                () => {
                    (0, hi.dm)(t, e);
                }
            );
        }, [t, n]));
    let [f, m] = a.useState(null),
        h = f === r;
    return (a.useEffect(() => {
        if (null != d || h) return;
        let e = !1;
        return (
            (0, eG.CN)(l).then(
                (t) => {
                    e || u({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || m(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, d, h]),
    h)
        ? (0, i.jsx)(ho, { message: ej.intl.string(eb.default["VP/O8s"]) })
        : null == d
          ? (0, i.jsx)(mV, {})
          : (0, i.jsx)(hc, { channel: d });
}
var hf = n(765671),
    hm = n(596977),
    hh = n(921853),
    hg = n(582063);
function hp(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, eG.vX)(t, n?.id ?? null);
    }
    let u = ej.intl.string(eb.default.Gl3XtE),
        o = ej.intl.string(eb.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: hg.aF,
        children: [
            (0, i.jsx)(f.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(to.K, {
                    icon: hh.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hg.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(v.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: ej.intl.formatToPlainString(eb.default["140n5k"], {
                                  name: l.name,
                                  index: a + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, i.jsx)(v.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: ej.intl.string(eb.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(f.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(to.K, {
                    icon: n0.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
var hx = n(666476);
let hv = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hb() {
    (0, d.P0)({ text: ej.intl.string(eb.default.jj3abP), variant: "critical" });
}
function hj(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = ej.intl.string(eb.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tu.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hy, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hg.m2,
                        children: (0, i.jsx)(f.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(to.K, {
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
                accept: hv.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hv.includes(n.type)
                                ? n.size > hx.aI
                                    ? (0, d.P0)({ text: ej.intl.string(eb.default.T8Spiu), variant: "critical" })
                                    : (0, i2.M$)(t, n).catch(hb)
                                : (0, d.P0)({ text: ej.intl.string(eb.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hy(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([i1.A], () => i1.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(ta.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ej.intl.string(eb.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(ts.rX, {
                children: [
                    (0, i.jsx)(ts.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ej.intl.string(eb.default.uQpDky),
                        icon: rh.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(ts.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ej.intl.string(eb.default.AiAz8J),
                        icon: fM.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i2.Og)(t).catch(hb));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(ts.rX, {
                children: (0, i.jsx)(ts.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ej.intl.string(eb.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, i2.Y1)(t, !a) || hb();
                    },
                }),
            }),
        ],
    });
}
function hw(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, hf.Ay)(),
        { captures: d, selected: f } = i0(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eW({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eW({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: c }, f, l);
    return (
        a.useEffect(() => (0, hm.L0)(), []),
        (0, i.jsxs)("div", {
            className: o()(hg.JH, m1.Gt),
            children: [
                (0, i.jsx)(i4, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: hg.dw,
                    children: (0, i.jsx)("div", {
                        className: hg.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(m9, { applicationId: t, surface: tt.p$, frameOverlay: r, framed: !1 }),
                    }),
                }),
                null != n ? (0, i.jsx)(hj, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(hp, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hk = n(869146),
    hA = n(187645);
let hS = [],
    hC = o()(hA.t, hA.L);
function hI(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hS } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mI.A], () => (0, tt.Mm)(e, mI.A.getAllFrames()), [e]),
            r = (0, m7.Fh)(l, t),
            i = (0, c.bG)([hk.A], () => hk.A.getWindowOpen(lA.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tR.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tR.VA)(e, u),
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
                        await t_.A.launchFrame({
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
        [mI.A],
        () =>
            (0, tt.Mm)(t, mI.A.getAllFrames())
                .filter((e) => (0, tR.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, t2.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mK.A, { frameId: e, level: mz.A.Backstage, className: hC }, e)),
        }),
        document.body,
    );
}
function hN(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(m5, {
        title: ej.intl.string(eb.default.xlEjZ8),
        body: ej.intl.string(eb.default["4ByPbd"]),
        children: (0, i.jsx)(m.$, {
            size: "sm",
            variant: "primary",
            text: ej.intl.string(eb.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hE = n(187097),
    h_ = n(388664),
    hM = n(384739);
function hP(e) {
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
                        await (0, tN.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, h_.A)(await (0, hM.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(m5, {
        wide: !0,
        title: ej.intl.string(eb.default.HSmn1d),
        body: ej.intl.string(eb.default["5ptUPz"]),
        children: [
            (0, i.jsx)(m.$, {
                size: "sm",
                variant: "primary",
                text: ej.intl.string(eb.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(v.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: ej.intl.string(eb.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hR = n(652227);
let hT = o()(hR.qs, m1.Gt);
function hL(e) {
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
            overlayWidgetSize: g = eB,
            projectId: p,
            renderFrameOverlay: x,
            paused: j = !1,
            onResume: y,
        } = e,
        w = (0, c.bG)([rX.A], () => null != p && null != rX.A.getSetupStartedAt(p), [p]),
        k = (0, c.bG)([rX.A], () => null != p && rX.A.isStarting(p), [p]),
        A = (function (e, t, n) {
            let { data: l, error: r } = (0, e7.YY)(n ? t : null),
                i = null != l && (0, mG.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && cu.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            cu.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cu.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tN.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(p, t, (w || k) && "frame" === m && f.modes.includes("frame")),
        S = (0, c.bG)(
            [e0.Ay, tG.A],
            () => {
                if (null == p) return !1;
                let e = tG.A.getPublishStatus(p)?.surface;
                return null != e
                    ? "automod" === e
                    : e0.Ay.getProject(p)?.preview_supported_surfaces?.includes(ez.q7.AUTOMOD) === !0;
            },
            [p],
        ),
        C = (0, s5.ss)(p),
        I = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mV, {});
    if (d?.type === "bot_install" && !I)
        return (0, i.jsx)("div", {
            className: hT,
            children: (0, i.jsx)(hN, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return w ? (0, i.jsx)(mV, {}) : (0, i.jsx)(mP, { className: hR.qs });
    if (null == t) return null;
    if (I)
        return (0, i.jsxs)("div", {
            className: o()(hT, hR.Lk),
            role: "status",
            children: [
                (0, i.jsx)(b.y, {}),
                (0, i.jsx)(v.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ej.intl.string(eb.default["+1Em5x"]),
                }),
            ],
        });
    if (A && !j) return (0, i.jsx)(mV, {});
    let N = (0, eX.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hR.RG,
        children: [
            (0, tt.Q5)(l) && !j
                ? (0, i.jsx)(hI, {
                      applicationId: t,
                      shownFrameId: N ? (0, tR.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            N
                ? j
                    ? (0, i.jsx)(h$, { projectId: p, onResume: y })
                    : (0, i.jsx)(m9, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: "settled" === C && f.modes.includes("frame"),
                          isAutomod: S,
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, i.jsx)("div", {
                          className: hT,
                          children: (0, i.jsx)(m5, {
                              wide: !0,
                              title: ej.intl.string(eb.default["08U+YO"]),
                              body: ej.intl.string(eb.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != p
                      ? (0, i.jsx)("div", {
                            className: hR.qs,
                            children: (0, i.jsx)(hP, { projectId: p, applicationId: h }),
                        })
                      : (0, i.jsx)(hE.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hw, { applicationId: t, projectId: p, size: g, frameOverlay: x?.(tR.ZN) })
                : null,
            "bot" === m && null != n && null != p ? (0, i.jsx)(hd, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function h$(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mU.Pu)(t),
        (0, i.jsx)("div", {
            className: hT,
            children: (0, i.jsx)(m5, {
                wide: !0,
                title: ej.intl.string(eb.default.MMWEH2),
                body: ej.intl.string(eb.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(m.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mF.PlayIcon,
                              text: ej.intl.string(eb.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hD = n(175841),
    hO = n(156548),
    hq = n(750506),
    hF = n(867193),
    hG = n(539197),
    hU = n(977020);
function hz(e) {
    let { projectId: t } = e,
        n = (0, hG.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hG.Ie)(e);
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
        className: hU.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hG.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hU.hN, hU.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hU.hN, hU.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hU.UE, { [hU.SP]: n.shown, [hU.Vq]: n.pressed, [hU.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hB = n(417760);
function hK(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([rJ.A], () => null != e && rJ.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, eA.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        u = (0, eE.CU)(n),
        d = "controlling" === t,
        f = ej.intl.string(d ? (u ? eb.default["VJW/5P"] : eb.default["+hD2Iz"]) : eb.default["h+i1r9"]),
        h =
            null != r
                ? (0, i.jsx)(m.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: ej.intl.string(eb.default.oU59sU),
                      loading: s,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, i.jsxs)("div", {
              className: o()(hB.M0, hB.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(dg.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(hD.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(v.E, { variant: "body-sm/semibold", color: "none", className: hB.ID, children: f }),
                  d ? (0, i.jsx)(nQ.A, { children: ej.intl.string(eb.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hB.lC, children: h }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hB.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hB.sp,
                      children: [
                          (0, i.jsx)(hD.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(dg.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hB.f4,
                              children: [
                                  (0, i.jsx)(v.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hB.w9,
                                      children: f,
                                  }),
                                  d
                                      ? (0, i.jsx)(v.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hB.Rb,
                                            children: ej.intl.string(eb.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hB.lC, children: h }) : null,
              ],
          });
}
function hW(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eE.Zv)(null != n && n === l ? t : null),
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
        c = (0, eR.Rv)(),
        d = (0, hO.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, hO.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = nt(r());
            m((t) => (nn(t, e) ? t : e));
            let t = null == h ? null : nt(h);
            (x((e) => (nn(e, t) ? e : t)), null != h && (0, hF.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hF.C)(0));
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
            let [e] = a.useContext(hq.uY),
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
                      className: hB.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hB.QF,
                          children: (0, i.jsx)(hK, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, t2.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(nQ.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === o
                                ? ej.intl.string(eb.default.oWcemF)
                                : "handoff" === o
                                  ? ej.intl.string(eb.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, t2.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hB.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uF, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: hB.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(hz, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var hH = n(621884),
    hV = n(853555),
    hX = n(327152);
let hY = { width: 1280, height: 720 },
    hZ = new Map(),
    hQ = !1;
function hJ() {
    let e = new Map();
    for (let t of new Set([...rJ.A.getActivityOrderedProjectIds(), ...(0, eE.T7)()])) {
        if (!(rJ.A.isThinking(t) || (0, eE.wK)(t)) || eU.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = e0.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tt.Rc)(t), (0, tt.Th)(t)].find(tR.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...hZ]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            hZ.delete(t),
            n.unregisterLookup(),
            mQ.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, hX.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        hZ.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hA.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    h0(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (hZ.set(e, l),
                    (l.unregisterLookup = (0, hV.Ng)(e, () => (0, mR.n5)(n, t))),
                    mQ.A.registerFrameTarget(t, n, mz.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of hZ) h0(t.element, e, t.frameId);
}
function h0(e, t, n) {
    if (mI.A.getFrame(n)?.surface.type === eY.U.OVERLAY) {
        let l = eH(e0.Ay.getProject(t));
        (e.classList.remove(hA.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, hX.Pn)(n, l));
        return;
    }
    let l = tP.A.isBuilderPreviewMobile();
    e.classList.toggle(hA.L, !l);
    let r = l ? mY(tP.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, hX.Pn)(n, r ?? hY));
}
var h1 = n(873727),
    h2 = n(47671),
    h3 = n(418842),
    h4 = n(413599);
let h5 = 0;
var h7 = n(487887);
let h6 = null;
var h8 = n(780338),
    h9 = n(782603),
    ge = n(189714);
function gt(e) {
    let { projectId: t } = e,
        n = (0, ge.iI)(t),
        l = a.useRef(null),
        r = ej.intl.string(ej.t.h850Ss);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: l,
        animation: tu.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(ta.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(ts.rX, {
                    children: (0, i.jsx)(ts.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ej.intl.string(n ? eb.default.s9rCuH : eb.default["a+i/As"]),
                        action: () => (0, ge.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(t0.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? h8.BellSlashIcon : h9.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var gn = n(541940);
function gl(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: s,
            mainClassName: u,
            header: d,
            controlBar: f,
            previewPanelId: m,
            previewPanelLabelledBy: h,
            content: g,
            sidebar: p,
            showsFrame: x,
            paused: v,
            banner: b,
        } = e,
        [j, y] = a.useState(null),
        w = (0, tM.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([h4.A], () => (0, h1.x4)(h4.A.theme)),
            l = (0, c.bG)([h2.A], () => h2.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([aR.Ay], () => ({
                reducedMotion: aR.Ay.useReducedMotion,
                fontScale: (0, h1.U0)(),
                highContrast: aR.Ay.isHighContrastModeEnabled,
                forcedColors: aR.Ay.useForcedColors,
                underlineLinks: aR.Ay.alwaysShowLinkDecorations,
            })),
            d = mN.hH.useSetting(),
            f = (0, c.bG)([uQ.A], () => uQ.A.hidePersonalInformation),
            m = (0, h3.C)(),
            h = (0, c.bG)(
                [mI.A, tP.A],
                () =>
                    tP.A.isBuilderPreviewMobile() &&
                    mI.A.getFrame(t)?.applicationId === tP.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, mR.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++h5,
                    baseTheme: n,
                    customTheme: (0, h1.Lq)(),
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
                (0, mc.W)(l, "set-env", a, {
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
                let n = (0, mR.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, mR.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, hV.Ng)(t, () => (0, mR.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, mR.ow)(j, k), [j, k]),
        S = a.useCallback(() => (x ? (0, mR.ow)(j, k) : j), [x, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(gn.Mh, u),
                children: [
                    d,
                    (0, i.jsxs)("div", {
                        className: gn.Ji,
                        children: [
                            (0, i.jsx)("div", { className: gn.qj }),
                            (0, i.jsx)("div", { className: gn.p0, children: (0, i.jsx)("div", { className: gn.RB }) }),
                            f,
                            b,
                            (0, i.jsxs)("div", {
                                className: gn.jN,
                                children: [
                                    v
                                        ? null
                                        : (0, i.jsx)(hW, {
                                              projectId: t ?? null,
                                              applicationId: l,
                                              previewApplicationId: r,
                                              resolveTarget: S,
                                              frameId: k,
                                          }),
                                    (0, i.jsx)("div", {
                                        ref: y,
                                        id: m,
                                        role: null == m ? void 0 : "tabpanel",
                                        "aria-labelledby": h,
                                        className: gn.fm,
                                        children: g,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            p,
            v
                ? null
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(mv, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nO, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function gr(e) {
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
            previewPanelId: v,
            previewPanelLabelledBy: b,
            chatOpen: j,
            onCloseChat: y,
            onRestoreVersion: w,
            onImportProject: k,
            debugOpen: A = !1,
            onCloseDebug: S,
            restoreState: C,
            previewReady: I,
            previewGate: N,
            previewBanner: E,
            availability: _,
            activeMode: M,
            widgetApplicationId: P,
            overlayWidgetSize: R,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, hH.k)(s, P);
    let $ = m.type === eY.U.MAIN || (0, tt.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tP.A], () => ({
            mobile: tP.A.isBuilderPreviewMobile(),
            landscape: tP.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? h7.aX.LANDSCAPE : h7.aX.PORTRAIT), (h6 = e));
                else {
                    if (h6 !== e) return;
                    ((l = h7.aX.UNHANDLED), (h6 = null));
                }
                cu.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nF.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nF.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, eX.yf)(_, M),
        G = null != d && (0, tt.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, tR.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, tt.Mm)(t)) e.id !== l.current && (0, e6.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mq), (0, eG.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mq && (0, eG.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            if (null != s)
                return (
                    hQ ||
                        ((hQ = !0),
                        rJ.A.addChangeListener(hJ),
                        e0.Ay.addChangeListener(hJ),
                        mI.A.addChangeListener(hJ),
                        tP.A.addChangeListener(hJ),
                        eU.A.addChangeListener(hJ),
                        (0, eE.W3)(hJ),
                        hJ()),
                    (0, eA.y5)(s)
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
        z = (0, t1.P)({ maxWidth: U, minWidth: 450 }),
        B = j || $;
    return (0, i.jsx)("div", {
        className: gn.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: gn.LB,
            children: (0, i.jsx)(gl, {
                projectId: s,
                designFeedbackToggleRef: u,
                applicationId: d,
                previewApplicationId: f,
                surface: m,
                header: p,
                controlBar: x,
                previewPanelId: v,
                previewPanelLabelledBy: b,
                showsFrame: F,
                paused: T,
                banner: E,
                mainClassName: null == p ? void 0 : o()(gn.ez, { [gn.zt]: j }),
                content: (0, i.jsx)(hL, {
                    applicationId: d,
                    previewApplicationId: f,
                    surface: m,
                    frameLaunchParams: h,
                    backgroundPreviewSurfaces: g,
                    previewReady: I,
                    previewGate: N,
                    availability: _,
                    activeMode: M,
                    widgetApplicationId: P,
                    overlayWidgetSize: R,
                    projectId: s,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, i.jsx)(mO, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && B
                        ? (0, i.jsx)("div", {
                              className: j ? o()(gn.v7, { [gn.z4]: z, [gn.iu]: z && null != x }) : gn.LL,
                              children: (0, i.jsx)(tJ.A, {
                                  sidebarType: tJ.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: gn.cO,
                                      children: A
                                          ? (0, i.jsx)(mr, { projectId: s, onClose: S ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mC.Ay, { projectId: s }),
                                                    (0, i.jsx)(gi, { projectId: s, onClose: y }),
                                                    (0, i.jsx)("div", {
                                                        className: gn.cb,
                                                        children: (0, i.jsx)(
                                                            dG,
                                                            {
                                                                projectId: s,
                                                                restoreState: C,
                                                                onRestoreVersion: w,
                                                                onImportProject: k,
                                                                escapeScopeRef: D,
                                                                visible: j,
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
function gi(e) {
    let { projectId: t, onClose: n } = e,
        l = ej.intl.string(eb.default.vLoFRs),
        r = ej.intl.string(eb.default.JD6Oit);
    return (0, i.jsx)(t0.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(dz, { projectId: t }),
                (0, i.jsx)(gt, { projectId: t }),
                (0, i.jsx)(t0.Ay.Icon, { icon: tQ.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(t0.Ay.Title, { children: l }),
    });
}
var ga = n(473935),
    gs = n(785389),
    gu = n(889558),
    go = n(860402);
let gc = new Set();
var gd = n(127139),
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
        p = (0, s3.CU)(t),
        x = (0, s3.nO)(t),
        v = (0, tF.UC)(t),
        { pending: b, connect: j } = (function (e, t) {
            let [n, l] = a.useState(gc),
                r = a.useRef(gc),
                i = a.useCallback((e) => {
                    ((r.current = (0, gs.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, gs.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, go.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gu.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, gs.rq)(l.error)
                                              ? ej.intl.string(eb.default["jCQ/1B"])
                                              : ej.intl.string(eb.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gg),
        y = (0, c.bG)([rQ.A], () => rQ.A.getDeclaredConnections(t), [t]),
        w = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: ej.intl.string(eb.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: ej.intl.formatToPlainString(eb.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: ej.intl.formatToPlainString(eb.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, gs.Xl)(y), [y]), connectPending: b }),
        k = a.useMemo(() => new Map(y.map((e) => [e.type, e])), [y]);
    return (0, i.jsxs)(ta.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(ts.rX, {
                      children: (0, i.jsx)(ts.Dr, { id: "remix", label: ej.intl.string(eb.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(ts.rX, {
                children: [
                    r
                        ? (0, i.jsx)(ts.Dr, {
                              id: "move",
                              label: ej.intl.string(eb.default.J9OF2X),
                              action: () => (0, gh.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(ts.Dr, { id: "export", label: ej.intl.string(eb.default.WsEEP7), action: s }),
                    (0, i.jsx)(ts.Dr, { id: "history", label: ej.intl.string(eb.default["3hIVou"]), action: u }),
                ],
            }),
            cR.p5 || null != d
                ? (0, i.jsxs)(ts.rX, {
                      children: [
                          cR.p5
                              ? (0, i.jsx)(ts.Dr, {
                                    id: "copy-link",
                                    label: ej.intl.string(ej.t.WqhZss),
                                    icon: rg.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rg.LinkIcon },
                                    action: () => (0, gd.V)(l, t),
                                })
                              : null,
                          cR.p5
                              ? (0, i.jsx)(ts.Dr, {
                                    id: "copy-project-id",
                                    label: ej.intl.string(eb.default["nm/zuU"]),
                                    icon: ga.IdIcon,
                                    leadingAccessory: { type: "icon", icon: ga.IdIcon },
                                    action: () => (0, gd.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(ts.sL, {
                                    id: "debug",
                                    label: ej.intl.string(eb.default.Mt5k9d),
                                    leftIcon: cP.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cP.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || w.length > 0
                ? (0, i.jsxs)(ts.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(ts.Dr, {
                                    id: "connect-tool",
                                    label: ej.intl.string(eb.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          w.map((e) =>
                              (0, i.jsx)(
                                  ts.Dr,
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
                ? (0, i.jsxs)(ts.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(ts.Dr, {
                                    id: "unpublish",
                                    label: ej.intl.string(eb.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = e0.Ay.getProject(t);
                                        null != e && (0, gf.A)({ project: e });
                                    },
                                })
                              : null,
                          x
                              ? (0, i.jsx)(ts.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: ej.intl.string(eb.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = e0.Ay.getProject(t);
                                        null != e && (0, gf.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(ts.Dr, {
                              id: "delete",
                              label: ej.intl.string(ej.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != v
                ? (0, i.jsx)(ts.rX, {
                      children: (0, i.jsx)(ts.Dr, {
                          id: "unpublish-from-server",
                          label: ej.intl.string(eb.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = e0.Ay.getProject(t);
                              null != e && (0, tW.A)({ project: e, target: v, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gx(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tu.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gp, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(y.A.Icon, {
                ref: t,
                icon: a2.MoreHorizontalIcon,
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
var gv = n(663417),
    gb = n(31300),
    gj = n(646270),
    gy = n(831453),
    gw = n(358618),
    gk = n(70688),
    gA = n(80291),
    gS = n(64656),
    gC = n(100663),
    gI = n(152916),
    gN = n(65051),
    gE = n(51906),
    g_ = n(851767),
    gM = n(318176),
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
            let n = (0, hO.cR)(e?.id ?? null),
                l = (0, eE.Zv)(t),
                r = (0, c.bG)(
                    [hk.A, mI.A],
                    () => null != e && hk.A.getWindowOpen(lA.MLl.ACTIVITY_POPOUT) && mI.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tR.x1)(e) || r || l) return null;
            let i = (0, hO.fl)(e.id);
            return null != i && (0, gG.Ub)(i) ? { active: n, toggle: () => (0, hO.U8)(e.id) } : null;
        })(s, t),
        m = n ? mF.PlayIcon : gR.PauseIcon,
        h = f?.active === !0 ? gT.FullscreenExitIcon : gL.FullscreenEnterIcon,
        g = o ? g$.WindowReturnIcon : gD.WindowLaunchIcon,
        p = ej.intl.string(eb.default.WjdaFw),
        x = (0, hV.UJ)(t),
        v = null != x ? (0, gF.FO)(x) : null;
    return (0, i.jsx)(ta.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(ts.rX, {
            children: [
                (0, i.jsx)(ts.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ej.intl.string(n ? eb.default.ZKd2Cw : eb.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(ts.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ej.intl.string(f.active ? ej.t.Z7MyNB : ej.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(ts.Dr, {
                          id: "toggle-popout",
                          icon: g,
                          leadingAccessory: { type: "icon", icon: g },
                          label: ej.intl.string(o ? ej.t["NKV/MO"] : ej.t["3Zypbv"]),
                          subtext: a && !o ? p : void 0,
                          disabled: a && !o,
                          action: u,
                      })
                    : null,
                null != v
                    ? (0, i.jsx)(ts.Dr, {
                          id: "open-devtools",
                          icon: gO.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gO.AngleBracketsIcon },
                          label: ej.intl.string(eb.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gz(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tu.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tu.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gU, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(t0.Ay.Icon, {
                ref: t,
                icon: gq.ChevronLargeDownIcon,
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
var gB = n(705609);
function gK(e) {
    if ("app_channel" === e.type) return void (0, cn.pX)(lA.BVt.CHANNEL(e.guildId, e.channelId));
    let t = w.default.getCurrentUser()?.id;
    null != t && (0, gC.openUserProfileModal)({ userId: t, appContext: lA.BRT.APP });
}
function gW(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(t0.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gH(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        o,
        h,
        g,
        p,
        x,
        v,
        b,
        j,
        y,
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
            agentDrivingPreview: $,
            previewControlsBlocked: D,
            blockedPreviewControlLabel: O,
            previewPanelId: q,
            editToggle: F,
        } = e,
        {
            previewTargetOptions: G,
            handleSelectPreviewTarget: U,
            previewFrame: z,
            refreshFrame: B,
            isRefreshing: K,
            handleRefresh: W,
            mobilePreview: H,
            mobilePreviewLabel: V,
            handleToggleMobilePreview: X,
            landscapePreview: Y,
            rotatePreviewLabel: Z,
            handleRotatePreview: Q,
        } = C,
        J = "frame" === I,
        ee = (0, gS.A)(z?.id),
        { pending: et, refresh: en } = (0, gA.A)(M),
        el = eg(S.id) && !P,
        er =
            ((n = (0, tB.A)(S)),
            (l = (0, sQ.fL)(S)),
            (r = S?.application_id ?? null),
            (s = S?.id ?? null),
            (o = null != (u = N?.mode === "frame" && N.surface === eY.U.APP_CHANNEL ? N : null)),
            (h = u?.view?.id ?? null),
            (g = u?.appChannel ?? null),
            (p = (0, c.bG)(
                [lj.A, ce.A, w.default, ly.A, tG.A],
                () => {
                    if (!n || !o || null == l || null == r || null == s) return null;
                    let e = tG.A.getPublishStatus(s)?.views?.mounts.appChannels ?? [],
                        t = Object.values(lj.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === lA.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    ce.A.can(lA.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != h) {
                        let n = e.filter((e) => e.view === h),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lb.m1)(e, w.default, ly.A) === (0, gN.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != g) {
                        let e = (0, gN.A)(g);
                        return t.find((t) => (0, lb.m1)(t, w.default, ly.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, o, l, r, s, h, g],
            )),
            n
                ? N?.mode === "widget"
                    ? { type: "profile" }
                    : null != l && null != p
                      ? { type: "app_channel", guildId: l, channelId: p }
                      : null
                : null),
        ei =
            ((t = N?.mode === "widget"),
            (x = (0, tB.A)(S)),
            (v = (0, c.bG)([e9.default], () => e9.default.getId())),
            (b = t && ("guild" === S.install_scope || S.owner_user_id === v)),
            (j = x && S.supported_surfaces?.includes(ez.q7.PROFILE_WIDGET) === !0),
            (y = (0, c.bG)(
                [e0.Ay, tE.A],
                () =>
                    "user" === S.install_scope &&
                    (e0.Ay.getIntegrationStatus(S.id) ?? tE.A.getIntegrationStatus(S.id))
                        ?.owner_authorization_revoked === !0,
                [S.id, S.install_scope],
            )),
            (k = b && j && !y),
            a.useEffect(() => {
                k && (0, gE.yO)((0, ak.eO)(v));
            }, [k, v]),
            (A = (0, c.bG)(
                [g_.A],
                () => {
                    let e = g_.A.getUserProfile(v);
                    return (
                        !!k &&
                        null != e &&
                        null == e.fetchError &&
                        !(e.widgets ?? []).some((e) => (0, sk.E)(e, S.application_id))
                    );
                },
                [k, v, S.application_id],
            )),
            t ? (b && !k ? "publish_first" : x ? (A ? "add" : "open") : null) : null),
        ea = a.useRef(!1),
        es = J ? (0, gI.A)(z) : null,
        eu = ej.intl.string(eb.default.B6hJQC),
        eo = null;
    if ("publish_first" === ei) {
        let e = ej.intl.string(eb.default.kDnsfQ);
        eo = (0, i.jsx)(f.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, i.jsx)(m.$, {
                variant: "primary",
                size: "sm",
                text: eu,
                "aria-label": `${eu}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === ei
            ? (eo = (0, i.jsx)(m.$, {
                  variant: "primary",
                  size: "sm",
                  text: eu,
                  onClick: async function () {
                      if (ea.current || (0, gM.mV)(S.application_id)) return;
                      function e() {
                          ea.current = !1;
                      }
                      function t() {
                          gK({ type: "profile" });
                      }
                      if (((ea.current = !0), "guild" === S.install_scope))
                          return void (0, gP.A)(S.application_id, t, S.id, e);
                      let n = !1;
                      try {
                          n = await (0, gM.iD)(S.application_id);
                      } catch {
                          (0, d.P0)({ text: ej.intl.string(eb.default.to9Sp4), variant: "critical" });
                          return;
                      } finally {
                          e();
                      }
                      n
                          ? t()
                          : (0, d.P0)({
                                text: ej.intl.formatToPlainString(ej.t.PnKwcR, { maxWidgets: 10 }),
                                variant: "critical",
                            });
                  },
              }))
            : "open" === ei
              ? (eo = (0, i.jsx)(m.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ej.intl.string(eb.default["+W6q0F"]),
                    onClick: () => gK({ type: "profile" }),
                }))
              : er?.type === "app_channel" &&
                (eo = (0, i.jsx)(m.$, {
                    variant: "secondary",
                    size: "sm",
                    text: ej.intl.string(eb.default.BNaTA3),
                    onClick: () => gK(er),
                }));
    let ec = null;
    "widget" === I
        ? null != M &&
          (ec = (0, i.jsx)(gW, {
              icon: gv.RefreshIcon,
              label: ej.intl.string(eb.default["/nOi5n"]),
              disabled: et,
              onClick: en,
          }))
        : (0, tR.x1)(B) &&
          (ec = (0, i.jsx)(gW, {
              icon: gv.RefreshIcon,
              label: ej.intl.string(eb.default.FZIHQN),
              disabled: K,
              onClick: W,
          }));
    let ed = O(V),
        ef = O(Z),
        em = null != F || null != ec || J || ee;
    return (0, i.jsxs)("div", {
        className: gB.M0,
        children: [
            (0, i.jsx)(tC, { targets: G, activeTarget: N, projectName: S.name, onSelect: U, onAdd: _, panelId: q }),
            (0, i.jsxs)("div", {
                className: gB.o1,
                children: [
                    eo,
                    em
                        ? (0, i.jsxs)("div", {
                              className: gB.Io,
                              children: [
                                  F,
                                  J
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(gW, {
                                                    icon: H ? gb.ScreenIcon : gj.MobilePhoneIcon,
                                                    label: ed,
                                                    disabled: D,
                                                    onClick: X,
                                                }),
                                                H
                                                    ? (0, i.jsx)(t0.Ay.Icon, {
                                                          icon: gy.RotateIcon,
                                                          tooltip: ef,
                                                          "aria-label": ef,
                                                          role: "switch",
                                                          "aria-checked": Y,
                                                          selected: Y,
                                                          disabled: D,
                                                          onClick: Q,
                                                      })
                                                    : null,
                                            ],
                                        })
                                      : null,
                                  ec,
                                  null != es
                                      ? (0, i.jsx)(gW, {
                                            icon: es.muted ? gw.VoiceXIcon : tf.VoiceNormalIcon,
                                            label: es.label,
                                            onClick: es.toggle,
                                        })
                                      : null,
                                  ee
                                      ? (0, i.jsx)(gW, {
                                            icon: gk.DoorExitIcon,
                                            label: ej.intl.string(eb.default["/TlGcK"]),
                                            onClick: E,
                                        })
                                      : null,
                                  J
                                      ? (0, i.jsx)(gz, {
                                            projectId: S.id,
                                            previewPaused: P,
                                            pauseDisabled: !P && $,
                                            onTogglePreviewPaused: R,
                                            drawing: el,
                                            fullscreenFrame: P ? null : z,
                                            onTogglePopout: T,
                                            poppedOut: L,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                ],
            }),
        ],
    });
}
var gV = n(845079),
    gX = n(631417);
function gY(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = ej.intl.string(eb.default.FzfmQ8);
    return (0, i.jsx)(y.A, {
        hideSearch: !0,
        toolbar: n,
        className: gX.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: gX.QF,
            children: [
                null == r
                    ? (0, i.jsx)(ut.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nd.A.colors.ICON_STRONG,
                          className: gX.Kk,
                      })
                    : null,
                null != l
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(y.A.Title, { onClick: l.onClick, children: l.title }),
                              (0, i.jsx)(y.A.Caret, {}),
                          ],
                      })
                    : null,
                null != r && null != a
                    ? (0, i.jsx)(f.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(ti.D, {
                              className: gX.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(gV.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(y.A.Title, { className: gX.Qw, wrapperClassName: gX.DD, children: t }),
                s
                    ? (0, i.jsxs)(v.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: gX.qY,
                          children: [
                              (0, i.jsx)(l$.PencilIcon, {
                                  size: "xxs",
                                  color: nd.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              ej.intl.string(eb.default["2+GiMw"]),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var gZ = n(606128),
    gQ = n(323140);
function gJ(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: b, guildId: A } = e,
        S = a.useContext(eO.A),
        [C] = a.useState(() => (null != S ? eF.A.getProjectView(S) : null)),
        [I, N] = a.useState(C?.chatOpen ?? !0),
        [E, _] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != S && (0, eq.g7)(S, { chatOpen: I, debugOpen: E });
    }, [S, I, E]);
    let M = a.useCallback(
            (e) => {
                null != S && (0, eq.g7)(S, { previewSelection: e });
            },
            [S],
        ),
        P = (0, eN.Qy)(),
        R = (0, e_.f)("ConjureSelectedProjectScreen"),
        T = a.useCallback(() => N(!0), []),
        L = a.useCallback(() => {
            (_(!1), N(!0));
        }, []),
        { restoreState: $, handleRestoreVersion: D } = (function (e, t) {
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
                                (0, eL.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, d.P0)({
                                                        text: ej.intl.formatToPlainString(eb.default.Z4n6LX, {
                                                            title: (0, eT.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, e$.c)(o, r);
                                                null != e && (0, d.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, d.P0)({
                                                    text: ej.intl.string(eb.default["PSdo+w"]),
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
        })(s, L),
        q = s?.id ?? null,
        G = (0, eD.bP)(),
        U = G?.blocking === !0 && G.projectId === q,
        {
            integrationStatus: z,
            isPreviewApplicationLoading: K,
            checkingIntegration: W,
            previewReady: H,
            hasFrame: V,
        } = (function (e) {
            let [t, n] = a.useState(null),
                l = e?.id ?? null,
                r = a.useRef(l),
                i = a.useRef(null);
            r.current = l;
            let s = (0, c.bG)(
                    [e0.Ay, tE.A],
                    () => (null == l ? null : (e0.Ay.getIntegrationStatus(l) ?? tE.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, e7.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, eX.Qg)({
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
                            await (0, e7.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tN.CG)(l)?.catch(() => (0, tN.U1)(l, e.signal)) ?? (0, tN.U1)(l, e.signal));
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
        X =
            (0, c.bG)([tG.A], () => (null == q ? void 0 : tG.A.getPublishStatus(q)?.previewAppChannels), [q]) ??
            z?.preview_app_channels,
        Y = (0, c.bG)([tG.A], () => (null == q ? void 0 : tG.A.getPublishStatus(q)?.views?.views), [q]),
        Z = (0, c.bG)([tG.A], () => (null == q ? null : (tG.A.getPublishStatus(q)?.publishState ?? null)), [q]),
        Q = (0, c.bG)(
            [eA.Ay],
            () => {
                if (null == q) return !1;
                let e = eA.Ay.getConnState(q);
                return "failed" === e || "closed" === e;
            },
            [q],
        ),
        J = (0, c.bG)([w.default], () => w.default.getCurrentUser()?.id),
        ee = (0, c.bG)([eA.Ay], () => null != q && eA.Ay.isAccessRefused(q, J), [q, J]),
        {
            availability: et,
            activeMode: en,
            setMode: el,
            frameSurface: eu,
            frameSurfaceOptions: eo,
            setFrameSurface: em,
            appChannel: eh,
            setAppChannel: ek,
            view: eS,
            setView: eC,
            frameLaunchParams: eB,
            widgetApplicationId: eK,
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
                    previewAppChannels: f = tn,
                    previewViews: m = tl,
                    initialSelection: h,
                    onSelectionChange: g,
                } = e,
                [p, x] = a.useState(h?.mode ?? null),
                [v, b] = a.useState(h?.frameSurface ?? null),
                [j, y] = a.useState(h?.appChannel ?? null),
                [w, k] = a.useState(h?.view ?? null),
                [A, S] = a.useState(t);
            A !== t && (S(t), null != A && (x(null), b(null), y(null), k(null)));
            let C = a.useRef(g);
            (a.useLayoutEffect(() => {
                C.current = g;
            }),
                a.useEffect(() => {
                    C.current?.({ mode: p, frameSurface: v, appChannel: j, view: w });
                }, [p, v, j, w]));
            let I = null != n && n === t ? n : null,
                N = (0, c.bG)([e9.default], () => e9.default.getId()),
                { applicationWidgetConfig: E } = (0, e5.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, eX.yZ)({
                    widgetTop: _?.[e4.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[e4.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[e4.m.MINI_PROFILE] != null,
                }),
                P = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, e7.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: $ } = (0, e7.YY)(t ?? void 0),
                D = l || (0, e8.X)(L),
                O = null != t && $ && null == L,
                q = (0, eX.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eX.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = a.useMemo(() => (0, te.ku)(r, m), [r, m]),
                {
                    frameSurface: z,
                    view: B,
                    appChannel: K,
                } = (0, te.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = B?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, tt.sY)(t, z, W);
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
                        n = U.map(te.BR),
                        l = !F && (0 === e.length || U.includes(eY.U.MAIN));
                    for (let r of (0, tt.Mm)(t)) {
                        let t = (0, tt._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === eY.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e6.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, eX.Qs)(p, G),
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
            declaredActivity: V,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: z?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: z?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(ez.q7.OVERLAY) === !0,
            previewAppChannels: X,
            previewViews: Y,
            initialSelection: C?.previewSelection,
            onSelectionChange: M,
        }),
        eW = eH(s);
    ((0, eV.x)(q, (e) => {
        et.modes.includes(e) && el(e);
    }),
        eI(q, () => {
            (N(!0), _(!0));
        }));
    let eZ = et.modes.includes("frame"),
        eQ = (0, c.bG)([eU.A], () => eU.A.isPaused(q), [q]),
        eJ = (function (e) {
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
                                          surface: eY.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === eY.U.APP_CHANNEL && n.length > 1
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
                x = (0, c.bG)([tP.A], () => tP.A.isBuilderPreviewMobile()),
                v = ej.intl.string(x ? eb.default.tKGF0Q : eb.default.peqEOY),
                b = a.useCallback(() => (0, eG.GG)(!x), [x]),
                j = (0, c.bG)([tP.A], () => tP.A.isBuilderPreviewLandscape()),
                y = ej.intl.string(j ? eb.default.tunI2l : eb.default.DoNdjA),
                w = a.useCallback(() => (0, eG.Lw)(!j), [j]),
                k = (0, tt.jS)(t),
                A = o?.customId,
                S = a.useMemo(() => (0, tt.Op)(k, r, A), [k, r, A]),
                C = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, tt.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tM.A)(t?.preview_application_id ?? null, S),
                N = (0, tM.A)(t?.preview_application_id ?? null, tR.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, tR.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, tt.Mm)(E.applicationId))
                            (0, tR.x1)(e) && !e.data.proxyTicketRefreshing && t_.A.refreshProxyTicket(e.id);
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
            project: s,
            modes: et.modes,
            activeMode: en,
            frameSurface: eu,
            frameSurfaceOptions: eo,
            previewAppChannels: X,
            previewViews: Y,
            frameLaunchParams: eB,
            setMode: el,
            setFrameSurface: em,
            setAppChannel: ek,
            setView: eC,
        }),
        { previewSurface: tr, backgroundPreviewSurfaces: ti, previewFrame: tu } = eJ,
        to = (0, j.A)(tu),
        tc = eZ && !eQ,
        td = eg(q),
        tf = to.isPoppedOut ? eb.default.pmkK8i : eQ ? eb.default.Yet11p : null,
        tm = null != tf;
    function th(e) {
        return null == tf ? e : ej.intl.formatToPlainString(tf, { label: e });
    }
    let tg = a.useCallback(() => N(!1), []),
        {
            designFeedbackActive: tp,
            designFeedbackToggleRef: tx,
            agentDrivingPreview: tv,
            designFeedbackLabel: tb,
            handleToggleDesignFeedback: tj,
        } = (function (e, t, n) {
            let { active: l } = B(e);
            a.useEffect(() => {
                null != e && l && !t && F(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eE.Zv)(e),
                s = ej.intl.string(i ? eb.default.Sme0T0 : l ? eb.default.vn5Rzu : eb.default["cl/Jyl"]),
                u = a.useCallback(() => {
                    if (null != e) {
                        if (l) return void F(e);
                        (n(), O(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(q, tc && (!to.isPoppedOut || td), L),
        [ty] = a.useState(() => k.isPlatformEmbedded && (0, tI.qM)());
    a.useEffect(() => {
        null != q && td && !tc && ed(q);
    }, [q, td, tc]);
    let tw = a.useCallback(() => {
            null != q &&
                (L(),
                (function (e) {
                    let t = ea(e);
                    if (null != t) {
                        t.active || es(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = er.getState();
                    er.setState({ byProject: { ...n, [e]: ei } });
                })(q),
                ef(q, "marker"));
        }, [q, L]),
        tk = a.useCallback(
            (e) => {
                if (null != q) {
                    L();
                    for (let t of ((ey = { projectId: q, text: e }), ew)) t();
                }
            },
            [q, L],
        ),
        tS = a.useCallback(() => {
            null != q && ec(q);
        }, [q]),
        tC =
            tm && !td
                ? th(ej.intl.string(eb.default["XWU+XF"]))
                : ej.intl.string(td ? eb.default.tuQ5f3 : tv ? eb.default.agwlrD : eb.default["XWU+XF"]),
        tD = tm ? th(ej.intl.string(eb.default["cl/Jyl"])) : tb,
        tO = a.useCallback(() => {
            _((e) => !e && (N(!0), !0));
        }, []),
        tY = a.useCallback(() => _(!1), []),
        tQ = a.useCallback(() => {
            null != q && (0, eG._j)(q);
        }, [q]),
        tJ = a.useCallback(() => {
            null != q && (eQ ? (0, eG._j)(q) : (0, eG.di)(q, tu?.id));
        }, [q, eQ, tu?.id]),
        t0 = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = tu?.id), (0, eA.Bn)(e), (0, e6.r)(t), (0, eG.rO)(e)), b());
        }, [s, tu?.id, b]),
        t1 =
            ((t = (0, ev.z)(s)),
            (l = a.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, ex.vt)(e);
                    null != n
                        ? (0, d.P0)({ text: n, variant: "critical" })
                        : (0, ep.A)({
                              title: ej.intl.formatToPlainString(eb.default["Gm+u1+"], { name: s.name }),
                              subtitle: ej.intl.string(eb.default.M7H3sJ),
                              confirmText: ej.intl.string(eb.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  T();
                                  try {
                                      await (0, ex.Hj)(t, e, ej.intl.string(eb.default.Owerd3));
                                  } catch {
                                      (0, d.P0)({ text: ej.intl.string(eb.default["Q+l4Hv"]), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, T],
            )),
            { onExport: t, onImport: (r = (0, ex.yN)(l)).open, importInput: r.input }),
        t2 = a.useCallback(async () => {
            null == q ||
                (await (async function (e, t) {
                    return (0, e1.Qq)(e0.Ay.getIntegrationStatus(e))
                        ? (await (0, e3.b)(e), e0.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                        : (await (0, e2.vL)(e, t)) !== "failed";
                })(q, A)) ||
                (0, d.P0)({ text: ej.intl.string(eb.default.ThLkCA), variant: "critical" });
        }, [q, A]),
        t3 = (function (e, t) {
            let n = (0, c.bG)([tT.A], () => (null == e ? null : tT.A.getPrompt(e)), [e]),
                l = (0, c.bG)([e0.Ay], () => (null == e ? null : (0, e1.Zu)(e0.Ay.getIntegrationStatus(e))), [e]),
                r = a.useMemo(() => (null == l ? [] : (0, e1.PR)(l)), [l]),
                [i, s] = a.useState(!1),
                u = n?.id ?? null,
                o = a.useCallback(async () => {
                    if (null != e && null != u) {
                        s(!0);
                        try {
                            let n = e0.Ay.getIntegrationStatus(e);
                            if ((0, e1.Qq)(n)) {
                                n?.integration_installed !== !0 && (await (0, e3.b)(e));
                                let t = (0, e1.Zu)(e0.Ay.getIntegrationStatus(e));
                                null != t && (await t$(e, t));
                            } else await (0, e2.vL)(e, t);
                        } finally {
                            s(!1);
                        }
                        (0, tL.aS)(e) && tT.A.getPrompt(e)?.id === u && (0, tL.xy)(e, u, "added");
                    }
                }, [u, t, e]),
                d = a.useCallback(() => {
                    null != e && null != u && (0, tL.xy)(e, u, "skipped");
                }, [u, e]);
            return a.useMemo(
                () => (null == n ? null : { prompt: n, permissions: r, adding: i, onAddBot: o, onDismiss: d }),
                [n, r, i, o, d],
            );
        })(q, A),
        t4 = (function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, ez._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                s = r && i && t?.preview_ready === !0 && (0, e1.Qq)(t),
                u = (0, c.bG)([eA.Ay], () => null != l && eA.Ay.isPreviewBotReady(l), [l]),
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
        })(s, z, en),
        t5 = (t3?.adding ?? !1) || K,
        t7 = a.useCallback(async () => {
            try {
                await t3?.onAddBot();
            } catch {
                (0, d.P0)({ text: ej.intl.string(eb.default["Cf+Xxg"]), variant: "critical" });
            }
        }, [t3]),
        t6 = t4
            ? { type: "checking" }
            : (0, eX.aN)(en, {
                    installScope: s?.install_scope ?? null,
                    previewReady: H,
                    integrationInstalled: z?.integration_installed ?? null,
                })
              ? { type: "bot_install", onAddBot: null != t3 ? t7 : t2, loading: t5 }
              : W && null == z
                ? { type: "checking" }
                : void 0,
        t8 =
            null == t3
                ? null
                : (0, i.jsx)(tq, {
                      reason: t3.prompt.reason,
                      permissions: t3.permissions,
                      loading: t5,
                      onAddBot: t7,
                      onDismiss: t3.onDismiss,
                  }),
        t9 = (0, c.bG)([e0.Ay], () => null != q && e0.Ay.isProjectDeleting(q), [q]);
    a.useEffect(() => {
        ((null == s && u) || t9) && b();
    }, [s, u, t9, b]);
    let {
            publishOptions: ne,
            publish: nt,
            state: nn,
            variant: nl,
            text: nr,
            hint: ni,
            pendingChanges: na,
        } = (0, tH.A)(q, A, W || K),
        ns = (0, tz.A)(q, nt, ne),
        nu = (0, tF.UC)(q),
        no = (0, tB.A)(s),
        nc = a.useCallback(() => {
            null != s && (0, tV.A)(s, A);
        }, [s, A]),
        nd = "frame" === en && !eQ && (0, tR.x1)(tu) && (to.isPoppedOut || to.canPopout),
        nf = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: $?.status === "restoring",
                    onRestoreVersion: (e, t) => D(e, t, !0),
                }),
                    (0, eR.mM)(async () => {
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
        }, [s, $?.status, D]);
    (0, eP.z)(q, nf);
    let nm = null == s || ee ? void 0 : () => (0, tX.A)(s.id, { guildId: A, isPreview: !0, publishOptions: ne }),
        nh = et.modes.includes("widget") && "available" === et.profileState ? eK : null,
        ng =
            null == nt || null == s || ("guild" !== s.install_scope && ("up_to_date" === nn || "auto_synced" === nn))
                ? null
                : (0, i.jsx)("div", {
                      className: gQ.As,
                      onMouseDown:
                          null == q || nt.disabled
                              ? void 0
                              : (e) => {
                                    0 === e.button && (0, tU.dx)(q);
                                },
                      onContextMenu:
                          null == nu
                              ? void 0
                              : (e) => {
                                    (0, tK.jA)(e, () =>
                                        (0, i.jsx)(ta.W, {
                                            "data-menu-migrated": !0,
                                            navId: `conjure-publish-actions-${s.id}`,
                                            "aria-label": ej.intl.string(ej.t.ogxXGq),
                                            onClose: tK.Z_,
                                            onSelect: tK.Z_,
                                            children: (0, i.jsx)(ts.Dr, {
                                                id: "unpublish-from-server",
                                                label: ej.intl.string(eb.default.mS61Dm),
                                                color: "danger",
                                                action: () => (0, tW.A)({ project: s, target: nu, action: "remove" }),
                                            }),
                                        }),
                                    );
                                },
                      children: (0, i.jsx)(f.m, {
                          text: ni,
                          children: (0, i.jsx)(m.$, {
                              size: "sm",
                              variant: nl,
                              icon: "publishing" === nn ? g0 : void 0,
                              text: "secondary" === nl ? ej.intl.string(eb.default["120EFN"]) : nr,
                              onClick: () => ns("header"),
                          }),
                      }),
                  }),
        np = ej.intl.string(eb.default.FzfmQ8),
        nx = ej.intl.string(eb.default.xjJAQm),
        nv = (0, i.jsx)(gY, {
            title: s?.name ?? ej.intl.string(eb.default.G1WwgK),
            project: s,
            onOpenProjectSettings: nm,
            draft: na,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: gQ.FO,
                          children: [
                              null != nm
                                  ? (0, i.jsx)(y.A.Icon, {
                                        icon: h.SettingsIcon,
                                        tooltip: np,
                                        "aria-label": np,
                                        onClick: nm,
                                    })
                                  : null,
                              (0, i.jsx)(gx, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: A,
                                  isOwner: (0, e0.PV)(s),
                                  onExport: t1.onExport,
                                  onHistory: nf,
                                  onConnectTool: R ? () => (0, eM.A)(s.id) : void 0,
                                  onToggleDebug: P ? tO : void 0,
                                  debugOpen: E,
                                  onRemix: no && (0, e0.H_)(s) ? nc : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: gQ.Cl,
                                  children: [(0, i.jsx)(tZ, { projectId: s.id }), ng],
                              }),
                              I || ee
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: gQ.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(y.A.Icon, {
                                                icon: g.PanelOpenIcon,
                                                tooltip: nx,
                                                "aria-label": nx,
                                                onClick: T,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        nb = a.useId(),
        nj = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: eY.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(en, eu, eh, eS),
        ny = eZ
            ? ty
                ? (0, i.jsx)(y.A.Icon, {
                      icon: p.ExperimentalDirectSelectIcon,
                      tooltip: tC,
                      "aria-label": tC,
                      role: "switch",
                      "aria-checked": td,
                      selected: td,
                      disabled: (tm || tv) && !td,
                      onClick: td ? tS : tw,
                  })
                : (0, i.jsx)(y.A.Icon, {
                      ref: tx,
                      icon: p.ExperimentalDirectSelectIcon,
                      tooltip: tD,
                      "aria-label": tD,
                      role: "switch",
                      "aria-checked": tp,
                      selected: tp,
                      disabled: tm || tv,
                      onClick: tj,
                  })
            : null,
        nw =
            null != s && (null == Z ? Q : "nothing_built" !== Z)
                ? (0, i.jsx)(gH, {
                      editToggle: ny,
                      project: s,
                      toolbar: eJ,
                      activeMode: en,
                      activeTarget: nj,
                      onCloseApp: t0,
                      onAdd: tk,
                      widgetRefreshApplicationId: nh,
                      previewPaused: eQ,
                      onTogglePreviewPaused: tJ,
                      onTogglePopout: nd ? (to.isPoppedOut ? to.popIn : to.popOut) : void 0,
                      poppedOut: to.isPoppedOut,
                      agentDrivingPreview: tv,
                      previewControlsBlocked: tm,
                      blockedPreviewControlLabel: th,
                      previewPanelId: nb,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(gQ.nj, gZ.T),
        children: [
            t1.importInput,
            (0, i.jsx)("main", {
                className: gQ.JX,
                children: U
                    ? (0, i.jsx)("div", {
                          className: gQ.j5,
                          children: (0, i.jsx)("div", {
                              className: gQ.sD,
                              children: (0, i.jsx)(x.D, {
                                  variant: "heading-lg/semibold",
                                  children: ej.intl.string(eb.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: gQ.j5,
                            children: [
                                nv,
                                (0, i.jsxs)("div", {
                                    className: gQ.sD,
                                    children: [
                                        (0, i.jsx)(x.D, {
                                            variant: "heading-lg/semibold",
                                            children: ej.intl.string(eb.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(v.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: ej.intl.string(eb.default.fINulo),
                                        }),
                                        (0, i.jsx)(m.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: ej.intl.string(eb.default["WFJ/vb"]),
                                            onClick: () => (0, tN.EY)(A),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : ee
                        ? (0, i.jsxs)("div", {
                              className: gQ.j5,
                              children: [
                                  nv,
                                  (0, i.jsx)("div", {
                                      className: gQ.sD,
                                      children: (0, i.jsx)(x.D, {
                                          variant: "heading-lg/semibold",
                                          children: ej.intl.string(eb.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(e2.bI.Provider, {
                              value: ne,
                              children: (0, i.jsx)(
                                  gr,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tx,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: tr,
                                      frameLaunchParams: eB,
                                      backgroundPreviewSurfaces: ti,
                                      header: nv,
                                      controlBar: nw,
                                      previewPanelId: null == nw ? void 0 : nb,
                                      previewPanelLabelledBy: null == nw || null == nj ? void 0 : tA(nb, nj),
                                      chatOpen: I,
                                      onCloseChat: tg,
                                      debugOpen: P && E,
                                      onCloseDebug: tY,
                                      onRestoreVersion: D,
                                      onImportProject: (0, e0.PV)(s) ? t1.onImport : void 0,
                                      restoreState: $,
                                      previewReady: H,
                                      previewGate: t6,
                                      previewBanner: t8,
                                      availability: et,
                                      activeMode: en,
                                      widgetApplicationId: eK,
                                      overlayWidgetSize: eW,
                                      previewPaused: eQ,
                                      onResumePreview: tQ,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
function g0() {
    return (0, i.jsx)(b.y, { type: b.t.SPINNING_CIRCLE_SIMPLE, className: gQ.Hv, itemClassName: gQ.C5 });
}
