n.d(t, { A: () => gG });
var l,
    r,
    i = n(477900),
    a = n(582128),
    s = n.t(a, 2),
    u = n(503698),
    o = n.n(u),
    c = n(855986),
    d = n(866665),
    f = n(821609),
    m = n(625903),
    h = n(259730),
    g = n(604525),
    p = n(534514),
    x = n(834730),
    v = n(289873),
    b = n(646973),
    j = n(742589),
    y = n(287809),
    w = n(723702),
    k = n(839214);
n(321073);
let A = Object.freeze({ x: 0.5, y: 0.5 });
function C(e) {
    return "" !== e.trim();
}
function S(e) {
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
function I(e) {
    let { kind: t, name: n } = S(e);
    return [t, n].filter((e) => "" !== e).join(" ");
}
function N(e) {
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
let E = "[conjure:selected] ",
    _ = " \u2014 ";
function M(e) {
    if (!e.startsWith(E)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(E.length),
        i = r.indexOf(_),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
let R = Object.freeze({ active: !1, annotations: Object.freeze([]), context: null }),
    P = new Map(),
    T = new Set();
function L(e) {
    return P.get(e) ?? R;
}
function $(e, t) {
    for (let n of (t.active || 0 !== t.annotations.length ? P.set(e, t) : P.delete(e), [...T]))
        try {
            n();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function D(e) {
    let t = L(e);
    t.active || $(e, { ...t, active: !0 });
}
function O(e) {
    let t = L(e);
    t.active && $(e, { ...t, active: !1 });
}
function q(e) {
    P.has(e) && $(e, R);
}
function F(e, t) {
    let n = L(e);
    n.active && $(e, { ...n, context: t });
}
function G(e, t) {
    return null != t && e.authorId === t;
}
function U(e) {
    return (
        T.add(e),
        () => {
            T.delete(e);
        }
    );
}
function z(e) {
    let t = a.useCallback(() => (null == e ? R : L(e)), [e]);
    return a.useSyncExternalStore(U, t, t);
}
(n(134528), n(947204));
let B = { past: [], present: [], future: [] };
function K(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function W(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function H(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => W(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: W(e.from, t, n), to: W(e.to, t, n) };
        case "text":
            return { ...e, at: W(e.at, t, n) };
    }
}
function V(e) {
    return e.some((e) => "erase" !== e.kind);
}
function X(e, t) {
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
function Y(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function Z(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function J(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => Z(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = Z(e.from, t),
                l = Z(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = Z(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function Q(e) {
    return V(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let ee = [3, 6, 12],
    et = [10, 20, 40],
    en = new Map(),
    el = (0, k.D)(() => ({ byProject: {} })),
    er = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: B,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function ei(e) {
    return el.getState().byProject[e] ?? null;
}
function ea(e, t) {
    let n = ei(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = el.getState();
    el.setState({ byProject: { ...r, [e]: l } });
}
function es(e, t) {
    null == t ? en.delete(e) : en.set(e, t);
}
function eu(e) {
    return en.get(e)?.() ?? Promise.resolve(null);
}
function eo(e) {
    let t = ei(e);
    if (null != t) {
        if (!Q(t)) return void ec(e);
        (t.active && ea(e, (t) => ({ ...t, active: !1, keptStill: eu(e) })), q(e));
    }
}
function ec(e) {
    if (null == ei(e)) return;
    let { [e]: t, ...n } = el.getState().byProject;
    (el.setState({ byProject: n }), q(e));
}
function ed(e, t) {
    null != ei(e) &&
        (ea(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? D(e) : O(e));
}
function ef(e, t) {
    ea(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return K(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return K(
                        e,
                        e.present.map((e) => (e.id === t.id ? H(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : K(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : K(e, []);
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
function em(e) {
    ea(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function eh(e) {
    return el.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var eg = n(314116),
    ep = n(858899),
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
let eC = new Set(),
    eS = null;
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
                eC.add(t),
                () => {
                    eC.delete(t);
                }
            );
        }, [e]));
}
var eN = n(400421),
    eE = n(573083),
    e_ = n(971079),
    eM = n(61577),
    eR = n(686507),
    eP = n(192308),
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
var eJ = n(696645);
function eQ(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
var e0 = n(598748),
    e1 = n(294323),
    e2 = n(627363),
    e3 = n(457827),
    e4 = n(25451),
    e5 = n(46653),
    e7 = n(373677),
    e6 = n(754027);
let e8 = [],
    e9 = [];
var te = n(52724),
    tt = n(939249),
    tn = n(165862),
    tl = n(477782),
    tr = n(265872),
    ti = n(408278),
    ta = n(499373),
    ts = n(323384),
    tu = n(983851),
    to = n(794083),
    tc = n(861004),
    td = n(687966),
    tf = n(430392);
let tm = { [eY.U.APP_CHANNEL]: ts.AppsIcon, [eY.U.VOICE_CHANNEL]: tu.VoiceNormalIcon, [eY.U.MAIN]: to.ActivitiesIcon };
function th(e) {
    switch (e.mode) {
        case "frame":
            return tm[e.surface];
        case "widget":
            return tc.UserSquareIcon;
        case "overlay":
            return td.GameControllerIcon;
        case "bot":
            return tf.RobotIcon;
    }
}
var tg = n(989171);
let tp = [
    {
        id: "app-channel",
        icon: th({ mode: "frame", surface: eY.U.APP_CHANNEL }),
        label: eb.default.giV2I7,
        prompt: eb.default.cmSEup,
    },
    { id: "bot", icon: th({ mode: "bot" }), label: eb.default.hPEQqZ, prompt: eb.default.we48he },
    { id: "profile-widget", icon: th({ mode: "widget" }), label: eb.default.UZRBAV, prompt: eb.default.fQjSfg },
    { id: "overlay-widget", icon: th({ mode: "overlay" }), label: eb.default.SvQFfA, prompt: eb.default["2mTz98"] },
];
function tx(e) {
    let { onAdd: t, panelId: n, onCloseMenu: l } = e;
    return (0, i.jsx)(tn.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": ej.intl.string(eb.default.h2z6Lc),
        onClose: l,
        onSelect: l,
        children: (0, i.jsx)(tl.rX, {
            children: tp.map((e) => {
                let { id: n, icon: l, label: r, prompt: a } = e;
                return (0, i.jsx)(
                    tl.Dr,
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
function tv(e) {
    let t = a.useRef(null),
        n = ej.intl.string(eb.default.h2z6Lc);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: tr.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(tx, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)("div", {
                ref: t,
                className: tg.W,
                children: (0, i.jsx)(d.m, {
                    text: a ? null : n,
                    children: (0, i.jsx)(ti.K, {
                        icon: ta.PlusMediumIcon,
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
var tb = n(388155);
function tj(e, t) {
    return `${e}-tab-${eQ(t).replace(/\s+/g, "-")}`;
}
function ty(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function tw(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, onAdd: s, panelId: u } = e,
        c = null == n ? null : eQ(n),
        d = t.some((e) => eQ(e) === c) ? c : t.length > 0 ? eQ(t[0]) : null,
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${tb.Mf}`))) a.observe(e);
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
        let l = (0, te.C)({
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
    function v(e) {
        let t = f.current,
            n = e.currentTarget.closest(`.${tb.Mf}`);
        null != t && null != n && ty(t, n);
    }
    return (
        a.useLayoutEffect(() => {
            let e = f.current,
                t = h.current;
            null != e && null != t && ty(e, t);
        }, [c]),
        (0, i.jsxs)("div", {
            className: tb.Os,
            children: [
                (0, i.jsx)("div", {
                    ref: f,
                    className: o()(tb.vR, { [tb.e$]: g.left, [tb.Rh]: g.right }),
                    children: (0, i.jsx)("div", {
                        ref: m,
                        className: tb.gj,
                        role: "tablist",
                        "aria-label": ej.intl.string(eb.default.I2ucou),
                        children: t.map((e) => {
                            let t = eQ(e),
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
                                                ? (0, eJ.X)(e.surface)
                                                : ej.intl.formatToPlainString(eb.default["6xVl+N"], {
                                                      surface: (0, eJ.X)(e.surface),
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
                                s = th(e);
                            return (0, i.jsx)(
                                "div",
                                {
                                    ref: n ? h : void 0,
                                    className: o()(tb.Mf, { [tb.yR]: n }),
                                    children: (0, i.jsxs)(tt.D, {
                                        id: tj(u, e),
                                        className: tb.eg,
                                        role: "tab",
                                        "aria-selected": n,
                                        "aria-controls": n ? u : void 0,
                                        tabIndex: t === d ? 0 : -1,
                                        onClick: () => r(e),
                                        onKeyDown: p,
                                        onFocus: v,
                                        children: [
                                            (0, i.jsx)(s, { size: "xs", color: "currentColor", className: tb.Ll }),
                                            (0, i.jsx)(x.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: tb.Gn,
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
                (0, i.jsx)(tv, { onAdd: s, panelId: u }),
            ],
        })
    );
}
var tk = n(27184),
    tA = n(233470),
    tC = n(153207),
    tS = n(260498),
    tI = n(625180),
    tN = n(672929),
    tE = n(111534),
    t_ = n(165610),
    tM = n(769732),
    tR = n(485104),
    tP = n(141299),
    tT = n(789645),
    tL = n(286630);
function t$(e) {
    let { reason: t, loading: n, onAddBot: l, onDismiss: r } = e,
        a = ej.intl.string(eb.default.sRzJdk),
        s = ej.intl.string(eb.default.fTN8Xq);
    return (0, i.jsxs)("section", {
        className: tL.v,
        "aria-label": a,
        children: [
            (0, i.jsxs)("div", {
                className: tL.P,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: a }),
                    "" !== t &&
                        (0, i.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            tag: "span",
                            children: ej.intl.formatToPlainString(eb.default.cbU1iq, { reason: t }),
                        }),
                ],
            }),
            (0, i.jsx)(f.$, {
                variant: "primary",
                size: "sm",
                text: ej.intl.string(eb.default.RGeB11),
                onClick: l,
                loading: n,
            }),
            (0, i.jsx)(d.m, {
                text: s,
                asContainer: !0,
                children: (0, i.jsx)(ti.K, {
                    "aria-label": s,
                    icon: tT.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: r,
                    disabled: n,
                }),
            }),
        ],
    });
}
var tD = n(530165),
    tO = n(722701),
    tq = n(962998),
    tF = n(585412),
    tG = n(533835),
    tU = n(442433),
    tz = n(167483),
    tB = n(719593),
    tK = n(95264),
    tW = n(616334),
    tH = n(811587);
function tV(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [tS.Ay, tO.A],
            () => {
                let e = tS.Ay.getProject(t),
                    n = tO.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, tS.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, tH.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(tr.Q, {
              targetElementRef: r,
              position: "bottom",
              align: "right",
              ignoreModalClicks: !0,
              renderPopout: async () => {
                  let { default: e } = await Promise.all([
                      n.e(369167),
                      n.e(768625),
                      n.e(159957),
                      n.e(155326),
                      n.e(876773),
                      n.e(751977),
                  ]).then(n.bind(n, 159312));
                  return () => (0, i.jsx)(e, { projectId: t });
              },
              children: (e) =>
                  (0, i.jsx)(f.$, {
                      ...e,
                      buttonRef: r,
                      variant: "secondary",
                      size: "sm",
                      text: ej.intl.string(ej.t.RDE0Sc),
                  }),
          })
        : null;
}
var tX = n(450030),
    tY = n(812771),
    tZ = n(58736),
    tJ = n(743898),
    tQ = n(333007),
    t0 = n(621466),
    t1 = n(775121),
    t2 = n(989145),
    t3 = n(81369),
    t4 = n(826745),
    t5 = n(34595),
    t7 = n(470779);
function t6(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: s,
            onChange: u,
            onSubmit: c,
            onDismiss: f,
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
            takeRefs: C,
        } = (0, t5.FM)({ projectId: t, surface: "design", onUploadFile: g }),
        S = a.useRef(null),
        I = (m || j.length > 0) && A && !h,
        N = a.useCallback(() => {
            if (!I) return;
            let e = C();
            c(e.length > 0 ? e : void 0);
        }, [I, C, c]),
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
        [R, P] = a.useState(null);
    a.useLayoutEffect(() => {
        let e = M.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let T = R?.height ?? 44,
        L = l.left + 8,
        $ = l.top + 8,
        D = Math.max(n.x, L),
        O = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, $), Math.max($, l.top + l.height - T - 8));
    return (0, i.jsxs)("div", {
        ref: M,
        className: o()(t7.M0, { [t7.ho]: E && !h, [t7.ET]: h }),
        style: { left: D, top: O },
        "data-testid": "conjure-design-compose-bar",
        children: [
            x
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)("input", {
                              ref: S,
                              type: "file",
                              multiple: !0,
                              className: t7.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (y(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, i.jsx)(d.m, {
                              position: "bottom",
                              text: ej.intl.string(eb.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, i.jsx)("button", {
                                  type: "button",
                                  className: t7.tY,
                                  onClick: () => S.current?.click(),
                                  "aria-label": ej.intl.string(eb.default.lgvqSB),
                                  children: (0, i.jsx)(t3.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: t7.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(t4.y, {
                autoFocus: !0,
                rows: 1,
                className: t7.hF,
                value: s,
                placeholder: v ?? ("" === r ? ej.intl.string(eb.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": b ?? ej.intl.string(eb.default.KCYqWL),
                onChange: (e) => u(e.target.value),
                onPaste: h || !x ? void 0 : w,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), f());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), N());
                },
            }),
            j.length > 0
                ? (0, i.jsx)("div", {
                      className: t7.ZO,
                      children: j.map((e) => (0, i.jsx)(t5.Nl, { draft: e, onRemove: k }, e.localId)),
                  })
                : null,
        ],
    });
}
function t8(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function t9(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function ne(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? t8(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t8(e());
                l((e) => (t9(e, t) ? e : t));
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
var nt = n(876798),
    nn = n(48507),
    nl = n(193885),
    nr = n(744898),
    ni = n(803656),
    na = n(241326),
    ns = n(972213),
    nu = n(646514);
function no(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nc(e, t, n) {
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
let nd = nc("red", no(nu.A.unsafe_rawColors.RED_400), () => ej.intl.string(eb.default.tvXfjt)),
    nf = [
        nd,
        nc("yellow", no(nu.A.unsafe_rawColors.YELLOW_300), () => ej.intl.string(eb.default.FYuaJ1)),
        nc("green", no(nu.A.unsafe_rawColors.GREEN_360), () => ej.intl.string(eb.default["Vv+paS"])),
        nc("blue", no(nu.A.unsafe_rawColors.BLUE_345), () => ej.intl.string(eb.default.k9b1QJ)),
        nc("white", no(nu.A.unsafe_rawColors.WHITE), () => ej.intl.string(eb.default["1sOXwH"])),
    ];
function nm(e) {
    return nf.find((t) => t.id === e) ?? nd;
}
var nh = n(39416);
function ng(e) {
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
function np(e) {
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
function nx(e) {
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
function nv(e) {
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
let nb = ee.map((e) => nv(Math.min(16, e + 3))),
    nj = et.map((e) => nv(Math.min(16, e / 2.5))),
    ny = [eb.default.jZtZUr, eb.default.cTQdD0, eb.default.J3ucEg],
    nw = {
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
function nk(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(d.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: nh.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(nt.k, {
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
function nA(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(d.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(ti.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nC(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: nh.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: nh.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nS(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = nm(n.colorId),
        h = nw[o],
        g = ej.intl.string(eb.default.hUm825),
        p = ej.intl.string(eb.default.n5IA3a),
        x = ej.intl.string(eb.default.r5dX6t),
        v = ej.intl.string(eb.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: nh.t$,
        children: [
            (0, i.jsx)("div", {
                className: nh.NT,
                children: (0, i.jsx)(nk, {
                    icon: np,
                    label: ej.intl.string(eb.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ed(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: nh.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ej.intl.string(eb.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(nk, {
                        icon: ng,
                        label: ej.intl.string(eb.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ed(t, "move"),
                    }),
                    (0, i.jsx)(nk, {
                        icon: nn.LettersIcon,
                        label: ej.intl.string(eb.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ed(t, "text"),
                    }),
                    (0, i.jsx)(nC, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nk, {
                                icon: nl.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ed(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nb.map((n, l) =>
                                (0, i.jsx)(
                                    nk,
                                    {
                                        icon: n,
                                        label: ej.intl.string(ny[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (ea(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), O(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nC, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(nk, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ed(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nw).map((n) =>
                                (0, i.jsx)(
                                    nk,
                                    {
                                        icon: nw[n].icon,
                                        label: nw[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ed(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nC, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(nk, {
                                icon: nx,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ed(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nj.map((n, l) =>
                                (0, i.jsx)(
                                    nk,
                                    {
                                        icon: n,
                                        label: ej.intl.string(ny[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (ea(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), O(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nC, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(nA, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nf.map((n) =>
                                (0, i.jsx)(
                                    nk,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                ea(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)("div", { className: nh.Gz, role: "separator" }),
                    (0, i.jsx)(nA, {
                        icon: nr.UndoIcon,
                        label: ej.intl.string((0, w.cX)() ? eb.default["j/XmBQ"] : eb.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(nA, {
                        icon: ni.RedoIcon,
                        label: ej.intl.string((0, w.cX)() ? eb.default.C7jhpn : eb.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(nA, {
                        icon: na.TrashIcon,
                        label: ej.intl.string(eb.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: nh.Gz, role: "separator" }),
                    (0, i.jsx)(nA, { icon: ns.XLargeIcon, label: ej.intl.string(eb.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nI = nu.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nN = nu.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    nE = nu.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function n_(e, t, n) {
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
                    (e.strokeStyle = nE),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nM(e) {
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
let nR = { dx: 0, dy: 0 },
    nP = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nT = 1;
function nL(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = el.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = z(s),
        c = (0, eP.Rv)(),
        [d, f] = a.useState(!1);
    a.useEffect(() => {
        if (null != s)
            return () => {
                ei(s)?.active === !0 && ec(s);
            };
    }, [s]);
    let m = u?.active === !0 && "pick" === u.tool;
    a.useEffect(() => {
        null != s && m && !o && D(s);
    }, [s, m, o]);
    let h = a.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, tk.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, tQ.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tk.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (es(s, h), () => es(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(n$, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function n$(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = ne(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nR),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = nm(n.colorId),
        A = "pick" !== y,
        C = "marker" === n.tool ? ee[n.markerSize] : "eraser" === n.tool ? et[n.eraserSize] : null,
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
                                  i(n, `fill="none" stroke="${nN}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nI}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nI}" stroke="${nN}" stroke-width="1"`),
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
            a = null == i ? w.present : w.present.map((e) => (e.id === i.id ? H(e, h.dx, h.dy) : e)),
            u = v.current;
        n_(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
    }, [s, w.present, h]);
    a.useLayoutEffect(_, [_]);
    let M = a.useCallback(
            (e) =>
                null == s ? { x: 0, y: 0 } : { x: (e.clientX - s.left) / s.width, y: (e.clientY - s.top) / s.height },
            [s],
        ),
        R = a.useCallback(() => {
            let e = j.current;
            if (null == e || null == s) return;
            j.current = null;
            let n = {
                id: `mark-${nT++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (X(n, s) && ef(t, { type: "commit", shape: n }), o(null), em(t));
        }, [t, k, s]),
        P = a.useCallback(() => {
            ((j.current = null), o(null), em(t));
        }, [t]),
        T = a.useCallback(
            (e) => {
                if (0 !== e.button || null == s) return;
                if (null != j.current) return void R();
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
                                                      let l = Z(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => Z(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (Y(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = Z(e.from, n),
                                                                  r = Z(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => Y(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = Z(e.from, n),
                                                                  r = Z(e.to, n),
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
                        if (!V(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nT++}`,
                                kind: "erase",
                                width: et[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nT++}`,
                                kind: "marker",
                                color: k.value,
                                width: ee[n.markerSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nT++}`,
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
                ((b.current = null), g(nR), ef(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != s && X(n, s) ? (ef(t, { type: "commit", shape: n }), em(t)) : _());
        }, [t, s, h, _]),
        D = a.useCallback(() => eo(t), [t]),
        O = a.useCallback(() => ef(t, { type: "undo" }), [t]),
        q = a.useCallback(() => ef(t, { type: "redo" }), [t]),
        F = a.useCallback(() => ef(t, { type: "clear" }), [t]),
        G = a.useRef({ tool: y, selected: N, exit: D, undo: O, redo: q });
    if (
        (a.useLayoutEffect(() => {
            G.current = { tool: y, selected: N, exit: D, undo: O, redo: q };
        }),
        a.useEffect(() => {
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, t0.Cw)((0, t0.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                    (e.preventDefault(), ef(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = nP[s];
                null != u && (e.preventDefault(), ed(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (t1.A.disable(), () => t1.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let U = Math.max(8, s.left - c - 8),
        z = null == N ? null : J(null == b.current ? N : H(N, h.dx, h.dy), s);
    return (0, tQ.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: nh.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: nh.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: nh.Ji,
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
                                  className: nh.r1,
                                  style: { left: z.x, top: z.y, width: z.width, height: z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: nh.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: nh.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: nh.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: nh.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(t6, {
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
                          onSubmit: R,
                          onUploadFile: (e) => (0, t2.vX)(t, e),
                          onDismiss: P,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: nh.ej,
                    style: { left: U, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nS, { projectId: t, state: n, onExit: D, onUndo: O, onRedo: q, onClear: F }),
                }),
            ],
        }),
        document.body,
    );
}
var nD = n(308081),
    nO = n(516521),
    nq = n(683071),
    nF = n(65593),
    nG = n(218394),
    nU = n(115982),
    nz = n(886540);
function nB(e) {
    return !(0, nz.BL)(e) && !0 !== e.stopRequested;
}
var nK = n(104317),
    nW = n(643278),
    nH = n(566424),
    nV = n(683063),
    nX = n(140735),
    nY = n(847374),
    nZ = n(320448),
    nJ = n(138212);
function nQ(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, ...s } = e;
    return (0, i.jsxs)("section", {
        className: o()(nJ.Nr, r),
        ...s,
        children: [
            (0, i.jsxs)("header", {
                className: o()(nJ.wx, null != n && nJ.o5, a),
                children: [
                    (0, i.jsx)(x.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                    n,
                ],
            }),
            l,
        ],
    });
}
var n0 = n(148590);
function n1(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function n2(e) {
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
        b = h ? nY.ChevronSmallDownIcon : nZ.ChevronSmallRightIcon,
        j = null != n || l;
    return (0, i.jsxs)(nQ, {
        ...f,
        title: t,
        trailing: j
            ? (0, i.jsxs)("span", {
                  className: n0.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(tt.D, {
                                className: n0.L$,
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
        headerClassName: h ? void 0 : n0.RG,
        "data-superseded": l ? "true" : void 0,
        children: [c, (0, i.jsx)("div", { id: m, className: o()(n0.rf, u), hidden: !h, children: d })],
    });
}
var n3 = n(883646);
let n4 = [];
function n5(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: o()(n3.xL, {
            [n3.Vb]: "in_progress" === t,
            [n3.cT]: "completed" === t,
            [n3.GZ]: "unfinished" === t,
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
            (0, i.jsx)(v.y, {
                type: v.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: n3.Qd,
                itemClassName: n3.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: n3.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: n3.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function n7(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : n4), [n, t]),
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
        className: n3.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    nV.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: n3.MA,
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
                      className: n3.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function n6(e) {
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
            ((t = (r ?? n4).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? n4),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: n3.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: o()(n3.AS, { [n3.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(n5, { status: n }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: n3.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: n3.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(n7, { agents: c.get(e.id) ?? n4, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: n3.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(n5, { status: "pending" }),
                          (0, i.jsx)(x.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: n3.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: n3.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function n8(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ej.intl.formatToPlainString(eb.default["P/I+JW"], { completed: u, total: o }),
        d = ej.intl.formatToPlainString(eb.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(n2, {
        title: ej.intl.string(eb.default.RtzECX),
        meta: (0, i.jsx)(n1, { children: c }),
        superseded: s,
        showLabel: ej.intl.string(eb.default.RKyN9q),
        hideLabel: ej.intl.string(eb.default.xydHoj),
        className: n3.Nr,
        bodyClassName: n3.rf,
        beforeBody: r && !s ? (0, i.jsx)(nX.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(n6, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var n9 = n(308665),
    le = n(59678),
    lt = n(903847);
function ln(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: s, agents: u, onJumpToActivity: c } = e,
        f = null != n,
        [m, h] = a.useState(n ?? "top"),
        [g, p] = a.useState(f),
        [x, v] = a.useState(!1),
        [b, j] = a.useState(!1),
        [y, w] = a.useState(f);
    (y !== f && (w(f), null != n ? (h(n), p(!0)) : (v(!1), j(!1))),
        a.useEffect(() => {
            if (f || !g) return;
            let e = setTimeout(() => p(!1), 150);
            return () => clearTimeout(e);
        }, [f, g]),
        a.useEffect(() => {
            if (!g || !f) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => v(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [g, f]));
    let [k, A] = a.useState(!1),
        [C, S] = a.useState(!1),
        [I, N] = a.useState(b);
    (I !== b && (N(b), b ? A(!0) : S(!1)),
        a.useEffect(() => {
            if (b || !k) return;
            let e = setTimeout(() => A(!1), 150);
            return () => clearTimeout(e);
        }, [b, k]),
        a.useEffect(() => {
            if (!k || !b) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => S(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [k, b]));
    let E = null != l && l.length > 0,
        _ = a.useCallback(() => j((e) => !e), []);
    return g
        ? (0, i.jsxs)("div", {
              className: lt.qd,
              "data-placement": m,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: o()(lt.vK, { [lt.ho]: x && f, [lt.ET]: !f }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: o()(lt.Rk, le.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nH.A, {
                                        glyph: (0, i.jsx)(n9.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(tt.D, {
                                    className: lt.pZ,
                                    onClick: c,
                                    "aria-label": ej.intl.string(eb.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(lt.Rk, le.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nH.A, {
                                            glyph: (0, i.jsx)(n9.A, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          E
                              ? (0, i.jsx)(d.m, {
                                    text: ej.intl.string(eb.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, i.jsx)(tt.D, {
                                        className: lt.BO,
                                        onClick: _,
                                        "aria-expanded": b,
                                        "aria-label": ej.intl.string(eb.default.RtzECX),
                                        children: (0, i.jsx)(nW.ClipboardListIcon, {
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
                            className: o()(lt.vB, { [lt.pg]: b && C, [lt.ui]: !b }),
                            children: (0, i.jsx)(n8, {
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
let ll = new Map(),
    lr = (0, k.D)(() => ({ byMessageKey: {} }));
function li(e, t) {
    let { [e]: n, ...l } = lr.getState().byMessageKey;
    lr.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var la = n(195880),
    ls = n(287111),
    lu = n(16619);
function lo(e) {
    let t = (0, lu.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var lc = n(337232),
    ld = n(890497),
    lf = n(103557),
    lm = n(29073),
    lh = n(590077);
function lg(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        u = (function (e, t, n, l, r) {
            let i = lo(e),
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
                                : (0, ls.RQ)(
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
                    if (!S) return;
                    if (0 === k.length) return void I(o);
                    (h(!0), p(!1));
                    let l =
                        ((t = tS.Ay.getProject(e)?.name ?? e),
                        (n = ej.intl.formatToPlainString(eb.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, la.m)() }), x.current.set(e.projectId, t)),
                                (0, lc.s)(e.projectId, l, t.nonce)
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
        className: o()(lm.nd, lm.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: lm.wx,
                children: [
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: lm.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(ti.K, {
                        icon: tT.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": ej.intl.string(eb.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: lh.r,
                children: [
                    0 === c.length
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.TbbzW5),
                          })
                        : (0, i.jsx)(ld.Z, {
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
                    (0, i.jsx)(lf.f, {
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
                className: lm.qr,
                children: (0, i.jsx)("div", {
                    className: lm.zt,
                    children: (0, i.jsx)(f.$, {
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
var lp = n(47167),
    lx = n(734057),
    lv = n(994500),
    lb = n(360047);
function lj(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var ly = n(652215);
function lw(e) {
    return 0 === e.options.length && null == e.input;
}
function lk(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lA(e, t, n) {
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
function lC(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lS(e, t, n, l) {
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
let lI = {
    [ly.rbe.GUILD_TEXT]: "text",
    [ly.rbe.GUILD_VOICE]: "voice",
    [ly.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [ly.rbe.GUILD_STAGE_VOICE]: "stage",
    [ly.rbe.GUILD_FORUM]: "forum",
    [ly.rbe.GUILD_MEDIA]: "media",
};
function lN(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lx.A.getChannel(t)?.type) ? void 0 : lI[n];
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
let lE = { channel: "#", role: "@", user: "@", project: "", server: "" },
    l_ = {
        channel: [eb.default["9+dfPT"], eb.default.pGSJqE],
        role: [eb.default["2VkCoD"], eb.default.c8YlX8],
        user: [eb.default.GZIAxl, eb.default["4bptbQ"]],
        project: [eb.default.twlOb6, eb.default.twlOb6],
        server: [eb.default.ZWXDeI, eb.default.ZWXDeI],
    };
function lM(e, t) {
    return ej.intl.string(l_[e][+!!t]);
}
var lR = n(658675),
    lP = n(22231),
    lT = n(123292),
    lL = n(900797),
    l$ = n(331322),
    lD = n(771871),
    lO = n(700915),
    lq = n(985965),
    lF = n(831819);
function lG(e) {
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
            className: lF.Nz,
            children: (0, i.jsxs)(l$.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(lO.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(lq.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lF.em,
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
                                                (0, i.jsx)(lT.Q, {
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
                              className: lF.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lD.z, {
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
var lU = n(344587),
    lz = n(155078);
function lB(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lK = [];
function lW(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ej.intl.string(eb.default.ZZ641e)
          : ej.intl.string(1 === e.options.length ? eb.default["2g3gk9"] : eb.default.dkzChE);
}
var lH = n(762026);
function lV(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function lX(e, t) {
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
var lY = n(682163),
    lZ = n(300344),
    lJ = n(614733),
    lQ = n(904363),
    l0 = n(950902),
    l1 = n(136722),
    l2 = n(778858),
    l3 = n(808728),
    l4 = n(696451),
    l5 = n(71393),
    l7 = n(488926),
    l6 = n(426035),
    l8 = n(246338);
let l9 = l1.kg(ly.xBc.VIEW_CHANNEL, ly.xBc.SEND_MESSAGES);
var re = n(384017);
function rt(e) {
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
        return lN(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: re.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(ld.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(ld.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function rn(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, lZ.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [tS.Ay],
                    () => {
                        let e = t ? tS.Ay.getProject(l) : null;
                        return null == e ? null : (0, l6.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || l4.Ay.isMember(r, n) || l2.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [l3.A, l4.Ay, l5.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = l5.A.getGuild(r)?.safetyAlertsChannelId,
                            l = l3.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, l8.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && l4.Ay.isMember(r, n))
                            return l7.$3({ permission: l9, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? l1.BY;
                        return l1.X8(s, l9) ? null : a;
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
                            o(((e = []), lN("channel", [d.id], () => (0, lp.m1)(d, y.default, lv.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(rt, { ...r, guildId: n, options: s, placeholder: lM("channel", !0 === r.question.multi_select) });
}
function rl(e) {
    let { guildId: t, ...n } = e,
        l = (0, lQ.A)(t);
    return (0, i.jsx)(rt, { ...n, guildId: t, options: l, placeholder: lM("role", !0 === n.question.multi_select) });
}
function rr(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, lJ.A)(t);
    return (0, i.jsx)(rt, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lM("user", !0 === n.question.multi_select),
    });
}
function ri(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lo(t),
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
    return 0 === s.length ? n : (0, i.jsx)(rt, { ...l, options: s, placeholder: lM("project", !1) });
}
function ra(e) {
    let t = e.target;
    (0, t0.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function rs(e) {
    let { fallback: t, ...n } = e,
        l = (0, lu.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lY.Ay, { guild: e, size: lY.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: ra,
              onMouseUp: ra,
              children: (0, i.jsx)(rt, { ...n, options: r, placeholder: lM("server", !1) }),
          });
}
function ru(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, l0.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(ri, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(rs, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(rn, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(rl, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(rr, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var ro = n(87221),
    rc = n(26430),
    rd = n(750943),
    rf = n(173936),
    rm = n(95477),
    rh = n(256905),
    rg = n(490707),
    rp = n(800284),
    rx = n(907702);
function rv(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rg._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(rx.Gt, rx.b6),
              children: [
                  (0, i.jsx)(ro.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ej.intl.string(eb.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(rx.Gt, { [rx.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: rx.Sl,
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
function rb(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: a,
            selected: s,
            disabled: u,
            reachable: c,
            tabbable: f,
            onPick: m,
            onView: h,
            onArrow: g,
            onMeasured: p,
            onRemove: v,
        } = e,
        b = ej.intl.formatToPlainString(eb.default.JGjZMs, { answer: r.label });
    return (0, i.jsxs)("div", {
        className: o()(rx.Vs, { [rx.Q9]: s, [rx.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(tt.D, {
                className: o()(rx.Up, { [rx.XF]: null != r.image }),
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
                tabIndex: c && f ? 0 : -1,
                children: [
                    (0, i.jsxs)("span", {
                        className: rx.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rv, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, i.jsx)("span", { className: rx.Gt }),
                            (0, i.jsx)("span", {
                                className: rx.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lR.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lD.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: rx.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lz.E)(t) : "")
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
            null != v
                ? (0, i.jsx)("span", {
                      className: rx.B4,
                      children: (0, i.jsx)(d.m, {
                          text: ej.intl.string(eb.default.HQEXJM),
                          children: (0, i.jsx)(ti.K, {
                              icon: na.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: v,
                              disabled: u,
                              "aria-label": ej.intl.string(eb.default.HQEXJM),
                              tabIndex: c ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, i.jsx)("span", {
                        className: rx.B4,
                        children: (0, i.jsx)(d.m, {
                            text: ej.intl.string(eb.default["4/eeDD"]),
                            children: (0, i.jsx)(ti.K, {
                                icon: rc.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => h(r),
                                "aria-label": b,
                                tabIndex: c && f ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function rj(e) {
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
                    Promise.all(n.map((e) => (0, t2.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rh.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rp.B)(t, n[l].image.attachment_id),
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
        className: rx.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(rx.fF, "gallery" === m ? rx.nV : rx.nM, { [rx.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rb,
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
                                    rb,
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
            (0, i.jsx)(ry, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ej.intl.string(/\bicons?\b/i.test(n.question) ? eb.default.qU4WN6 : eb.default.cbMDDB),
            }),
        ],
    });
}
function ry(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: s } = e,
        u = a.useRef(null),
        [o, c] = a.useState(!1),
        [d, m] = a.useState(""),
        h = r ? 0 : -1,
        g = n.busy;
    function p() {
        "" !== d.trim() &&
            null == g &&
            n.onLink(d.trim()).then(
                (e) => {
                    e && (c(!1), m(""));
                },
                () => void 0,
            );
    }
    return (0, i.jsxs)("div", {
        className: rx.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: rx.QJ,
                children: [
                    (0, i.jsx)(f.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rd.ImagePlusIcon,
                        text: s,
                        loading: "upload" === g,
                        disabled: l || "link" === g,
                        onClick: () => u.current?.click(),
                        tabIndex: h,
                        "data-conjure-own-image-upload": !0,
                    }),
                    o
                        ? null
                        : (0, i.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: rf.LinkIcon,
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
                        className: rx.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, ls.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: rx.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: rx.Hs,
                              children: (0, i.jsx)(rm.k, {
                                  label: ej.intl.string(eb.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: ej.intl.string(eb.default.AVhvn8),
                                  value: d,
                                  onChange: (e) => m(e),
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
                              className: rx.gd,
                              children: [
                                  (0, i.jsx)(f.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: ej.intl.string(eb.default.FbRbeM),
                                      loading: "link" === g,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, i.jsx)(lT.Q, {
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
function rw(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(tt.D, {
        className: o()(re.uK, { [re.ue]: l, [re.h4]: !0 === u }),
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
                ? (0, i.jsx)("span", { className: re.dy, children: (0, i.jsx)(lR.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: re.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: re.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: re.l8,
                        children: (0, i.jsx)(x.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: re.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, i.jsx)(x.E, {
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
                ? (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: re.rM,
                      children: ej.intl.string(eb.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rk(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return lB(n)
        ? (0, i.jsx)(rj, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rw,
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
let rA = [],
    rC = [];
function rS(e) {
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
        f = !0 === n.multi_select ? ej.intl.string(eb.default.tE8qbz) : lW(n);
    return (0, i.jsxs)("div", {
        className: o()(re.Ge, re.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: re.aK,
                      children: f,
                  }),
            (0, i.jsx)(rk, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: lX(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && lB(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: re.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: re.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lP.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(re.Pu, re.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: re.$0,
                      children: (0, i.jsx)(lT.Q, {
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
function rI(e) {
    var t;
    let {
            projectId: n,
            clarification: l,
            onSubmit: r,
            onDismiss: s,
            submitText: u,
            onBack: m,
            backText: h,
            hideSubmit: g = !1,
            headingLines: p = 5,
        } = e,
        [v, b] = a.useState({}),
        [j, y] = a.useState({}),
        [w, k] = a.useState({}),
        [A, C] = a.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [S, I] = a.useState({}),
        { builds: N, linkFor: E } = (function (e, t, n) {
            let l = a.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = lj(e, t, n[t.id] ?? []);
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
                                let l = await (0, lb.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [tS.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, tS.Ay.getProject(e)])),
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
                            purpose: (0, lH.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, lH.Bw)(g, p),
                            value: p,
                            aria: (0, lH.sr)(g),
                            onChange: (e) => u((t) => ({ ...t, [a.key]: e })),
                        };
                    },
                    [s, t, n, l, e, d, r],
                ),
            };
        })(n, l, A),
        [_, M] = a.useState(!1),
        [R, P] = a.useState(0),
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
        X = Math.min(R, V - 1),
        Y = l.questions[X],
        [Z, J] = a.useState({ id: Y.id, expanded: !1 }),
        Q = Z.id === Y.id && Z.expanded,
        [ee, et] = a.useState(null),
        en = j[Y.id] ?? "",
        el = !0 === Y.multi_select,
        er = lB(Y),
        ei = el ? ej.intl.string(eb.default.tE8qbz) : lW(Y),
        ea = el
            ? (w[Y.id] ?? rA)
            : ((t = v[Y.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lK),
        es = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = ej.intl.string(eb.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : lV(t[e.id])),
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
                        if (u) return lX(h, f(a));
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
                                    null != l && (0, t2.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, t2.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !lV(e[d])) return e;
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
                                (0, t2.gm)(e, t).then(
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
        })(n, v, b),
        eu = es.imageFor(Y.id),
        eo = es.selectedFor(Y),
        { text: ec, phase: ed } = (0, lU.Q)(Y.question),
        ef = ec === Y.question,
        em = ef && ee?.id === Y.id && ee.truncated;
    a.useLayoutEffect(() => {
        if (null == z || Q || !ef) return;
        function e() {
            if (null == z) return;
            let e = z.scrollHeight > z.clientHeight + 1;
            et((t) => (t?.id === Y.id && t.truncated === e ? t : { id: Y.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(z), () => t.disconnect());
    }, [ef, z, Y.id, Q]);
    let eh = ej.intl.string(Q ? ej.t.iTcuma : ej.t.dcl9MQ),
        eg = a.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = lC(t, n);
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
                                              let r = lj(e, t, [n]);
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
                                              return (0, lb.Ol)(t, n, l);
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
                    P(e));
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
                let t = lA(l, e, X);
                null == t ? eg(e) : ep(t, t < X ? "back" : "forward");
            },
            [l, X, eg, ep],
        ),
        ew = a.useCallback(
            (e) => {
                if (H) return;
                let t = { ...v, [Y.id]: e };
                (b(t), ey(t));
            },
            [ey, v, H, Y.id],
        ),
        ek = a.useCallback(() => {
            H || 0 === X || ep(X - 1, "back");
        }, [H, X, ep]),
        eA = 0 !== X || H ? void 0 : m,
        eC = (X > 0 && !H) || null != eA,
        eS = a.useCallback(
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
        eE = a.useMemo(() => (el ? lS(Y, ea, en, eN(Y)) : null), [en, el, eN, Y, ea]),
        e_ = A[Y.id] ?? rC,
        eM = E(Y.id),
        eR = a.useMemo(() => {
            var e, t;
            let n;
            return null != Y.input
                ? ((e = Y.input),
                  (t = S[Y.id]),
                  (n = en.trim()),
                  {
                      kind: "entities",
                      entities: e_,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...e_.map((t) => (t.name.startsWith(lE[e]) ? t.name : `${lE[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [en, S, e_, Y.id, Y.input]),
        eP = a.useCallback(
            (e, t) => {
                (C((t) => ({ ...t, [Y.id]: e })), I((e) => ({ ...e, [Y.id]: t })));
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
                (e = v[Y.id]),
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
                        ? lS(Y, [t.optionId], en)
                        : lS(Y, [], en, t)
            );
        }, [v, en, Y]),
        eO = a.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eR, eE ?? eD, en),
            [en, eE, eD, eR],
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
        eW = eO ?? (null == eR && null == eE ? (v[Y.id] ?? null) : null),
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
                          return null == lA(e, r, n) && "" === lC(e, r) ? null : r;
                      })(l, v, X)
                    : null,
            [v, l, X, eW],
        ),
        eV = null != eH,
        eX = (null != eW || eV) && !H,
        eY = X === V - 1,
        eZ = a.useCallback(() => {
            H || (null != eW ? ew(eW) : null != eH && (b(eH), ey(eH)));
        }, [ey, H, eW, ew, eH]),
        eJ = a.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, t0.vq)(e.target, HTMLTextAreaElement) ||
                    (0, t0.vq)(e.target, HTMLInputElement) ||
                    ((!(0, t0.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && eC
                            ? (e.preventDefault(), (eA ?? ek)())
                            : "ArrowRight" === e.key && eX && (e.preventDefault(), eZ())));
            },
            [eA, eC, eX, ek, eZ],
        ),
        eQ =
            er && !0 !== Y.upload
                ? null
                : (0, i.jsxs)("div", {
                      className: re.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: re.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lP.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(t4.y, {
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
                              placeholder: ej.intl.string(lw(Y) ? eb.default.yLN1x6 : eb.default["tOC+tn"]),
                              "aria-label": ej.intl.formatToPlainString(eb.default["4JeYPB"], { question: Y.question }),
                              disabled: H,
                              rows: 1,
                              className: re.Pu,
                              "data-conjure-clarification-other": Y.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(re.$O, { [re.fI]: eF && !eU, [re.Oh]: eU }),
        role: "dialog",
        "aria-label": Y.question,
        "data-conjure-clarification": l.id,
        "data-state": H ? "inert" : "open",
        "data-question-expanded": Q ? "true" : void 0,
        "data-picker-open": _ && !F ? "true" : void 0,
        "data-step": X,
        tabIndex: -1,
        onKeyDown: eJ,
        children: [
            (0, i.jsxs)("div", {
                className: re.rf,
                style: null == O ? void 0 : { height: O.heading + O.rows },
                "data-moving": F ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: U,
                        className: re.wx,
                        children: [
                            (0, i.jsx)(x.E, {
                                ref: B,
                                tag: "span",
                                id: `${Y.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: Q ? void 0 : p,
                                className: o()(lm.TK, re.R_, { [re.TB]: "exit" === ed, [re.JU]: "enter" === ed }),
                                children: ec,
                            }),
                            em || Q
                                ? (0, i.jsx)("div", {
                                      className: lm.Q7,
                                      children: (0, i.jsx)(d.m, {
                                          text: eh,
                                          children: (0, i.jsx)(ti.K, {
                                              icon: Q ? lL.ChevronSmallUpIcon : nY.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => J({ id: Y.id, expanded: !Q }),
                                              "aria-label": eh,
                                              "aria-controls": `${Y.id}-label`,
                                              "aria-expanded": Q,
                                          }),
                                      }),
                                  })
                                : null,
                            null == s
                                ? null
                                : (0, i.jsx)(tt.D, {
                                      className: o()(lm.gb, lm.Q7),
                                      onClick: eK,
                                      "aria-label": ej.intl.string(eb.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(tT.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: re.Cg,
                        style: null == O ? void 0 : { insetBlockStart: O.heading },
                        children: (0, i.jsxs)("div", {
                            className: re.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: K,
                                    className: re.Ge,
                                    role: "group",
                                    "aria-labelledby": `${Y.id}-label`,
                                    "data-direction": T?.direction,
                                    "data-parity": null == T ? void 0 : T.moves % 2,
                                    children: [
                                        null == ei
                                            ? null
                                            : (0, i.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: re.aK,
                                                  children: ei,
                                              }),
                                        (0, i.jsx)(rk, {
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
                                                                  ((n = t[Y.id] ?? rA),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  Y.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : eS(e),
                                            own: e$,
                                        }),
                                        null != Y.input
                                            ? (0, i.jsx)(ru, {
                                                  projectId: n,
                                                  question: Y,
                                                  value: e_,
                                                  disabled: H,
                                                  onChange: eP,
                                                  onFocus: eT,
                                                  onBlur: eL,
                                                  fallback: lk(Y) ? null : eQ,
                                              })
                                            : null,
                                        null != eM ? (0, i.jsx)(lG, { link: eM, disabled: H }) : null,
                                        null != Y.note
                                            ? (0, i.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: re.aK,
                                                  children: Y.note,
                                              })
                                            : null,
                                        lk(Y) ? eQ : null,
                                        !0 === Y.upload
                                            ? (0, i.jsx)("div", {
                                                  className: re.$0,
                                                  children: (0, i.jsx)(lT.Q, {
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
                                          rS,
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
            V > 1 || el || er || null != Y.input || null != m || !0 === Y.optional || lw(Y)
                ? (0, i.jsxs)("div", {
                      className: lm.qr,
                      children: [
                          (0, i.jsx)(x.E, {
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
                              className: lm.zt,
                              children: [
                                  eC
                                      ? (0, i.jsx)(lT.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: h ?? ej.intl.string(eb.default.Pk5lfA),
                                            onClick: eA ?? ek,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  g
                                      ? null
                                      : (0, i.jsx)(f.$, {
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
var rN = n(557744),
    rE = n(223347),
    r_ = n(890698),
    rM = n(27232),
    rR = n(505930);
let rP = [1, 2, 3, 4, 5];
n(786986);
var rT = n(693654);
function rL(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rT.zm,
        children: [
            (0, i.jsx)(x.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, r_.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rT.uf,
                children: rP.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rM.StarIcon : rR.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rT.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rT.hF,
                                    "aria-label": (0, r_.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rT.d4, { [rT.cO]: a }),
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
function r$(e) {
    let { pending: t } = e,
        n = (0, r_.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rT.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rT.X8,
                children: (0, i.jsx)(d.m, {
                    text: ej.intl.string(ej.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(ti.K, {
                        "aria-label": ej.intl.string(ej.t.WAI6xu),
                        icon: tT.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(l$.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(l$.B, {
                        gap: 4,
                        className: rT.wx,
                        children: [
                            (0, i.jsx)(p.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: ej.intl.string(eb.default.GVLtfq),
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: ej.intl.string(eb.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(l$.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rL,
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
                                children: ej.intl.string(eb.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, i.jsx)(lf.f, {
                        label: ej.intl.string(eb.default.d28g0o),
                        placeholder: ej.intl.string(eb.default.EBB7lL),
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
                    (0, i.jsx)(l$.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, i.jsx)(f.$, {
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
var rD = n(894443),
    rO = n(525530),
    rq = n(564963),
    rF = n(442331),
    rG = n(513425);
function rU(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ej.intl.string(eb.default.F2yVHg) };
}
var rz = n(512976),
    rB = n(661095);
let rK = new Set(),
    rW = new Set();
function rH(e) {
    return (
        rW.add(e),
        () => {
            rW.delete(e);
        }
    );
}
function rV(e) {
    if (!rK.has(e)) for (let t of ((rK = new Set([...rK, e])), rW)) t();
}
function rX() {
    return a.useSyncExternalStore(rH, () => rK);
}
function rY(e) {
    if ("assistant" !== e.role) return null;
    let t = rU(e.projectEvent);
    return null != t ? t : (0, nz.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function rZ(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? rY(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function rJ(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ej.intl.string(eb.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != rY(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let rQ = [];
function r0(e, t, n) {
    let l = rX(),
        r = (0, c.bG)([rG.A], () => null != n && rJ(n, rG.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([rG.A], () => null != n && rZ(rG.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [rF.A, lx.A],
            () => {
                var n;
                let l = rF.A.getSettings(e);
                return null == t || null == l
                    ? rQ
                    : ((n = (e) => lx.A.getChannel(e)?.name ?? null),
                      (0, rz.f8)(t, l).flatMap((e) => {
                          let t = (0, rz.Fk)(e, l);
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
                                                      })(t.def, (0, rB.De)(l, t.def), n),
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
function r1(e, t) {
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
            let l = (0, rz.f8)(e, t);
            return l.length > 0 && 0 === (0, rz.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, rz.xn)(n, t),
        needed: (0, rz.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let r2 = new Set();
function r3(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, eP.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tW.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => rV(a) : void 0,
    });
}
var r4 = n(694264);
function r5(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => r3(t, n.form), [n, t]),
        s = ej.intl.string(eb.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: r4.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: r4.P,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: s }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: ej.intl.formatToPlainString(eb.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, i.jsx)(f.$, { variant: "primary", size: "sm", text: ej.intl.string(eb.default.OCzOAI), onClick: r }),
            (0, i.jsx)(d.m, {
                text: ej.intl.string(eb.default["920tul"]),
                asContainer: !0,
                children: (0, i.jsx)(ti.K, {
                    "aria-label": ej.intl.string(eb.default["920tul"]),
                    icon: tT.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var r7 = n(975571),
    r6 = n(427123);
let r8 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var r9 = n(874421),
    ie = n(932111),
    it = n(940874),
    il = n(404373),
    ir = n(89222);
function ii(e) {
    return "" !== ir.A.getDraft(e).trim();
}
var ia = n(29080);
function is(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nU.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nU.Lf)(r) }),
    };
}
var iu = n(62617),
    io = n(182368);
let ic = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    id = {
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
    im = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, iu.Z)(),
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
                        () => (0, iu.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, iu.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: io.u, tint: "var(--illo-purple-40)" },
    };
function ih(e) {
    return { ...im[e], name: ej.intl.string(id[e]()) };
}
function ig(e) {
    return ic.includes(e) ? ih(e) : void 0;
}
function ip(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % ic.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, ic[(t + n) % ic.length]);
            }),
            l
        );
    })(e))
        t.set(n, ih(l));
    return t;
}
var ix = n(615839);
function iv(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ej.intl.string(eb.default.KcFvbo);
}
var ib = n(60160),
    ij = n(101147);
function iy(e) {
    let t = (0, nU.SY)(e.steps);
    return null != t ? (0, nU.WQ)(t) : iv(e.task);
}
function iw(e) {
    let t = ip(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? ig(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: iv(e.task),
                      todoId: e.task.todoId,
                      line: iy(e),
                  },
              ];
    });
}
function ik(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nU.SY)(n.steps),
        d = o
            ? iy(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(iv(e));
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
                                  duration: (0, ix.MB)(e.durationMs),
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
                                    className: le.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(
                                            ij.A,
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
                                      className: le.iq,
                                      children: (0, i.jsx)(ib.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nH.A, {
        glyph: (0, i.jsx)(nV.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: iv(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: le.nC,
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
var iA = n(998445),
    iC = n(643210),
    iS = n(648127),
    iI = n(372795),
    iN = n(163897);
let iE = "conjure-browser-viewer";
function i_(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [iC.A],
            () =>
                n.flatMap((e) => {
                    let n = iC.A.getTab(t, e);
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
        className: iN.kR,
        "aria-label": ej.intl.string(eb.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(iM, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function iM(e) {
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
        c = (0, eP.Ry)(iE),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iS.i)(l.session);
    return (0, i.jsxs)(tt.D, {
        innerRef: s,
        className: o()(iN.Nr, h && iN.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, eP.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iE },
                )
            );
        },
        "aria-label": ej.intl.formatToPlainString(eb.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: iN.Gt,
                children: [
                    (0, i.jsx)(iI.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: iN.Ji,
                        "aria-label": ej.intl.formatToPlainString(eb.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: iN.qf,
                              children: (0, i.jsx)(iA.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: iN.HS,
                              children: (0, i.jsx)(x.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: ej.intl.string(eb.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("span", {
                className: iN.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(iN.W9, h && iN.oM) }),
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
var iR = n(268409);
let iP = new WeakMap(),
    iT = new WeakMap();
function iL(e) {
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
            [rG.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iP.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iT.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iT.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iP.set(e, n), n);
                })(rG.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iR.h, children: (0, i.jsx)(i_, { projectId: t, sessionIds: u }) });
}
var i$ = n(469393);
function iD(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eT.lG)(t.authored_at);
    return (0, i.jsx)(nQ, {
        title: ej.intl.string(eb.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: i$.r,
            children: [
                (0, i.jsxs)("div", {
                    className: i$.z,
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
                    ? (0, i.jsx)(f.$, {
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
var iO = n(288610),
    iq = n(493490),
    iF = n(17742);
let iG = [];
function iU(e) {
    let t = (0, c.bG)([iq.A], () => (null != e ? iq.A.getCaptures(e) : iG)),
        n = (0, c.bG)([iq.A], () => (null != e ? iq.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iF._F)(e, n);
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
var iz = n(714917),
    iB = n(463660),
    iK = n(970211);
function iW(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([iz.A], () => (null != e ? iz.A.getBackground(e) : null)),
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
                                r = await (0, iB.Mg)(e, l);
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
        u = iU(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: iK.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(iK.LO, { [iK.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
var iH = n(155718);
function iV(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let iX = ["command", "user_command", "message_command", "message"],
    iY = new Set([iH.kc.CHAT, iH.kc.USER, iH.kc.MESSAGE]);
function iZ(e) {
    return e.type ?? iH.kc.CHAT;
}
function iJ(e) {
    return iY.has(iZ(e));
}
function iQ(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function i0(e, t) {
    let n = iX.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !iQ(e)), ...n.filter(iQ)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || iQ(r) || l.push(r);
    }
    return iX.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function i1(e, t, n) {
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
    let s = e.commands.filter(iJ).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (iZ(e)) {
                    case iH.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iH.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(iQ),
        o = i.length > 0 ? i0([...i, ...u], !0) : i0("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var i2 = n(377941),
    i3 = n.n(i2);
n(205816);
var i4 = n(886094);
function i5(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let i7 = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function i6(e) {
    return e.type === iH.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iH.kc.USER || e.type === iH.kc.MESSAGE
          ? ""
          : "/";
}
let i8 = {
        [ez.q7.APP_CHANNEL]: eb.default["3/aHX6"],
        [ez.q7.VOICE_CHANNEL]: eb.default["3/aHX6"],
        [ez.q7.ACTIVITY]: eb.default["3/aHX6"],
        [ez.q7.OVERLAY]: eb.default["rPpf5/"],
        [ez.q7.PROFILE_WIDGET]: null,
        [ez.q7.AUTOMOD]: null,
        [ez.q7.BOT]: null,
        [ez.q7.APPLICATION_COMMANDS]: null,
    },
    i9 = [ez.q7.ACTIVITY, ez.q7.APP_CHANNEL, ez.q7.VOICE_CHANNEL, ez.q7.OVERLAY];
function ae(e) {
    return i9.find((t) => iV(e, t)) ?? null;
}
let at = 1920 / 1018;
function an(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let al = an(24, 1018),
    ar = an(24, 1920);
function ai(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var aa = n(90947),
    as = (((l = {}).IMAGE = "image"), l),
    au = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    ao = n(773669);
let ac = [],
    ad = {},
    af = {};
function am(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function ah(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: as.IMAGE,
        visibility: au.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var ag = n(127258),
    ap = n(803306),
    ax = n(587895),
    av = n(432005),
    ab = n(963852),
    aj = n(95701),
    ay = n(619019),
    aw = n(427262);
let ak = new aj.nA({ id: "1337", guild_id: "1337", type: ly.rbe.GUILD_TEXT, name: "preview" });
function aA(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([y.default], () => y.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, ap.nj)(new ay.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let aC = /^@\S+/;
var aS = n(775602);
let aI = [eb.default["3eTjcV"], eb.default.l3j5nS];
var aN = n(97808),
    aE = n(778712),
    a_ = n(486020),
    aM = n(46054),
    aR = n(200700);
let aP = {
        alert: { label: () => ej.intl.string(eb.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ej.intl.string(eb.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ej.intl.string(eb.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ej.intl.string(eb.default.RGzFNK), blockedStyle: !1 },
    },
    aT = {
        blocked: { label: () => ej.intl.string(eb.default.YdnZ8q), tone: "red" },
        alert: { label: () => ej.intl.string(eb.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ej.intl.string(eb.default.RGzFNK), tone: "green" },
    },
    aL = ["blocked", "alert", "allowed"],
    a$ = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aD(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ej.intl.formatToPlainString(ej.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aR.getFriendlyDurationString)(n))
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
var aO = n(984097),
    aq = n(13673);
let aF = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aG(e) {
    let { example: t } = e,
        n = aD(t);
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
let aU = ["glazedgamer", "sprinkles", "donutking"];
function az(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = aP[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(aO.nM, { [o()(aO.HV, aq.DX)]: s }),
        children: [
            (0, i.jsx)(nX.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: aO.my,
                children: (0, i.jsx)(aN.eu, {
                    src: (0, a_.AE)(void 0, void 0),
                    size: aE._3.SIZE_24,
                    "aria-label": ej.intl.string(eb.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: aO.fw,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), aM.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(aG, { example: n }) : null,
                ],
            }),
        ],
    });
}
function aB(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = aT[t.section],
        s = new Set(t.examples.map(aD)),
        u = 1 === s.size ? t.examples.map(aD)[0] : null;
    return (0, i.jsxs)("div", {
        className: aO.UO,
        children: [
            (0, i.jsxs)("div", {
                className: aO.RZ,
                children: [
                    (0, i.jsx)(x.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aF[r.tone],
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
                                      className: aO.IQ,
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
                className: aO.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(az, { example: e, username: aU[(n + t) % aU.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aK(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aL
                .map((e) => ({ section: e, examples: t.filter((t) => a$[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: aO.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: aO.hk,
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
                    aB,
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
var aW = n(276293),
    aH = n(460905),
    aV = n(110384),
    aX = n(365199),
    aY = n(633018),
    aZ = n(763754),
    aJ = n(267508),
    aQ = n(194085),
    a0 = n(20851),
    a1 = n(692508),
    a2 = n(798819);
function a3(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(a2.item, a2.labelContainer, a2.colorDefault, {
            [a2.focused]: !0 === t.highlighted,
            [a2.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: a2.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: a2.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(a2.label, a1.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: a2.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: a2.icon }),
                  })
                : null,
        ],
    });
}
function a4(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, a1.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ej.intl.string(ej.t["5IEsGx"]), icon: aV.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ej.intl.string(ej.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(a2.menu, a1.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: a2.scroller,
            children: [
                (0, i.jsx)(a3, { item: s }),
                (0, i.jsx)("div", { className: a2.separator }),
                (0, i.jsx)(a3, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function a5() {}
function a7(e) {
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
        { projectId: p, exchanges: v } = e,
        {
            items: b,
            botIcon: j,
            appIconSrc: w,
        } = ((t = (0, c.bG)([y.default], () => y.default.getCurrentUser())),
        (n = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([ax.A], () => ax.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ej.intl.string(eb.default.JEYq8M)),
        (u = (0, c.bG)([y.default], () => (null != l ? y.default.getUser(l) : void 0), [l])),
        (f = aA("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = aA("31338", ej.intl.string(eb.default["9iAOsw"]), { discriminator: "0003" })),
        (g = aA("31339", (0, aw.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, av.rh)({
                                          ...(0, ab.Ay)({
                                              channelId: ak.id,
                                              content: e,
                                              author: t,
                                              type: l ?? ly.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: ly.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: ag.G.APPLICATION_COMMAND,
                                                        user: (0, ab.Vi)(s),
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
                                              messageType: ly.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: ly.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(aC, `<@${a.id}>`)), s),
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
                                  targetMessage: ej.intl.string(eb.default["y+QYes"]),
                                  memberMessage: ej.intl.string(eb.default.BUTRDc),
                              },
                          ),
                [v, m, t, g, h],
            ),
            botIcon: r,
            appIconSrc: r ?? m?.getAvatarURL(void 0, 80),
        });
    if (0 === b.length) return null;
    let k = ak.name;
    return (0, i.jsxs)("div", {
        className: a1.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: a1.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aW.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(a1.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? a1.Rz : void 0,
                            children: [
                                (0, i.jsx)(a0.A, {
                                    message: n,
                                    channel: ak,
                                    author: (0, aZ.FT)(n.author, ak),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(aJ.A, { message: n, channel: ak }) : void 0,
                                    usernameClassName: r?.target === "user" ? a1.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: a1.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(aQ.Ay, {
                                              children: [
                                                  (0, i.jsx)(aQ.qv, {
                                                      label: ej.intl.string(ej.t.lfIHs4),
                                                      icon: aH.ReactionIcon,
                                                      onClick: a5,
                                                  }),
                                                  (0, i.jsx)(aQ.qv, {
                                                      label: ej.intl.string(ej.t["5IEsGx"]),
                                                      icon: aV.ArrowAngleLeftUpIcon,
                                                      onClick: a5,
                                                  }),
                                                  (0, i.jsx)(aQ.qv, {
                                                      label: ej.intl.string(ej.t["UKOtz+"]),
                                                      icon: aX.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: a5,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? a1.ET : a1.je,
                                          inert: !0,
                                          children: (0, i.jsx)(a4, {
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
                className: a1.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aY.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(x.E, {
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
var a6 = n(332173);
function a8(e) {
    let { name: t } = e;
    return (0, i.jsxs)(a6.A, { children: ["/", t] });
}
function a9(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(i3());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(a8, { name: e.name }, e.start) : e.text));
}
n(827669);
var se = n(757789),
    st = n(26137),
    sn = n(231483),
    sl = n(558393);
let sr = { frame: eb.default.Z2bt4u, bot: eb.default.EbvC13, commands: eb.default.EbvC13, automod: eb.default.tiMvei },
    si = {
        user_widget: { server: eb.default.VlI3et, personal: eb.default.njJ4YL },
        overlay_widget: { server: eb.default.nUcjJ1, personal: eb.default.RDpKqP },
    };
function sa(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var ss = n(573634);
let su = {
    frame: td.GameControllerIcon,
    overlay_widget: se.WindowTopIcon,
    user_widget: st.UserCircleIcon,
    bot: tf.RobotIcon,
    commands: tf.RobotIcon,
    automod: sn.ShieldIcon,
};
function so(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(ss.e7, l),
        children: [(0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sc(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: ss.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: ss.jw,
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
function sd(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: ss.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(ss.Vo, ss.G),
                children: (0, i.jsx)(ts.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: ss.aV,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sf(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: ss.wZ,
        children: t.map((e, t) => {
            let n = i6(e),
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
                                ? (0, i.jsx)(a8, { name: e.name })
                                : (0, i.jsx)(a6.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function sm(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: ss.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: ss.Aw,
                    children: (0, i.jsx)(x.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(a9, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sh(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = sa(t) ? ts.AppsIcon : su[t.kind],
        o = (function (e, t) {
            if (sa(e)) return ej.intl.string(eb.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = si[e.kind];
                return ej.intl.string(t ? n.server : n.personal);
            }
            return ej.intl.string(sr[e.kind]);
        })(t, n),
        c = n && t.kind in si ? ej.intl.string(eb.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: ss.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: ss.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: ss.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(x.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: ss.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(x.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(a9, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(sm, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: ss.PG, children: a }) : null,
        ],
    });
}
function sg(e) {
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
                                let n = t.map(i3()).join("|");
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
        className: ss.aN,
        children: [
            (0, i.jsxs)("div", {
                className: ss.Lv,
                children: [(0, i.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: ss.yF, role: "separator" }),
                            (0, i.jsx)(sh, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? sl.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eb.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t, n;
                                                          return (
                                                              (t = Object.hasOwn(i7, e) ? i7[e] : e),
                                                              null != (n = Object.hasOwn(ly.xBc, t) ? ly.xBc[t] : null)
                                                                  ? (0, i4.A)(n, r)
                                                                  : i5(e)
                                                          );
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eb.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: i5,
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
                                                      so,
                                                      { caption: n, children: (0, i.jsx)(sc, { labels: l }) },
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
                                                                so,
                                                                {
                                                                    className: ss.Iw,
                                                                    caption: ej.intl.formatToPlainString(
                                                                        eb.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: ss.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sd,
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
                                                                    so,
                                                                    {
                                                                        caption: ej.intl.string(eb.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sc, { labels: r }),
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
                                                              so,
                                                              {
                                                                  caption: ej.intl.string(ej.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sf, { commands: e.commands }),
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
var sp = n(633075),
    sx = n(591410),
    sv = n(27399);
function sb(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        r = a.useMemo(() => new sp.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sv.H,
              children: (0, i.jsx)(sx.A, {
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
var sj = n(443863);
function sy(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: an(a.width * t, 1920), height: an(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(iW, { projectId: n }),
            (0, i.jsx)("div", {
                className: sj.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": al,
                    "--custom-conjure-plan-overlay-widget-end": ar,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sj.M7, onError: s }),
            }),
        ],
    });
}
function sw(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, t2.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rh.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rp.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sk(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sA(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sk(50);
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
            className: o()(sj.nj, sj.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(at) },
            children: (0, i.jsx)(sy, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sC(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rg._)(t, r);
    return s
        ? null
        : (0, i.jsx)(tt.D, {
              className: sj.xX,
              onClick: () => sw(t, [{ id: r, alt: l }], 0),
              "aria-label": ej.intl.string(eb.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sj.sN, onError: u }),
          });
}
function sS(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rg._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: p,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([aS.Ay], () => aS.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % aI.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: aI.map((e) => ej.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ej.intl.string(eb.default.mjryK4),
        y = ej.intl.string(eb.default["rPpf5/"]),
        { generateImage: w } = (0, iO.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sA, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sj.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(tt.D, {
                      className: o()(sj.xX, sj.nj, { [sj.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(at) },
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
                                  t = await (0, t2.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sk(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, rh.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rp.B)(n, l) },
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
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sj.Ac, onError: d })
                                : (0, i.jsx)(sy, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sj._4,
                      role: "group",
                      "aria-label": ej.intl.string(eb.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              tt.D,
                              {
                                  className: o()(sj.c, { [sj.Cw]: p === t }),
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
function sI(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rg._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(tt.D, {
                  className: sj.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sj.rA, onError: u }),
              }),
          });
}
function sN(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ej.intl.formatToPlainString(eb.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sj.Op,
              children: (0, i.jsxs)("div", {
                  className: sj.uW,
                  children: [
                      (0, i.jsx)(x.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ej.intl.string(eb.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sj.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(sI, { projectId: t, id: r, alt: a, onOpen: () => sw(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sE(e) {
    var t;
    let n,
        l,
        r,
        s,
        u,
        o,
        d,
        m,
        h,
        g,
        { projectId: p, proposal: v, version: b, onApprove: j } = e,
        { botExchanges: y } =
            ((n = iV(v, ez.q7.APPLICATION_COMMANDS)),
            (l =
                iV(v, ez.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(iJ)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : i1(v, l, {
                              message: ej.intl.string(eb.default.J7qggf),
                              reply: ej.intl.string(eb.default.nqYtiy),
                              event: ej.intl.string(eb.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        w = (function (e, t) {
            let { widget_config: n, widget_preview: l = af } = t,
                r = (0, c.bG)([ao.default], () => ao.default.locale),
                i = (0, c.bG)([tS.Ay], () => {
                    let t = tS.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(ad);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, t2.PK)(e, l.id).then(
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
                                                          ...am(n),
                                                          ...(null != n.fallback ? { fallback: am(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = aa.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[e0.m.WIDGET_TOP] || null == a[e0.m.WIDGET_BOTTOM]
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
                                                                    type: aa.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: aa.oG.NUMBER, value: i })
                                                                : (r[e] = { type: aa.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(ah),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: ac,
                                            },
                                        };
                              })(n, l, s, r),
                    [n, l, s, r],
                );
            return a.useMemo(() => (null == i || null == u ? null : { applicationId: i, rendererProps: u }), [i, u]);
        })(p, v),
        k = b?.superseded === !0,
        A = v.what_changed?.trim() ?? "",
        C =
            ((t = v.commands),
            a.useMemo(
                () =>
                    t
                        .filter((e) => "/" === i6(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        S =
            ((u =
                null == (s = ae(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = v.design_image) && o.id !== ai(v)?.id ? o : null),
            (m = ai(v)),
            (h =
                v.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? u),
            (g =
                v.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? u),
            {
                ui: null != d && null != h ? { experienceId: h, design: d } : null,
                overlay:
                    null != m && null != g ? { experienceId: g, design: m, size: eK(v.overlay_widget ?? null) } : null,
            }),
        I = a.useMemo(
            () =>
                v.commands.some(iJ)
                    ? i1({ ...v, bot: void 0 }, "commands", {
                          message: ej.intl.string(eb.default.J7qggf),
                          reply: ej.intl.string(eb.default.nqYtiy),
                          event: ej.intl.string(eb.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        N = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(p)?.name, [p]),
        E = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(p)?.install_scope === "guild", [p]),
        _ = (0, c.bG)(
            [tS.Ay, l5.A],
            () => {
                let e = tS.Ay.getProject(p)?.guild_id;
                return null != e ? (l5.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        M =
            k && null != b
                ? ej.intl.formatToPlainString(eb.default.YZ3qJs, { version: b.version })
                : ej.intl.string(eb.default["3b6e7o"]),
        R = k ? (0, i.jsx)(n1, { children: ej.intl.string(eb.default.hF2c41) }) : null;
    return (0, i.jsxs)(n2, {
        title: M,
        meta: R,
        superseded: k,
        showLabel: ej.intl.string(eb.default.yD8EJS),
        hideLabel: ej.intl.string(eb.default.nSPGNb),
        bodyClassName: sj.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sj.Qs,
                children: (0, i.jsx)(sg, {
                    appName: N ?? v.experiences?.[0]?.name ?? "",
                    inServer: E,
                    guild: _,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(x.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(a9, { text: v.summary, commandNames: C }),
                            }),
                            (0, i.jsx)(sN, { projectId: p, proposal: v }),
                            "" !== A
                                ? (0, i.jsxs)("section", {
                                      className: sj.uW,
                                      children: [
                                          (0, i.jsx)(x.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: ej.intl.string(eb.default.iNS4dl),
                                          }),
                                          (0, i.jsx)(x.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, i.jsx)(a9, { text: A, commandNames: C }),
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
                                            ? (0, i.jsx)(sC, {
                                                  projectId: p,
                                                  design: S.ui.design,
                                                  alt: ej.intl.string(
                                                      null == (t = ae(v)) ? eb.default["3/aHX6"] : i8[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === S.overlay?.experienceId
                                            ? (0, i.jsx)(sS, {
                                                  projectId: p,
                                                  design: S.overlay.design,
                                                  size: S.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != w ? (0, i.jsx)(sb, { ...w }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, i.jsx)(aK, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || iQ(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, y, I);
                                return t.length > 0 ? (0, i.jsx)(a7, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: C,
                }),
            }),
            null == j || k
                ? null
                : (0, i.jsxs)("div", {
                      className: sj.qr,
                      children: [
                          (0, i.jsx)(f.$, {
                              variant: "primary",
                              size: "sm",
                              text: ej.intl.string(eb.default["6S+wRM"]),
                              onClick: j,
                          }),
                          (0, i.jsx)(x.E, {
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
var s_ = n(289565);
function sM(e) {
    let { onDismiss: t, children: n } = e;
    return null == t
        ? (0, i.jsx)("div", { className: s_.m, children: n })
        : (0, i.jsxs)("div", {
              className: s_.Z,
              children: [
                  n,
                  (0, i.jsx)(d.m, {
                      text: ej.intl.string(ej.t.WAI6xu),
                      asContainer: !0,
                      children: (0, i.jsx)(ti.K, {
                          "aria-label": ej.intl.string(ej.t.WAI6xu),
                          icon: tT.XSmallIcon,
                          variant: "icon-only",
                          size: "sm",
                          onClick: t,
                      }),
                  }),
              ],
          });
}
function sR(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sP(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sR(t, e.status);
}
let sT = new WeakMap();
function sL(e) {
    let { projectId: t, publish: n } = e,
        l = (0, tF.A)(t, n);
    return (0, i.jsx)(f.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function s$(e) {
    let { projectId: t, cta: n } = e,
        l = (0, tM.Ay)(t);
    return null != l && sP(l, n)
        ? (0, i.jsx)(sM, {
              children: (0, i.jsxs)(l$.B, {
                  gap: 12,
                  align: "start",
                  children: [
                      (0, i.jsx)(sL, { projectId: t, publish: l }),
                      null != l.failure
                          ? (0, i.jsx)(x.E, {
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
var sD = n(303345),
    sO = n(44255),
    sq = n(416473),
    sF = n(289830);
function sG(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [tS.Ay],
                    () => {
                        let t = tS.Ay.getProject(e);
                        return null != t && (0, tS.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sq.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sD.A ? e.message : ej.intl.string(eb.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ej.intl.formatToPlainString(eb.default.orZDqY, { time: (0, sO.TP)(t.next_run_at) })
                        : null;
            return {
                summary: (0, sO.lD)(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(nQ, {
        title: ej.intl.string(eb.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sF.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sF.z,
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
                            children: ej.intl.string(eb.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: ej.intl.string(eb.default.k4IRsm),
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
                    ? (0, i.jsx)(f.$, {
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
var sU = n(478016),
    sz = n(989271);
function sB(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(tt.D, {
        className: o()(sz.nM, { [sz.f1]: s, [sz.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ej.intl.formatToPlainString(eb.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sz.jo,
                children: [
                    n
                        ? (0, i.jsx)(sU.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sz.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(x.E, {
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
function sK(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(nQ, {
        title: ej.intl.string(eb.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                sB,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var sW = n(313537),
    sH = n(125372);
let sV = {
        add_to_server: eb.default["7SD3ul"],
        remove_from_server: eb.default.ErhKil,
        change_server: eb.default["1E5/ay"],
    },
    sX = {
        add_to_server: eb.default["Wy+mGW"],
        remove_from_server: eb.default.vUWHZe,
        change_server: eb.default.MfnSEe,
    };
var sY = n(189213),
    sZ = n(733791),
    sJ = n(680032),
    sQ = n(624048),
    s0 = n(947275),
    s1 = n(127062),
    s2 = n(280645),
    s3 = n(177953),
    s4 = n(950305),
    s5 = n(152367),
    s7 = n(664121),
    s6 = n(32924);
let s8 = {
    bots: tf.RobotIcon,
    channels: ts.AppsIcon,
    test_app: s1.BeakerIcon,
    profile_widget: s2.IdCardIcon,
    overlay: td.GameControllerIcon,
    automod: sn.ShieldIcon,
    collaboration: s3.GroupIcon,
    only_you: s4.UserIcon,
    location: s5.MagicWandIcon,
    server: s7.ServerIcon,
    settings: m.SettingsIcon,
};
function s9(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(l$.B, {
        gap: 8,
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ej.intl.string(eb.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: s6.aP,
                children: t.map((e) => {
                    let t = s8[e.key];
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
function ue(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tA.GO)(e.id), [e.id]);
            let i = (0, sZ.Bs)(e.id),
                [s, u] = a.useState(null),
                o = null == s ? i : s.target,
                c = o?.appName ?? e.name,
                d = a.useMemo(() => (0, sJ.wJ)(e, o), [e, o]),
                f = a.useCallback(async () => {
                    (n(!0), r(null), u({ target: i }), (0, sQ.u6)(e.id));
                    try {
                        await (0, tA.kY)(e.id);
                    } catch {
                        return ((0, sQ.MX)(e.id), r(ej.intl.string(eb.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, s0.Ay)(e, "removed"));
                    let t = tS.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ej.intl.formatToPlainString(t ? eb.default.tOu7uv : eb.default.TWYUzf, { app: c });
                }, [c, i, e]);
            return {
                appName: c,
                rows: d,
                keptChannels: null == o ? null : (0, sZ.Mi)(o),
                pending: t,
                error: l,
                submit: f,
            };
        })(t),
        { appName: s, rows: u, keptChannels: o, pending: c, error: d } = r;
    return (0, i.jsx)(sY.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: ej.intl.formatToPlainString(eb.default.cAxBIL, { app: s }),
        notice: null == d ? void 0 : { type: "critical", message: d, role: "alert" },
        actions: [
            { text: ej.intl.string(ej.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: c },
            {
                text: ej.intl.string(eb.default.ErhKil),
                variant: "critical-primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        ((0, ep.P0)({ text: e, variant: "success" }),
                        (0, eP.s7)(),
                        (0, eD.n0)(t.id, s, { kind: "wand" }));
                },
                loading: c,
                disabled: c,
            },
        ],
        children: (0, i.jsxs)(l$.B, {
            gap: 12,
            children: [
                (0, i.jsx)(s9, { rows: u }),
                null != o ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: o }) : null,
            ],
        }),
    });
}
var ut = n(691885);
function un(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, sH.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: d, pending: f, error: m } = r,
        h = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lY.Ay, { guild: e, size: lY.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(sY.a, {
        transitionState: n,
        onClose: l,
        title: ej.intl.formatToPlainString(u ? eb.default.M4jq44 : eb.default.PE4egI, { app: s }),
        notice: null != m ? { type: "critical", message: m, role: "alert" } : void 0,
        actions: [
            { text: ej.intl.string(ej.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: f },
            {
                text: ej.intl.string(u ? eb.default.MHSKBb : eb.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e &&
                        null != c &&
                        ((0, ep.P0)({ text: e, variant: "success" }),
                        (0, eP.s7)(),
                        (0, eD.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, i.jsxs)(l$.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(ut.l, {
                          label: ej.intl.string(eb.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, i.jsx)(s9, { rows: d }) : null,
            ],
        }),
    });
}
function ul(e) {
    var t;
    let n,
        l,
        r,
        a,
        s,
        u,
        o,
        d,
        m,
        h,
        g,
        p,
        { projectId: v, change: b, current: j, onReply: y } = e,
        {
            project: w,
            action: k,
            done: A,
            note: C,
        } = ((n = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(v), [v])),
        (l = (0, sW.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === b.action ? b.guild_id : l),
        (a = (0, c.bG)([l5.A], () => l5.A.getGuild(t)?.name, [t]) ?? ej.intl.string(eb.default["6bhivN"])),
        (s = (0, sH.Y3)(v).length > 0),
        (u =
            (0, c.bG)(
                [rG.A],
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
                    })(rG.A.getMessages(v), b, l),
                [v, b, l],
            ) &&
            null != n &&
            ("remove_from_server" === b.action ? !r : r)),
        (o = "change_server" !== b.action || null == b.guild_id || l === b.guild_id),
        (d = null != n && ("add_to_server" === b.action ? !r : r) && o && !u),
        (m = null != n && (0, tS.PV)(n)),
        (h = "remove_from_server" !== b.action),
        (g = d && m ? { kind: b.action, label: ej.intl.string(sV[b.action]), disabled: h && !s } : null),
        (p = null),
        d && !m
            ? (p = ej.intl.string(eb.default.Kt9exT))
            : g?.disabled === !0 && (p = ej.intl.string(eb.default.NXvmoQ)),
        { project: n, action: g, done: u ? ej.intl.formatToPlainString(sX[b.action], { server: a }) : null, note: p }),
        S = b.keep_label,
        I = j && null != k,
        N = I && null != S && null != y,
        E = A ?? (j ? C : null);
    return null != E || I
        ? (0, i.jsxs)(l$.B, {
              gap: 8,
              children: [
                  I
                      ? (0, i.jsxs)(l$.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, i.jsx)(f.$, {
                                    variant: "remove_from_server" === k.kind ? "critical-secondary" : "primary",
                                    size: "sm",
                                    text: k.label,
                                    disabled: k.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != w &&
                                            (k?.kind === "remove_from_server"
                                                ? ((e = { project: w }),
                                                  (0, eP.qf)((t) => (0, i.jsx)(ue, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, eP.qf)((e) => (0, i.jsx)(un, { ...e, ...t }))));
                                    },
                                }),
                                N
                                    ? (0, i.jsx)(f.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: S,
                                          onClick: () => y(S),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != E ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: E }) : null,
              ],
          })
        : null;
}
var ur = n(431527),
    ui = n(530557),
    ua = n(628284),
    us = n(290713),
    uu = n(383668),
    uo = n(782973),
    uc = n(971824),
    ud = n(162052),
    uf = n(114339);
function um(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([rF.A], () => rF.A.getSettings(e), [e]),
                i = r0(e, l?.request ?? null, l?.askId),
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
                u = r1(s.ask, r),
                o = (0, rq.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && rV(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === uo.B;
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
        m = o()(uf.Nr, ud.XR, { [uc.O]: l.awaiting }),
        h = o()(m, { [uf.rO]: l.entering }),
        g =
            l.tags.length > 0
                ? (0, i.jsx)(ur.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: ui.KeyIcon })),
                  })
                : null;
    if ("superseded" === r)
        return (0, i.jsx)(
            "article",
            {
                className: h,
                children: (0, i.jsx)(x.E, {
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
                    (0, i.jsx)(x.E, {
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
    if ("pending" === r) return (0, i.jsx)("article", { className: m, children: g }, r);
    if ("saved" === r)
        return (0, i.jsxs)(
            "article",
            {
                className: h,
                children: [
                    (0, i.jsxs)("div", {
                        className: uf.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: uf.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(ua.CircleCheckIcon, {
                                    size: "xs",
                                    color: nu.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: d.saved,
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
                        className: uf.o1,
                        children: (0, i.jsx)(f.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ej.intl.string(ej.t.bt75uw),
                            onClick: () => r3(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let p = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: d.title,
            }),
            null != l.note
                ? (0, i.jsx)(uu.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            g,
        ],
    });
    return "button" === s
        ? (0, i.jsxs)("article", {
              className: m,
              children: [
                  p,
                  (0, i.jsx)("div", {
                      className: uf.o1,
                      children: (0, i.jsx)(f.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => r3(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(us.A, {
              projectId: t,
              scopeKeys: u.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, submit: r } = e;
                  return (0, i.jsxs)("form", {
                      className: m,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await r());
                      },
                      children: [
                          p,
                          t,
                          (0, i.jsx)("div", {
                              className: uf.o1,
                              children: (0, i.jsx)(f.$, {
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
var uh = n(919790),
    ug = n(908492),
    up = n(165648);
function ux(e) {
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
        x = a.useMemo(() => (0, nU.Jf)(n, l), [n, l]),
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
            className: le.pj,
            "data-live": !1,
            children: (0, i.jsx)(nH.A, {
                glyph: (0, i.jsx)(ia.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ej.intl.string(eb.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nU.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = ip(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = iw(w);
    return (0, i.jsxs)("ol", {
        className: le.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nK.Ay, {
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
                let l = null != e.task.helperMark ? ig(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          ik,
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
            (0, i.jsx)(iL, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: le.YO,
                      children: (0, i.jsx)(n8, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uv(e) {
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
            onCardReply: P,
        } = e,
        T = a.useMemo(
            () => is({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: L, lastStreamedMessage: $, showsClosingMessage: D, closingContent: O } = T,
        q = (0, c.bG)([rF.A], () => null != rF.A.getSettings(t), [t]),
        F = (C ? S : void 0) ?? T.attachmentsHost,
        G = D && !C,
        U = null == d ? null : (0, i.jsx)(uh.A, { projectId: t, attachments: d }),
        z = null == U ? null : (0, i.jsx)("div", { className: le.MT, children: U }),
        B = k
            ? (0, i.jsx)(x.E, {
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
        className: le.ue,
        children: [
            L.length > 0 && !C
                ? (0, i.jsx)("ol", {
                      className: le.dO,
                      children: L.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: le.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: up.PT,
                                          children: (0, ug.U)(e.content, !0, {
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
                ? (0, i.jsx)(sE, { projectId: t, proposal: r, version: s, onApprove: w })
                : G
                  ? (0, i.jsxs)("div", {
                        className: o()(le.ky, ud.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(up.PT, le.cW),
                                children: (0, ug.U)(O, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === F ? z : null,
                            B,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(um, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && q ? (0, i.jsx)(um, { projectId: t, kind: "settings", request: p, askId: v ?? "" }) : null,
            "standalone" !== F && ("closing" !== F || G) ? null : U,
            null != b ? (0, i.jsx)(s$, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(sK, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(iD, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(ul, { projectId: t, change: M, current: R, onReply: P }) : null,
            null != E ? (0, i.jsx)(sG, { projectId: t, proposal: E, current: _ }) : null,
            G ? null : B,
        ],
    });
}
var ub = n(286251),
    uj = n(146806),
    uy = n(475358),
    uw = n(783977),
    uk = n(559647),
    uA = n(140177),
    uC = n(339200),
    uS = n(234320),
    uI = n(191023),
    uN = n(285796),
    uE = n(922329),
    u_ = n(153171);
function uM(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(uE.p, {
        name: ej.intl.string(eb.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: nh.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(uI.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: nh.OY,
                    children: (0, i.jsx)(lP.PencilIcon, {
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
            children: ej.intl.string(eb.default["9y+Dae"]),
        }),
        children: (0, i.jsx)("button", {
            type: "button",
            className: u_.o1,
            onClick: () => {
                ei(t)?.active === !1 ? ec(t) : ea(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ej.intl.string(eb.default.N852dj),
            children: (0, i.jsx)(uN.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uR(e) {
    let { send: t } = e;
    return (0, i.jsxs)(uE.p, {
        compact: !0,
        name: ej.intl.string(eb.default.xhFsEP),
        thumbSrc: t.thumbUrl,
        subText:
            "failed" === t.status
                ? (0, i.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: ej.intl.string(eb.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, i.jsx)(v.y, { type: v.t.SPINNING_CIRCLE_SIMPLE, className: u_.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(lT.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ej.intl.string(eb.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uP = n(495642);
function uT(e) {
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
        (0, i.jsx)("span", { className: o()(uP.hN, { [uP.Oo]: n }), "aria-hidden": !0 })
    );
}
var uL = n(587157),
    u$ = n(347111),
    uD = n(120234),
    uO = n(901173),
    uq = n(161431),
    uF = n(695184),
    uG = n(661191),
    uU = n(502472);
function uz(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uU.yv)(l),
        s = (0, c.bG)([e5.default], () => e5.default.getId()),
        u = null != l && (0, ez.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && uF.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [l4.Ay, l5.A, y.default],
            () => {
                if (null == o) return [];
                let e = null != u ? l5.A.getGuild(u) : null,
                    t = (t) => (0, uO.mO)(t, o, null != e ? l4.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uG.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : l4.Ay.getMemberIds(e.id)
                                  .map((e) => y.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (l4.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              l7.$3({ permission: ly.xBc.MANAGE_GUILD, user: l, context: e })),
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
var uB = n(957071),
    uK = n(927659),
    uW = n(351906),
    uH = n(407653),
    uV = n(322915);
function uX(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([uW.A], () => uW.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      uK.Ay.User,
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
                      uK.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(uH.A, { projectId: n, file: e.file, className: uV.Vk }),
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
    return (0, i.jsx)(uK.Ay, {
        id: t,
        className: uV.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ej.intl.string(eb.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(uY, { titleId: o, title: ej.intl.string(eb.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(uY, { titleId: d, title: ej.intl.string(eb.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function uY(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(x.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: uV.Gf, children: n }),
            l,
        ],
    });
}
var uZ = n(719442),
    uJ = n(355622),
    uQ = n(408018),
    u0 = n(186306),
    u1 = n(323350),
    u2 = n(35277),
    u3 = n(68059),
    u4 = n(267102),
    u5 = n(259691);
let u7 = (0, aj.createChannelRecord)({ id: "1", type: ly.rbe.DM });
function u6(e) {
    let t = uC.VW.end(e, []);
    return { anchor: t, focus: t };
}
function u8(e) {
    return (0, u1.WO)(uC.VW.richValue(e), { mode: "raw" });
}
function u9(e, t) {
    ((e.children = (0, uQ.x7)(t)), (e.selection = u6(e)), e.onChange());
}
function oe(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(ie.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(u5.A, { attachmentId: r }), n] });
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
    return null != t && (0, t0.vq)(e) && t.contains(e);
}
var oi = n(497437),
    oa = n(465410);
let os = "body-md/normal",
    ou = null;
function oo(e) {
    let { text: t, offering: n, typed: l } = e,
        [r, s] = a.useState(t),
        u = a.useRef(null),
        d = a.useRef(null),
        f = a.useRef(0),
        [m, h] = a.useState(0),
        [g, p] = a.useState(0),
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
            (p(a + i), h(s));
            let o = s + a,
                c = Math.max(n, l.offsetWidth) + i + a,
                f = 0 === c ? 1 : s / c,
                m = 0 === c ? 1 : o / c;
            b({
                frontFrom: 1e3 * (0, uj._R)(f),
                frontTo: 1e3 * (0, uj._R)(m),
                backFrom: 1e3 * (0, uj.T)(f),
                backTo: 1e3 * (0, uj.T)(m),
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
        N = (0, c.bG)([aS.Ay], () => aS.Ay.useReducedMotion),
        E = t === ej.intl.string(eb.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(oi.VT, { [oi.qk]: l }),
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
            children: (0, i.jsx)(uy.e, { shortcut: "tab", className: oi.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ub.o, {
                text: t,
                variant: os,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(oi.xM, { [oi.s2]: l }),
                onStart: C,
                onComplete: () => s(t),
            }),
            M(oi.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: oi.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(x.E, { variant: os, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: oi.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(x.E, { variant: os, tag: "span", className: oi.xM, children: t }),
                          M(oi.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let oc = a.memo(function (e) {
        var t;
        let n,
            l,
            {
                projectId: r,
                canSend: s,
                aiPaused: u = !1,
                running: f,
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
                onDraftHasTextChange: C,
                modelSettings: S,
                onModelSettingsChange: I,
                visible: N = !0,
            } = e,
            E = s && !u,
            _ = (function (e) {
                let t = a.useContext(u4.Ay),
                    [n] = a.useState(() => {
                        let n = (0, uZ.ie)();
                        return (
                            (n.children = (0, uQ.x7)(e)),
                            (n.selection = u6(n)),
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
                                    for (let [t, l] of uC.VW.nodes(e, { at: [], match: uC.l5.isText }))
                                        for (let e of t.text.matchAll(ie.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        u0.o.withMergedEntry(e, () =>
                                            uC.VW.withoutNormalizing(e, () => {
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
                return (a.useLayoutEffect(() => n.onChange(), [n]), n);
            })(ir.A.getDraft(r)),
            [M, R] = a.useState(() => u8(_));
        (0, uD.N$)(M);
        let P = a.useRef(M),
            [T, $] = a.useState(null),
            D = a.useCallback(() => {
                let e = u8(_);
                (e !== P.current && ((P.current = e), (0, u$.I)(r, e), R(e)),
                    $(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !uC.ZF.isCollapsed(t)) return null;
                            let [n] = uC.VW.node(e, t.anchor.path);
                            return uC.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(_),
                    ));
            }, [_, r]),
            O = a.useCallback((e) => u9(_, e), [_]),
            q = "" !== M.trim();
        a.useEffect(() => C?.(q), [q, C]);
        let F = a.useRef(r);
        a.useLayoutEffect(() => {
            F.current !== r && ((F.current = r), u9(_, ir.A.getDraft(r)));
        }, [_, r]);
        let G = (0, c.bG)([aS.Ay], () => aS.Ay.isSubmitButtonEnabled),
            [U, z] = a.useState(!1),
            [K, W] = a.useState(!1);
        (a.useEffect(() => {
            f ? W(!1) : (U && W(!0), z(!1));
        }, [f, U]),
            a.useEffect(() => {
                if (!K) return;
                let e = setTimeout(() => W(!1), of);
                return () => clearTimeout(e);
            }, [K]));
        let {
                drafts: H,
                addFiles: V,
                pasteFiles: X,
                removeDraft: Y,
                settled: Z,
                takeRefs: J,
            } = (0, t5.FM)({ projectId: r, surface: "chat", onUploadFile: x }),
            ee = el.useState((e) => {
                let t = null == r ? null : e.byProject[r];
                return null != t && Q(t);
            }),
            et = el.useState((e) => (null == r ? null : (e.byProject[r]?.chatFocusRequest ?? null))),
            en = a.useRef(et);
        a.useEffect(() => {
            let e = en.current;
            ((en.current = et), E && null != e && null != et && et !== e && uC.VW.focus(_));
        }, [et, E, _]);
        let er = a.useRef(0),
            [es, ed] = a.useState(0),
            ef = a.useRef(0),
            em = a.useCallback(() => {
                ((ef.current += 1), ed(ef.current));
            }, []),
            eh = a.useCallback(() => ed(0), []);
        ((t = (e) => {
            var t;
            let n;
            (O(
                ((t = P.current),
                "" === (n = t.trimEnd())
                    ? e
                    : `${n}
${e}`),
            ),
            E)
                ? (cancelAnimationFrame(er.current),
                  (er.current = requestAnimationFrame(() => {
                      (uC.VW.focus(_), (_.selection = u6(_)), _.onChange(), em());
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
            a.useEffect(() => () => cancelAnimationFrame(er.current), []));
        let eg = "" !== M.trim() || H.length > 0 || A || ee,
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
        let ew = (0, uq.rU)(r),
            [eC, eS] = a.useState(null),
            [eI, eN] = a.useState(0),
            eE = a.useMemo(() => (null != T && E ? (0, uO.OG)(T, T.length) : null), [T, E]),
            e_ = eE?.start ?? null;
        a.useEffect(() => {
            null == e_ ? eS(null) : (0, uq.IP)(r);
        }, [e_, r]);
        let eM = e_ === eC ? null : eE,
            eR = uz(r, eM?.text ?? null),
            eP = uz(r, M.includes("@") ? "" : null, !1),
            eT = a.useMemo(() => (null == eM ? [] : (0, uO.l$)(eR, ew, eM.text)), [eM, eR, ew]),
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
                            (u2.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                u2.b.insertText(e, `${n} `));
                        })(_, eM.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eT, eM, _],
            ),
            eF = a.useCallback(() => {
                if (!ep) return;
                let e = J(),
                    t = ee
                        ? (function (e) {
                              let t = ei(e);
                              if (null == t || !Q(t)) return null;
                              let n = t.history.present,
                                  l = t.keptStill ?? eu(e);
                              return (
                                  ei(e)?.active === !1
                                      ? ec(e)
                                      : ea(e, (e) => ({ ...e, history: B, sketchDismissedFor: null })),
                                  function (t) {
                                      let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                          { nonce: i, messageKey: a } = (0, eA.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (ll.set(a, s),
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
                                              capture: (t) => (0 === t ? l : eu(e)),
                                              composite: (e) =>
                                                  (async function (e, t) {
                                                      let n = await createImageBitmap(e);
                                                      try {
                                                          let e = { width: n.width, height: n.height },
                                                              l = nM(e),
                                                              r = nM(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              n_(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, t2.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, t2.n6)(e, t.id),
                                              send: (n) => (0, eA.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      li(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (ll.delete(a),
                                                          window.setTimeout(() => {
                                                              (li(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(r)
                        : null;
                h((0, uO.wl)(M, eP), e.length > 0 ? e : void 0, t ?? void 0);
                let n = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == ou && (ou = document.createElement("canvas").getContext("2d"));
                    let a = ou;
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
                })(oh(eH.current), e2.current, (0, uO.Lj)(M));
                ("" !== n && ev(n), O(""), eS(null));
            }, [ep, ee, r, M, eP, h, J, O]),
            eG = a.useCallback(
                (e) => {
                    (e.preventDefault(), eF());
                },
                [eF],
            ),
            eU = a.useCallback(() => {
                null != g && !U && (z(!0), g(), E && uC.VW.focus(_));
            }, [g, U, E, _]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = or(document.activeElement, l?.current);
                    function r(t) {
                        e = or(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" === t.key &&
                            !t.isComposing &&
                            ol(n) &&
                            ei(n)?.active !== !0 &&
                            !L(n).active &&
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, t0.vq)(r) && r !== document.body && r !== document.documentElement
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
        })({ active: f && null != g && N, projectId: r, scopeRef: p, onEscape: eU });
        let ez = (f && null != g) || K,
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
                            (e.preventDefault(), e.stopPropagation(), eS(eM?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && ei(r)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), eo(r));
                        return;
                    }
                    if ("Escape" === e.key && f && null != g && ol(r)) {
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
                [eF, v, f, g, eU, eB, O, e$, eT.length, eD, eq, eM, r],
            ),
            eW = a.useCallback(
                (e) => {
                    E && X(e);
                },
                [E, X],
            );
        (0, uS.Vo)({
            event: ly.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eW(t);
            },
        });
        let eH = a.useRef(null),
            eV = a.useCallback(() => {
                let e = P.current;
                j?.((0, uO.Lj)(e), () => {
                    P.current === e && O("");
                });
            }, [j, O]),
            [eX, eY] = a.useState(0),
            [eZ, eJ] = a.useState(!1);
        a.useEffect(() => {
            if (0 === M.length) return void eJ(!1);
            let e = oh(eH.current);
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
            eJ(!0);
            let t = setTimeout(() => eJ(!1), od);
            return () => clearTimeout(t);
        }, [M]);
        let eQ = a.useMemo(() => ({ "--custom-glow-x": `${eX}px` }), [eX]),
            e0 = eZ ? ` ${oi.EB}` : "",
            e1 = m
                ? ej.intl.string(eb.default.qqlUiW)
                : u
                  ? ej.intl.string(eb.default.Z0hyNL)
                  : E
                    ? A
                        ? ej.intl.string(eb.default.knUjL3)
                        : ee
                          ? ej.intl.string(eb.default["6rXxwa"])
                          : k
                            ? ej.intl.string(eb.default.VxH5vv)
                            : w
                              ? ej.intl.string(eb.default.IevBEw)
                              : ej.intl.string(f ? eb.default["0BJa/0"] : eb.default.TEeU7z)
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
            className: oi.DA,
            children: [
                e$
                    ? (0, i.jsx)(uX, {
                          id: eO,
                          projectId: r,
                          suggestions: eT,
                          selectedIndex: eD,
                          onHover: eN,
                          onSelect: eq,
                      })
                    : null,
                H.length > 0 || ee
                    ? (0, i.jsxs)("div", {
                          className: oi.lN,
                          children: [
                              H.map((e) => (0, i.jsx)(t5.Nl, { draft: e, onRemove: Y }, e.localId)),
                              ee ? (0, i.jsx)(uM, { projectId: r }) : null,
                          ],
                      })
                    : null,
                es > 0
                    ? (0, i.jsx)("span", {
                          className: oi.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, i.jsx)(uT, { onDone: eh }, es),
                      })
                    : null,
                (0, i.jsx)("span", { className: `${oi.wg} ${oi.LP}${e0}`, style: eQ, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${oi.wg} ${oi.L3}${e0}`, style: eQ, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: oi.VA,
                    ref: eH,
                    children: [
                        (0, i.jsx)(uB.A, {
                            navId: "conjure-composer-attach",
                            disabled: !E,
                            buttonClassName: `${oi.Y0} ${oi.nu}`,
                            iconClassName: oi.Qu,
                            onAddFiles: V,
                            onImport: b,
                            onSendToOtherProjects: null != j ? eV : void 0,
                        }),
                        e9
                            ? (0, i.jsx)("div", {
                                  ref: e4,
                                  className: oi.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      oo,
                                      { text: e8, offering: e6 && null == ex, typed: null != ex },
                                      N ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(nX.A, { id: e7, children: ej.intl.string(eb.default.ldNl9x) }),
                        (0, i.jsx)(ie.Fu.Provider, {
                            value: r,
                            children: (0, i.jsx)(uA.A, {
                                editor: _,
                                containerClassName: o()(oi.sq, oa.dv),
                                className: oi.jp,
                                readOnly: !E,
                                canFocus: E,
                                onChange: D,
                                onBlur: () => $(null),
                                onKeyDown: eK,
                                onPaste: eW,
                                renderExtraElement: oe,
                                "aria-labelledby": e7,
                                "aria-describedby": e9 ? e5 : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": e$,
                                "aria-controls": e$ ? eO : void 0,
                                "aria-activedescendant": e$ ? ((0, uK.aI)(eD) ?? void 0) : void 0,
                            }),
                        }),
                        e9 ? (0, i.jsx)(nX.A, { id: e5, children: e1 }) : null,
                        (0, i.jsx)("div", {
                            className: oi.Sz,
                            onMouseDown: ez ? om : void 0,
                            children: ez
                                ? (0, i.jsx)(d.m, {
                                      text: ej.intl.string(eb.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${oi.Y0} ${oi.$E} ${oi.PG}`,
                                          disabled: U || !f,
                                          onClick: eU,
                                          "aria-label": ej.intl.string(eb.default.wiguT0),
                                          children: (0, i.jsx)(ia.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : S?.tierSettings != null && null != I
                                  ? (0, i.jsx)(uL.A, {
                                        settings: S.tierSettings,
                                        tiers: S.tiers,
                                        choices: S.choices,
                                        disabled: !E,
                                        onChange: I,
                                        className: `${oi.Y0} ${oi.$E}`,
                                        icon: (0, i.jsx)(uw.FiltersHorizontalIcon, {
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
                                  className: oi.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: oi.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: oi.rt,
                                          disabled: !ep,
                                          "aria-label": ej.intl.string(eb.default.rxW2cl),
                                          children: (0, i.jsx)(uk.SendMessageIcon, {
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
    od = 1500,
    of = 1e3;
function om(e) {
    e.preventDefault();
}
function oh(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var og = n(709753),
    op = n(540338);
function ox(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nz.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var ov = n(986109);
let ob = a.createContext(null);
function oj(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(ob),
        [f, m] = a.useState(() => aS.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: o()(ov.xk, { [ov.g5]: f, [ov.Qo]: s, [ov.q3]: u }),
        children: n,
    });
}
function oy(e) {
    return e?.state === "action_needed" && e.permissionsChanged;
}
var ow = n(165963);
let ok = {
        id: "ideas_intro",
        priority: 1,
        resolve: function (e) {
            let {
                agentIdle: t,
                draftHasText: n,
                publish: l,
                quietMs: r,
                isPublishing: i,
                publishEvalPending: a,
                publishEvalShown: s,
            } = e;
            if (!t || n || i || a || s || oy(l)) return null;
            let u = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != u && r >= u ? "card" : null;
        },
        dismissal: "forever",
    },
    oA = new Map(),
    oC = "live_behind";
var oS = n(722268);
function oI(e, t, n) {
    let l = a.useMemo(() => rU(t), [t]),
        { saved: r, superseded: i } = r0(e, l, n),
        s = (0, c.bG)(
            [rF.A],
            () => {
                let t = rF.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : r1({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var oN = n(985751);
function oE(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind || "context_boundary" === e.kind;
}
function o_(e) {
    return (
        null != e.awaitingUser ||
        null != e.secretRequest ||
        null != e.settingsRequest ||
        (e.intake?.questions.length ?? 0) > 0 ||
        null != e.clarification ||
        null != e.appBuildRequest ||
        null != e.restoreProposal ||
        null != e.serverChange ||
        null != e.publishScheduleProposal
    );
}
let oM = [6e4, 9e4, 12e4];
var oR = n(292771);
function oP(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([aS.Ay], () => aS.Ay.useReducedMotion),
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
            className: oR.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(oR.qd, e.leaving ? oR.dv : oR.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oT = n(247171);
function oL(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oT.row, r),
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oT.gutter, oT[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oT.content, children: a }),
        ],
    });
}
var o$ = n(830205);
function oD(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oL, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: o$.aK,
        children: (0, i.jsxs)("div", {
            className: o$.n8,
            children: [
                (0, i.jsx)(x.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: o$.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: o$.X8,
                          children: (0, i.jsx)(d.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(ti.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: tT.XSmallIcon,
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
function oO(e) {
    let { projectId: t } = e,
        n = a.useContext(tM.bI);
    return (0, i.jsx)(oD, {
        icon: sn.ShieldIcon,
        children: ej.intl.format(eb.default["0S9HY8"], {
            onReview: async () => {
                null != n && (await (0, tM.vL)(t, n.guildId));
            },
        }),
    });
}
var oq = n(443865),
    oF = n(716502);
function oG(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oL, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: oF.Nr,
        children: (0, i.jsxs)("section", {
            className: oF.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: oF.X8,
                          children: (0, i.jsx)(d.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(ti.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: tT.XSmallIcon,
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
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: oF.DD,
        children: t,
    });
}
function oz(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: oF.rf,
        children: t,
    });
}
function oB(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: oF.o1, children: t });
}
let oK = {
    ...ok,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(oG, {
            icon: oq.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(oU, { children: ej.intl.string(eb.default.OJlbhX) }),
                (0, i.jsx)(oz, { children: ej.intl.string(eb.default["3vJBni"]) }),
                (0, i.jsx)(oB, {
                    children: (0, i.jsx)(f.$, {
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
var oW = n(95635);
function oH(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, tF.A)(t, n);
    return (0, i.jsx)(oD, {
        icon: oW.UploadIcon,
        onDismiss: l,
        children: ej.intl.format(eb.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let oV = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            let { turn: t, publish: n } = e;
            return null != t && oy(n) ? "hint" : null;
        },
        render: (e, t) => {
            let {
                context: { projectId: n },
            } = t;
            return (0, i.jsx)(oO, { projectId: n });
        },
    },
    {
        id: oC,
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
                (null != n.publishCta && sP(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(oC)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(oH, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    oK,
];
var oX = n(817921);
function oY(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        s = (function (e, t, n, l, r) {
            let i,
                s,
                u,
                o,
                d,
                f,
                m,
                h,
                g,
                p,
                x,
                v,
                b,
                j,
                w,
                k,
                A,
                C,
                S,
                I,
                N,
                E =
                    ((i = (0, tM.Ay)(t)),
                    (s = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id)),
                    (o = null != (u = n.at(-1)) ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null),
                    (f = null != (d = (0, oS.Jm)(t)) ? Math.max(o ?? 0, d) : null),
                    (m = Math.max((0, oN.r)(o, oM), (0, oN.r)(f, oM))),
                    (h = null != (0, r_.pL)(t)),
                    (g = (0, oS.$p)(t)),
                    (p = (0, c.bG)(
                        [tO.A],
                        () => tO.A.isProjectPublishing(t) || tO.A.getPublishStatus(t)?.publishing === !0,
                        [t],
                    )),
                    (x = (0, c.bG)(
                        [tO.A],
                        () => {
                            let e = tO.A.getPublishStatus(t)?.publishState;
                            return null != e && (0, tH.l)(e);
                        },
                        [t],
                    )),
                    (v = a.useMemo(
                        () =>
                            (function (e) {
                                let t = new Set(),
                                    n = new Set();
                                for (let l of e) {
                                    if ("assistant" !== l.role || oE(l) || "side_reply" === l.kind) continue;
                                    let e = l.turn_id ?? l.id;
                                    null != l.proposal || null != l.clarification || null != l.intake
                                        ? n.add(e)
                                        : (0, nz.BL)(l) && t.add(e);
                                }
                                return [...t].filter((e) => !n.has(e)).length;
                            })(n),
                        [n],
                    )),
                    (j =
                        null ==
                            (b = (function (e) {
                                for (let t = e.length - 1; t >= 0; t--) {
                                    let n = e[t];
                                    if (!oE(n)) {
                                        if ("user" === n.role) return null;
                                        if ((0, nz.BL)(n)) return n;
                                        if (!(0, nz.B0)(e, t)) break;
                                    }
                                }
                                return null;
                            })(n)) || o_(b)
                            ? null
                            : b),
                    (k = oI(t, (w = u?.projectEvent?.type === "remixed" ? u.projectEvent : null), u?.id)),
                    (A = w?.settings_keys?.length ?? 0),
                    (C = (0, c.bG)([rF.A], () => A > 0 && null == rF.A.getSettings(t), [A, t])),
                    (S = (0, og.WT)(t)),
                    {
                        projectId: t,
                        turn: j,
                        publish: i,
                        draftHasText: l,
                        agentIdle:
                            (null == (I = (0, nz.Ji)(n)) || !!(0, nz.B0)(n, n.lastIndexOf(I))) &&
                            (null == b || !o_(b)) &&
                            null == ox(n) &&
                            k?.open !== !0 &&
                            !C &&
                            0 === S.length,
                        idleMs: null != o ? Math.max(0, m - o) : 0,
                        quietMs: null != f ? Math.max(0, m - f) : 0,
                        justRemixed: null != w,
                        publishEvalPending: h,
                        publishEvalShown: g,
                        isPublishing: p,
                        isLive: x,
                        settledTurns: v,
                        messagesSinceShown: (e) => {
                            let l = oA.get(`${t}:${e}`);
                            return null != l
                                ? (function (e, t, n) {
                                      let l = 0;
                                      for (let r = e.length - 1; r >= 0 && e[r].created_at > t; r--) {
                                          let t = e[r];
                                          "user" === t.role && (null == t.user_id || t.user_id === n) && l++;
                                      }
                                      return l;
                                  })(n, l, s)
                                : null;
                        },
                        isDismissed: (e) => (0, ow.VS)(e, t),
                        onAskForIdeas: r,
                    });
            ((0, ow.$p)(),
                (N = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    N && (0, ow.qv)(ok, t);
                }, [N, t]));
            let { callout: _, hint: M } = (function (e, t, n) {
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
                })(e, E, E.isDismissed),
                R = [_, M].filter((e) => null != e);
            return (
                a.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of R)
                        0 !== E.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oA.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                R.map((e) => ({
                    ...e,
                    options: { context: E, dismiss: null != e.tip.dismissal ? () => (0, ow.qv)(e.tip, t) : void 0 },
                }))
            );
        })(oV, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(oj, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: oX.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(oP, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var oZ = n(52133),
    oJ = n(732159),
    oQ = n(888366),
    o0 = n(862026),
    o1 = n(291192);
function o2(e) {
    let { projectId: t, contextSwitch: n } = e,
        l = a.useId(),
        r = (0, o0.L)(t, n);
    if (null == r) return null;
    let { action: s } = r;
    return (0, i.jsxs)("div", {
        className: o1.Ac,
        role: "group",
        "aria-labelledby": l,
        children: [
            (0, i.jsxs)("div", {
                className: o1.Sp,
                children: [
                    (0, i.jsx)("span", { className: o1.q3 }),
                    (0, i.jsxs)("span", {
                        className: o1.g8,
                        children: [
                            (0, i.jsx)(oQ.ChatPlusIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, i.jsx)(x.E, {
                                id: l,
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                children: r.label,
                            }),
                        ],
                    }),
                    (0, i.jsx)("span", { className: o1.q3 }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: o1.nM,
                role: "status",
                children: [
                    (0, i.jsxs)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: [
                            r.body,
                            null != s
                                ? (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          " ",
                                          (0, i.jsx)(lT.Q, {
                                              text: s.text,
                                              textVariant: "body-sm/medium",
                                              disabled: s.disabled,
                                              onClick: () => {
                                                  var e;
                                                  return s.confirm
                                                      ? ((e = s.onPress),
                                                        void (0, eP.mM)(() =>
                                                            Promise.resolve((t) =>
                                                                (0, i.jsx)(oJ.u, {
                                                                    ...t,
                                                                    title: ej.intl.string(eb.default["i+xjZM"]),
                                                                    subtitle: ej.intl.string(eb.default.fMBZmD),
                                                                    confirmText: ej.intl.string(eb.default.i5f3Uo),
                                                                    onConfirm: e,
                                                                }),
                                                            ),
                                                        ))
                                                      : s.onPress();
                                              },
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    null != r.note
                        ? (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: r.note })
                        : null,
                ],
            }),
        ],
    });
}
var o3 = n(345942),
    o4 = n(727419),
    o5 = n(576705);
function o7(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            ej.intl.format(n ? eb.default.esEGL5 : eb.default["XrN+Bg"], {
                onOpen: () => o4.A.open(t, ly.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var o6 = n(976860);
function o8(e) {
    return (0, c.bG)([tS.Ay, ax.A], () => {
        let t = tS.Ay.getProject(e);
        return null == t ? "" : (ax.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var o9 = n(951465),
    ce = n(369455);
function ct(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = o8(s),
        d =
            null ==
            (a = (0, c.bG)([tS.Ay, l5.A], () => {
                let e = tS.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (l5.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([tS.Ay, tO.A, l5.A, o5.A], () => {
            let e = tS.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(ez.q7.AUTOMOD) === !0 ||
                    tO.A.getPublishStatus(s)?.surface === "automod",
                n = l5.A.getGuild(e.guild_id),
                l = null != n && o5.A.can(ly.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, i.jsxs)(x.E, {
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
                        null != d && (0, o3.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(o7, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(cn, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function cn(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(tM.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tO.A, tS.Ay],
                    () => {
                        let r = tO.A.getPublishStatus(e),
                            i = tS.Ay.getProject(e);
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
                                (0, tS.jf)(i),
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
                                    tt.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: ce.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, o6.pX)(ly.BVt.CHANNEL(t, n, l));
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
                                        r = tS.Ay.getProject(e),
                                        i = null == r ? null : (0, tM.KL)(r, l);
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
                                null != e && (0, o9.A)(e);
                            },
                        }),
              ],
          });
}
var cl = n(73153),
    cr = n(505527),
    ci = n(367790),
    ca = n(354777),
    cs = n(491182),
    cu = n(74096),
    co = n(549587),
    cc = n(448368),
    cd = n(21299),
    cf = n(538355),
    cm = n(715628),
    ch = n(752636),
    cg = n(9842),
    cp = n(589022),
    cx = n(967198),
    cv = n(531685),
    cb = n(503275);
let cj = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cy(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cw(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function ck(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cw(e, t),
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
    if (cy(r) && cy(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && cy(cw(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function cA(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([aS.Ay], () => aS.Ay.useReducedMotion),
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
                      for (; i > 0 && ck(t, i);) i--;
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
                                    for (; l > t + 1 && n - l < 12 && cj.has(e.charAt(l - 1));) l--;
                                    return cj.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && ck(t, u);) u++;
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
var cC = n(624479),
    cS = n(890377),
    cI = n(92446),
    cN = n(957565),
    cE = n(180227);
function c_(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(cE.QE, { [cE.Rn]: t }),
              children: (0, i.jsx)(aQ.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          aQ.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cM(e) {
    return cN.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ej.intl.string(ej.t.JrGD7E), icon: cC.CopyIcon, onClick: () => (0, cN.C)(e) }]
        : [];
}
function cR(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ej.intl.string(eb.default.CXtLD2),
                          tooltip: ej.intl.string(eb.default.DOb1HM),
                          icon: cS.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ej.intl.string(eb.default.urZwpN),
                          icon: tT.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(c_, { groupStart: n, actions: [...r, ...cM(t)] });
}
function cP(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: ej.intl.string(eb.default.H8Jfhu), icon: nr.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cI.BugIcon, onClick: r }];
    return (0, i.jsx)(c_, { groupStart: n, actions: [...a, ...cM(t), ...s] });
}
var cT = n(767059);
let cL = (0, aj.createChannelRecord)({ id: "conjure-builder", type: ly.rbe.DM }),
    c$ = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cD(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(cE.Yq, { [cE.x1]: t }), children: e });
}
function cO(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cq = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function cF(e, t, n) {
    let { content: l } = (0, cf.A)(e, cq),
        r = a.useMemo(() => ((0, ie.aW)(e.content) ? (0, ca.z2)(ug.U, e, cq).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cL, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(cu.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cm.A)(s, r);
}
function cG(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, cd.m)(e, cL, t.usernameProfile, l),
        u = (0, cd.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cx.A], () => cx.A.getGuildId()),
        d = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = y.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(cp.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let cU = { formatInline: !0, allowGameMentions: !0 };
function cz(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cf.A)(n, cU),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, ie.aW)(n.content) ? (0, ca.z2)(ug.U, n, cU).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cE.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cE.Rj,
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
            [lv.A],
            () => ({
                isReplyAuthorBlocked: lv.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lv.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, aZ.X4)(n),
        m = (0, aZ.X4)(t),
        h = cG(n);
    return (0, i.jsx)(cc.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cL,
        referencedMessage: { state: cg.a.LOADED, message: n },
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
function cB(e) {
    let { message: t, author: n } = e,
        l = cG(t);
    return (0, i.jsx)(co.Ay, {
        message: t,
        channel: cL,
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
function cK(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, cb.vm)(l),
        c = a.useMemo(() => (0, aZ.FT)(o, null), [o]),
        d = a.useMemo(() => M(t), [t]),
        f = d?.body ?? t,
        m = (0, uO.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, ab.Ay)({ channelId: cL.id, content: f, author: o });
            return (0, av.rh)({ ...e, timestamp: cO(n, e.timestamp), state: ly.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              cW,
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
function cW(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = cF(t, l);
    return (0, i.jsx)(cs.A, {
        className: cE.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cB, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cE.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cE.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cE.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cE.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cD(a, "" !== l),
        childrenButtons: (0, i.jsx)(cR, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cH(e) {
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
        { text: f, revealing: m } = cA(t, { streaming: (0, c.bG)([cv.A], () => o && cv.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, aZ.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, cb.vm)(p),
        v = a.useMemo(() => (null == r ? null : M(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, ab.Ay)({ channelId: cL.id, content: v?.body ?? r.content, author: x });
            return (0, av.rh)({ ...e, id: r.id, timestamp: cO(r.createdAt, e.timestamp), state: ly.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cL.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, ab.Ay)({ channelId: cL.id, content: "", author: c$ })),
        w = a.useMemo(
            () =>
                (0, av.rh)({
                    ...y,
                    timestamp: cO(n, y.timestamp),
                    state: ly.cmJ.SENT,
                    ...(null != j ? { type: ly.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, ch.A)({ message: w, channel: cL, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        C = cF(k, f, cE.OS);
    return (0, i.jsxs)("div", {
        className: cE.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(cs.A, {
                className: cE.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cz, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: cD(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: cE.st, src: cT, alt: "" }) : null,
        ],
    });
}
var cV = n(981879);
function cX(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, av.rh)(
                    { ...(0, ab.Ay)({ channelId: cL.id, content: "" }), id: `conjure:${t}`, state: ly.cmJ.SENT },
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
                (cl.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cL.id,
                    messageId: l.id,
                    users: [c$],
                    emoji: e,
                    reactionType: cr.v6.NORMAL,
                }),
                    cl.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cL.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: cr.v6.NORMAL,
                    }));
            }
            return (
                t(),
                cl.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    cl.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: cV.H,
            children: (0, i.jsx)(ci.A, {
                message: l,
                channel: cL,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var cY = n(990779),
    cZ = n(155899);
function cJ(e) {
    let { onSelect: t, onClose: n = tU.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tn.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(tl.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(tl.Dr, {
                          id: "restore-version",
                          label: ej.intl.string(eb.default.H8Jfhu),
                          icon: nr.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(tl.Dr, { id: "view-trace", label: "View Trace", icon: cI.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function cQ(e) {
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
        b = null != v && null != g ? () => c0(v, g) : void 0,
        j =
            ((t =
                (0, eN.BQ)() && "assistant" === x.role && (0, nz.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [cY.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : cY.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((eS = { projectId: e, traceId: t }), [...eC])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(oj, {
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
                          void (0, tU.jA)(t, (e) => (0, i.jsx)(cJ, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(cH, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(cP, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uv, {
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
                              c0(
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
function c0(e, t) {
    (0, cZ.F)({ onConfirm: () => t(e) });
}
var c1 = n(288539),
    c2 = n(677683),
    c3 = n(677690),
    c4 = n(159711);
function c5(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([c2.A], () => c2.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lx.A, y.default, lv.A],
                () => {
                    let e = t?.status === "pinned" ? lx.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lp.m1)(e, y.default, lv.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ej.intl.string(eb.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(nQ, {
              title: s,
              children: (0, i.jsx)(x.E, {
                  className: c4.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ej.intl.formatToPlainString(eb.default.gKe6Lw, { channelName: a ?? "" })
                          : ej.intl.string(eb.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(nQ, { title: s, children: (0, i.jsx)(c7, { projectId: l }) });
}
function c7(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: s,
            pinning: u,
            failed: o,
            pin: d,
            skip: m,
        } = (function (e) {
            var t;
            let n = (0, c.bG)([tS.Ay], () => tS.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [l3.A, o5.A],
                        () =>
                            null == t
                                ? []
                                : l3.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === ly.rbe.GUILD_VOICE && o5.A.can(ly.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, c3.pk)(f.id, m);
                    (u(!1), t ? (0, c3.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, c3.tg)(e, { status: "skipped" }), [e]);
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
        h = (0, lZ.A)(n, "voice"),
        g = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (h ?? []).filter((t) => e.has(t.value));
        }, [l, h]);
    return (0, i.jsx)("div", {
        className: c4.r,
        children: (0, i.jsxs)(l$.B, {
            gap: 12,
            children: [
                (0, i.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ej.intl.string(eb.default["1vVBAw"]),
                }),
                g.length > 0
                    ? (0, i.jsx)(ld.Z, {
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
                    : (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ej.intl.string(eb.default.JVUsIY),
                      }),
                (0, i.jsxs)("div", {
                    className: c4.o,
                    children: [
                        (0, i.jsx)(f.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ej.intl.string(eb.default.Iw0l8o),
                            disabled: u,
                            onClick: m,
                        }),
                        g.length > 0
                            ? (0, i.jsx)(f.$, {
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
function c6(e, t, n) {
    return (0, i.jsx)(c1.A, { userId: e, content: `@${t}` }, n);
}
function c8(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, cb.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([y.default], () => (null == l ? null : y.default.getUser(l)), [l]),
                i = (0, aw.tx)(r),
                s = o8(e),
                u =
                    (0, c.bG)([l5.A], () => (null == t.guild_id ? null : l5.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ej.intl.string(eb.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([l5.A], () => (null == o ? null : l5.A.getGuild(o)?.name), [o]),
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
        })(t, l, c6),
        s = oI(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(c5, { projectId: t });
    let u = (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(l$.B, {
              gap: 8,
              children: [u, (0, i.jsx)(um, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let c9 = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    lr.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, ie.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cK, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(uh.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uR, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(cX, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, it.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cH, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(uh.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(ux, {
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
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cH, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(ct, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cH, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(c8, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "contextBoundary":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        children:
                            null == u.contextSwitch
                                ? null
                                : (0, i.jsx)(o2, { projectId: l, contextSwitch: u.contextSwitch }),
                    });
                case "interrupted":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(ux, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oj, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(ux, {
                            projectId: l,
                            steps: de,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(cQ, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, oZ.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, oZ.A)(e.row, t.row, ["message"]) &&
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
                        case "contextBoundary":
                            return t.contextSwitch === n.contextSwitch;
                        default:
                            return !1;
                    }
                })(e.row.kind, e.row.message, t.row.message) &&
                (0, oZ.A)(e.replyTo, t.replyTo) &&
                (0, oZ.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    de = [],
    dt = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    dn = new WeakMap();
function dl(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function dr(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let di = ["wheel", "touchstart", "pointerdown", "keydown"];
function da(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let ds = a.memo(function (e) {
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
            pinned: b,
            onUnpin: j,
            handleRef: w,
            onShowsLatestChange: k,
        } = e,
        A = a.useRef(null),
        [C, S] = a.useState(null),
        I = a.useCallback((e) => {
            ((A.current = e), S(e));
        }, []),
        [N, E] = a.useState(null),
        _ = a.useRef(0);
    a.useEffect(() => () => window.clearTimeout(_.current), []);
    let M = a.useCallback((e) => {
            (E(e), window.clearTimeout(_.current), (_.current = window.setTimeout(() => E(null), 1600)));
        }, []),
        R = (0, c.bG)([tO.A], () => tO.A.getPublishStatus(t)),
        P = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id),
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
                                        let t = (0, nU.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = dn.get(r);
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
                                (0, nz.ST)(e) ||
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
                        if ("context_boundary" === e.kind) {
                            let t = `${e.render_id}:contextBoundary`;
                            return (
                                r(
                                    { kind: "contextBoundary", key: t, message: e, groupStart: !1 },
                                    { actor: null, boundary: t },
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
                        let i = !(0, nz.BL)(e),
                            a = is({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nU.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nU.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && dt.test(n.prose.content)) f = !0;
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
                                        turnActive: nB(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = dt.test(e.content ?? "");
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
                    (dn.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                          let n = sT.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sT.set(t, n)), n);
                      })),
                f,
            );
        }, [n, R, f]),
        L = a.useMemo(() => T.map((e) => e.key), [T]),
        [$, D] = a.useState(null),
        O = (function (e, t, n) {
            if (null == t) return dl(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : dr(e, t.endKey, t.end - 1) + 1,
                i = dr(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), dl(e, i, r));
        })(L, $, b),
        q = a.useRef(O),
        F = a.useRef(L),
        G = a.useRef(T),
        U = a.useRef(null),
        z = a.useRef(null),
        B = a.useRef(new Set()),
        K = a.useRef(null),
        W = a.useRef(!1),
        H = a.useCallback(() => {
            let e = g.current?.getScrollerNode(),
                t = W.current ? da(A.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [g]);
    a.useLayoutEffect(() => {
        let e = g.current?.getScrollerNode();
        if (null == e || null == C) return;
        let t = () => {
            W.current = !1;
        };
        for (let n of di) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of di) e.removeEventListener(n, t);
        };
    }, [g, C]);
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
                    return ((n = Math.min(e.length, t.end + 30)), dl(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), dl(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? dl(e, a, t.end) : null;
            })(F.current, q.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, eA.P6)(t) : null != n && D(n);
        }, [g, p, t]);
    a.useImperativeHandle(
        w,
        () => ({
            handleScroll() {
                (V(),
                    D((e) => {
                        let t = q.current;
                        return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                    }),
                    X());
            },
            recordAnchor: V,
            showLatest(e) {
                ((W.current = !1), (z.current = e ?? null), D(null));
            },
            snapshot() {
                let e = U.current;
                return null == e ? null : { window: q.current, anchor: e };
            },
            restore(e) {
                let { window: t, anchor: n } = e;
                if (!F.current.includes(n.key)) return !1;
                (j(), (U.current = n));
                let l = q.current;
                if (l.startKey === t.startKey && l.endKey === t.endKey) {
                    let e = g.current?.getScrollerNode(),
                        t = A.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                    null != e &&
                        null != t &&
                        (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                } else D(t);
                return !0;
            },
        }),
        [V, X, j, g],
    );
    let Y = a.useRef(null),
        Z = a.useCallback(
            (e) => {
                var n;
                let l;
                ((Y.current = null), (W.current = !1));
                let r = A.current?.querySelector(`[data-conjure-message="${e}"]`);
                if (null != r) {
                    (j(), D(q.current), r.scrollIntoView({ block: "center", behavior: "smooth" }), M(e));
                    return;
                }
                let i = G.current.findIndex((t) => "user" === t.kind && t.message.id === e);
                if (-1 === i) {
                    (0, eA.P6)(t) && (Y.current = e);
                    return;
                }
                (j(),
                    (z.current = () => {
                        (A.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            M(e));
                    }),
                    D(((n = F.current), dl(n, (l = Math.max(0, i - 30)), l + 60))));
            },
            [M, j, t],
        );
    (a.useEffect(() => {
        let e = Y.current;
        null != e && Z(e);
    }, [T, Z]),
        a.useLayoutEffect(() => {
            if (null == C) return;
            let e = C.getBoundingClientRect().height,
                t = new ResizeObserver((t) => {
                    let [n] = t,
                        l = n?.contentRect.height;
                    if (null != l && l !== e) {
                        if (((e = l), p.current)) return void g.current?.scrollToBottom();
                        (H(), V());
                    }
                });
            return (t.observe(C), () => t.disconnect());
        }, [C, H, V, g, p]));
    let J = null == O.endKey;
    (a.useEffect(() => k?.(J), [J, k]),
        a.useLayoutEffect(() => {
            ((q.current = O), (F.current = L), (G.current = T));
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
                let t = U.current;
                if (r && p.current && null != da(l)) (j(), D(q.current), (W.current = !0), H());
                else if (p.current) g.current?.scrollToBottom();
                else if (W.current) H();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let n = z.current;
                ((z.current = null), n?.(), V(), X());
            }
            B.current = new Set(L);
        }, [t, n, T, L, O.start, O.end, g, p, j, H, V, X]));
    let Q = a.useMemo(() => ox(n), [n]),
        ee = a.useMemo(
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
        et = a.useMemo(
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
        en = a.useMemo(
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
        el = n.at(-1),
        er =
            (el?.role !== "assistant" || null == el.awaitingUser || null == el.secretRequest
                ? null
                : (0, nz.BL)(el)
                  ? el.awaitingUser
                  : null) ?? void 0,
        ei = (0, c.bG)([rF.A], () => rF.A.getSettings(t)?.secrets, [t]),
        ea = (0, og.WT)(t),
        es = a.useMemo(() => (0, rq.Mv)(n, ei), [n, ei]);
    if (!(0, nz.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(ov.x7, ov.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: ov.Ub, children: (0, i.jsx)(v.y, {}) }),
            });
        let e = "unavailable" === l ? eb.default.Td4Sf4 : eb.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: ov.x7,
            children: (0, i.jsx)(oj, { role: "assistant", children: (0, i.jsx)(cH, { content: ej.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(ob.Provider, {
        value: B,
        children: (0, i.jsxs)("ol", {
            ref: I,
            className: ov.x7,
            children: [
                T.slice(O.start, O.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            c9,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && N === n.id,
                                currentUserId: "user" === e.kind ? P : void 0,
                            },
                            e.key,
                        );
                    let l = n === el;
                    return (0, i.jsx)(
                        c9,
                        {
                            row: e,
                            projectId: t,
                            highlighted: !1,
                            replyTo: null != n.in_reply_to ? en.get(n.in_reply_to) : void 0,
                            onJumpTo: Z,
                            planVersion: ee.get(n.render_id),
                            pickedIdeaIds: et.get(n.render_id),
                            secretRequestAwaiting: l ? er : void 0,
                            secretRequestStatus: es.get(n.render_id),
                            isNewest: l,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === Q ? d : void 0,
                            onRestoreVersion: m,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                J
                    ? ea.map((e) =>
                          (0, i.jsx)(
                              oj,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(cH, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(op.K, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != er && J
                    ? (0, i.jsx)(oj, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(cH, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, i.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ej.intl.string(eb.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                J ? (0, i.jsx)(oY, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var du = n(731084),
    dc = n(336288),
    dd = n(187447);
function df(e) {
    let { activity: t, id: n } = e,
        l = (0, nG.j)(),
        { text: r, revealing: s } = cA(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: dd.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(nO.Ch, {
                ref: u,
                onScroll: f,
                className: dd.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(up.PT, dd.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: aM.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dm = n(53659);
function dh(e) {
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
        [v, b] = a.useState(null),
        j = (0, du.xu)({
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
        w = j === du.kx["0"],
        [k, A] = a.useState(m ?? y),
        C = (0, nG.j)();
    (l || (0, du.E4)(y, k) || (!C && !w)) && k !== y && A(y);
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
        ((E.current = w), !w && (0, du.E8)(N.current) && A(S.current));
    }, [w]),
        a.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, du.E8)(N.current) ? _.current + 1 : 0), A((0, du.Ov)(_.current)))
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
        R = t?.session ?? null,
        P = M && null != R && v === R,
        T = a.useCallback(() => {
            M && null != R && b((e) => (e === R ? null : R));
        }, [M, R]),
        L = a.useCallback(() => b(null), []);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: P,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(df, { id: p, activity: t }),
        children: () =>
            (0, i.jsxs)(tt.D, {
                innerRef: g,
                className: o()(dm.hF, M && dm.Xd),
                "aria-label": ej.intl.string(
                    r
                        ? eb.default.qqlUiW
                        : j === eb.default.j8tmjK
                          ? eb.default.j8tmjK
                          : w
                            ? du.kx["0"]
                            : eb.default["Uuj/gh"],
                ),
                "aria-expanded": P,
                "aria-describedby": P ? p : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": ej.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dm.bl,
                        children: (0, i.jsx)(dc.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dm.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: C
                            ? (0, i.jsx)(ub.o, {
                                  ref: I,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dm.yE,
                              })
                            : (0, i.jsx)(x.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dm.yE,
                                  children: k,
                              }),
                    }),
                ],
            }),
    });
}
let dg = { second: 1e3, minute: 6e4 };
function dp(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dg[t];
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
var dx = n(719374);
function dv(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = dp(t);
    return (0, i.jsx)(x.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: dx.$,
        "data-conjure-turn-timer": !0,
        children: (0, ix.C7)(l),
    });
}
function db(e) {
    let { startedAt: t } = e,
        n = dp(t, "minute");
    return (0, i.jsx)(nX.A, { role: "timer", children: (0, ix.Us)(n) });
}
var dj = n(885574),
    dy = n(242779),
    dw = n(436804);
function dk(e) {
    return e.toLocaleString();
}
function dA(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: dw.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: dw.mf,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dk((0, dy.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(x.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dk(n.input_tokens),
                    " in \xb7 ",
                    dk(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dk(n.cache_creation_input_tokens)} cache write \xb7 ${dk(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dC(e) {
    let { project: t } = e,
        n = (0, dy.wU)(t.compaction),
        l = (0, dy.wU)(t.classifier),
        r = (0, dy.wU)(t.image),
        a = (0, dy.wV)(t.orchestrator, t.codegen),
        s = (0, dy.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: dw.si,
        role: "dialog",
        "aria-label": ej.intl.string(eb.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: dw.Q$,
                children: (0, i.jsxs)("div", {
                    className: dw.mf,
                    children: [
                        (0, i.jsxs)(x.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dk((0, dy.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(x.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dA, { label: ej.intl.string(eb.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dA, { label: ej.intl.string(eb.default.ANCEo3), usage: n }),
            (0, i.jsx)(dA, { label: ej.intl.string(eb.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dA, { label: ej.intl.string(eb.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: dw.mf,
                children: [
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ej.intl.string(eb.default["8OUg09"]),
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dy.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dy.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dS(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dC, { project: t }),
        children: (e) =>
            (0, i.jsx)(tt.D, {
                innerRef: n,
                className: dw.Y$,
                "aria-label": ej.intl.string(eb.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dj.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dI = n(990250);
function dN(e) {
    let { queued: t } = e,
        n = ej.intl.string(eb.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dI.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dI.wx,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(nO.Ch, {
                className: dI.XG,
                children: (0, i.jsx)("ul", {
                    className: dI.p_,
                    children: t.map((e) => (0, i.jsx)(dE, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function dE(e) {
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
              className: dI.AS,
              children: (0, i.jsx)(x.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dI.AS,
              children: [
                  (0, i.jsx)(x.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dI.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(lT.Q, {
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
function d_(e) {
    let { queued: t, className: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dN, { queued: t }),
        children: (e) =>
            (0, i.jsx)(tt.D, {
                innerRef: l,
                className: n,
                "data-testid": "conjure-queued-pill",
                ...e,
                children: (0, i.jsx)(x.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-muted",
                    children: ej.intl.formatToPlainString(eb.default.REnNUn, { count: t.length }),
                }),
            }),
    });
}
var dM = n(997421);
function dR(e) {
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
        v = (0, eE.Zv)(t),
        b = (0, c.bG)([tO.A], () => tO.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, du.E8)(e) || e === ej.intl.string(eb.default.mKK6wB) || e === ej.intl.string(eb.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, du.uc)(h),
        A = null != s,
        C = s ?? (n ? l : void 0),
        S = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: dM.jf,
        children: [
            (0, i.jsxs)("div", {
                className: dM.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || u || v || b
                        ? (0, i.jsx)(dh, {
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
                    null != C ? (0, i.jsx)(dv, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(db, { startedAt: C }) : null,
            0 === p.length ? null : (0, i.jsx)(d_, { queued: p, className: o()(dM.BP, dM.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: dM.BP,
                      children: [
                          (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": k.aria,
                              children: k.text,
                          }),
                          (0, i.jsx)(dS, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ej.intl.formatToPlainString(eb.default["tCo+ZM"], { status: (0, du.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: dM.XF,
                      children: (0, du.Db)(g),
                  }),
        ],
    });
}
var dP = n(698638),
    dT = n(608711);
let dL = [ej.intl.string(eb.default["9w+Chc"]), ej.intl.string(eb.default.WAvmdq), ej.intl.string(eb.default.SKsrzl)];
function d$(e) {
    let t,
        n,
        {
            projectId: l,
            restoreState: r,
            onRestoreVersion: s,
            onImportProject: u,
            escapeScopeRef: o,
            visible: m = !0,
        } = e,
        h = (0, c.bG)([rG.A], () => rG.A.getMessages(l), [l]),
        g = (0, c.bG)([eA.Ay], () => eA.Ay.getConnState(l), [l]),
        p = (0, c.bG)([rG.A], () => rG.A.getProjectUsage(l), [l]),
        v = (0, c.bG)([rG.A], () => rG.A.getThinkingActivity(l), [l]),
        b = (0, c.bG)([rG.A], () => rG.A.isCompacting(l), [l]),
        j = (0, c.bG)([rG.A], () => rG.A.isSaving(l), [l]),
        y = (0, c.bG)([rN.A], () => rN.A.getModelSettings(l), [l]),
        w = a.useRef(null),
        k = a.useRef(null),
        A = a.useRef(null),
        S = a.useRef(null),
        {
            stickToBottomRef: I,
            pinned: E,
            atBottom: _,
            unpin: M,
            releasePinHold: R,
            showsLatest: P,
            showsLatestRef: T,
            handleShowsLatestChange: L,
            updatePin: $,
        } = (function (e) {
            let t = a.useRef(!0),
                [n, l] = a.useState(!0),
                [r, i] = a.useState(!0),
                s = a.useRef(!1),
                u = a.useCallback(() => {
                    ((s.current = !0), (t.current = !1), l(!1));
                }, []),
                o = a.useCallback(() => {
                    s.current = !1;
                }, []),
                [c, d] = a.useState(!0),
                f = a.useRef(!0),
                m = a.useCallback((e) => {
                    ((f.current = e), d(e));
                }, []);
            a.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of di) t.addEventListener(e, o, { passive: !0 });
                    return () => {
                        for (let e of di) t.removeEventListener(e, o);
                    };
                }
            }, [e, o]);
            let h = a.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getDistanceFromBottom(),
                    a = !s.current && r < 32 && f.current;
                t.current = a;
                let u = r > 1 || !f.current;
                (i((e) => (!u === e ? e : !u)), l((e) => (e === a ? e : a)));
            }, [e]);
            return {
                stickToBottomRef: t,
                pinned: n,
                atBottom: r,
                unpin: u,
                releasePinHold: o,
                showsLatest: c,
                showsLatestRef: f,
                handleShowsLatestChange: m,
                updatePin: h,
            };
        })(k),
        D = a.useCallback(() => {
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
        O = a.useCallback(() => {
            ($(), A.current?.handleScroll());
            let e = S.current;
            null != e && (e.position = I.current ? null : (A.current?.snapshot() ?? null));
        }, [$, I]),
        F = a.useContext(eO.A) === l;
    a.useLayoutEffect(() => {
        if (!F) return;
        let e = { position: eF.A.getProjectView(l).chatScroll };
        return ((S.current = e), () => (0, eq.g7)(l, { chatScroll: e.position }));
    }, [F, l]);
    let G = a.useRef(!F);
    (a.useLayoutEffect(() => {
        if (G.current || !(0, nz.i_)(h)) return;
        G.current = !0;
        let e = eF.A.getProjectView(l).chatScroll;
        null != e && A.current?.restore(e) !== !0 && null != S.current && (S.current.position = null);
    }, [h, l]),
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
                    r && (I.current ? k.current?.scrollToBottom() : A.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [I]),
        a.useEffect(() => {
            (0, eA.ensureConnection)(l);
        }, [l]),
        (0, il.E1)(l, (0, nG.j)()));
    let U = z(l),
        B = (function (e) {
            let t = (0, tM.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([l5.A], () => (null == n ? null : (l5.A.getGuild(n)?.name ?? null))),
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
        K = (function (e) {
            let t = (0, c.bG)([r6.A], () => r6.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : r8.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = r7.A.getSubmitRequestURL();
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
        W =
            ((t = (0, c.bG)([rD.A], () => rD.A.getFailure(l))),
            (n = a.useCallback(() => (0, rO.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: ej.intl.format(eb.default.Up6Ssw, { reason: t }),
                      retry: { text: ej.intl.string(eb.default["ywA+ET"]), onClick: n },
                  }),
        H = (0, c.bG)([rD.A], () => rD.A.getSetupStartedAt(l), [l]),
        V = a.useCallback(
            (e, t) => {
                (0, eA.dv)(l, e, t);
            },
            [l],
        ),
        X = a.useCallback(
            (e, t, n) => {
                let r = n ?? V;
                0 === U.annotations.length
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
                                      i.push(`${t + 1}. ${N(e.target)}`),
                                      i.push(
                                          `   Feedback: ${(n = e.comment.trim()).length <= 1e3 ? n : `${n.slice(0, 1e3)}\u{2026}`}`,
                                      ));
                              });
                              let a = n.trim();
                              return ("" !== a && (i.push(""), i.push(`Note for the whole batch: ${a}`)), i.join("\n"));
                          })({ annotations: U.annotations, metaComment: e, context: U.context }),
                          t,
                      ),
                      q(l));
            },
            [U, V, l],
        ),
        Y = a.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of ll)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eA.re)(e, l.nonce),
                        (function (e) {
                            let t = ll.get(e);
                            (ll.delete(e), li(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                rG.A.isThinking(l)) &&
                (0, eA.fu)(l);
        }, [l]),
        Z = a.useCallback((e) => (0, ls.RQ)(l, e.implementation_prompt), [l]),
        J = a.useCallback((e) => (0, ls.RQ)(l, e), [l]),
        [Q, ee] = (function (e) {
            let [t, n] = a.useState(() => ii(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? ii(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        et = a.useCallback(() => V(ej.intl.string(eb.default["t5CN3+"])), [V]),
        en = a.useCallback((e, t, n) => (0, ls.RQ)(l, e, { clarificationAnswers: t, attachments: n }), [l]),
        el = a.useCallback((e) => (0, rE.X)(l, e), [l]),
        er = a.useCallback((e) => (0, t2.vX)(l, e), [l]),
        ei = a.useCallback((e) => (0, t5.gn)(l, "chat", Array.from(e), er), [l, er]),
        ea = a.useCallback(() => (0, ls.RQ)(l, ej.intl.string(eb.default.Zc7gML)), [l]),
        es = r?.status === "restoring",
        eu = "open" === g && !es,
        eo = h[h.length - 1],
        ec = null != eo && "assistant" === eo.role && null != eo.proposal,
        [ed, ef] = a.useState(null),
        em = a.useMemo(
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
                })(h),
            [h],
        ),
        eh = null != em && em.id !== ed ? em : null,
        eg = a.useCallback(() => {
            null != eh && ef(eh.id);
        }, [eh]),
        [ex, ev] = a.useState(null),
        ey = (function (e) {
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
        ew = eo?.appBuildRequest != null && (0, nz.BL)(eo) && eo.appBuildRequest.id !== ex ? eo.appBuildRequest : null,
        ek = ey.request ?? (null == eh ? ew : null),
        eC = null == ey.request ? eh : null,
        eS = null != ek && ek === ey.request,
        { close: eI, sent: eN } = ey,
        eE = ey.request?.id,
        e_ = a.useCallback(() => {
            eS ? eI() : null != ek && ev(ek.id);
        }, [ek, eS, eI]),
        eM = a.useCallback(
            (e) => {
                (null != eE && eN(eE),
                    (0, ep.P0)({
                        text: ej.intl.formatToPlainString(eb.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eE, eN],
        ),
        eR = (function (e, t) {
            let n = (0, c.bG)([rF.A], () => rF.A.getSettings(e), [e]),
                l = rX(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : r2;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nz.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, rq.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = rY(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: rJ(e.id, t, l),
                                              superseded: rZ(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = r1(i, t);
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
        })(l, h),
        [eP, eT] = a.useState(null),
        eL = eC?.id ?? ek?.id,
        e$ = null != eh || null != ek;
    a.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = eP?.firstElementChild;
        if (null == eP || null == e || !(0, t0.vq)(t, HTMLElement) || null == eL) return;
        function n() {
            I.current && k.current?.scrollToBottom();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eP.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eP, eL, k, I]);
    let eD = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([rG.A], () => rG.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([rG.A], () => rG.A.isHistoryUnavailable(l), [l]),
            connState: g,
        }),
        eG = !(0, nz.i_)(h),
        eU = "loading" === eD && eG,
        ez = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dL[e % dL.length];
        }, [l]),
        eB = ec ? ej.intl.string(eb.default.Zc7gML) : "greeting" === eD && eG ? ez : null,
        eK = a.useMemo(() => {
            for (let e = h.length - 1; e >= 0; e--) {
                let t = h[e];
                if ("assistant" === t.role && !(0, nz.BL)(t)) return t;
            }
        }, [h]),
        eW = null != eK,
        eH = (0, r_.XY)(l, m, eW, Q),
        eV = a.useMemo(() => h.filter((e) => "user" === e.role && "queued" === e.disposition), [h]),
        eX = null != eK ? (0, r9.S)(eK) : void 0,
        eY = ec && eu ? ea : void 0,
        eZ = a.useCallback(() => (0, ls.RQ)(l, ej.intl.string(eb.default.EMgIuY)), [l]),
        [eJ, eQ] = a.useState(null),
        [e0, e1] = a.useState(eW);
    (e0 !== eW && (e1(eW), eW || eQ(null)),
        a.useEffect(() => {
            if (!eW) return;
            let e = k.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? eQ(null)
                        : eQ(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [eW, eK?.steps, P]));
    let e2 = P ? eJ : "bottom",
        e3 = a.useMemo(() => (null != eK ? (0, nK.b9)(eK.steps) : ""), [eK]),
        e4 = a.useMemo(() => (null != eK ? ((0, nU.lt)(eK.steps) ?? eK.todos) : void 0), [eK]),
        e5 = eK?.provisionalTodo,
        e7 = null != eK && nB(eK),
        e6 = a.useMemo(() => {
            var e;
            return null != eK ? ((e = eK.steps), iw((0, nU.Jf)(e, !0).tasks)) : void 0;
        }, [eK]);
    return (0, i.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: dT.TE,
        children: [
            eu
                ? (0, i.jsx)(nF.A, {
                      title: ej.intl.string(eb.default.gy7byi),
                      description: ej.intl.string(eb.default["dkv/WO"]),
                      icons: dP.ir,
                      onDrop: ei,
                  })
                : null,
            (0, i.jsx)(ln, {
                onJumpToActivity: D,
                line: e3,
                placement: eW && "top" === e2 ? "top" : null,
                todos: e4,
                todosLive: e7,
                provisionalTodo: e5,
                agents: e6,
            }),
            (0, i.jsxs)("div", {
                className: dT.JX,
                children: [
                    (0, i.jsx)(nO.Ch, {
                        ref: k,
                        onScroll: O,
                        scrollbarGutter: eU ? "both-edges" : "stable",
                        className: _ ? dT.N$ : `${dT.N$} ${dT.hB}`,
                        children: (0, i.jsx)(ie.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(ds, {
                                projectId: l,
                                messages: h,
                                emptyState: eD,
                                liveClarificationId: eC?.id,
                                onPickIdea: eu ? Z : void 0,
                                onAskForIdeas: eu ? et : void 0,
                                draftHasText: Q,
                                onApprovePlan: eu ? eZ : void 0,
                                onRestoreVersion: es || eW ? void 0 : s,
                                onCardReply: eu ? J : void 0,
                                scrollerRef: k,
                                stickToBottomRef: I,
                                pinned: E,
                                onUnpin: M,
                                handleRef: A,
                                onShowsLatestChange: L,
                            }),
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: dT.NJ,
                        children: (0, i.jsx)(dR, {
                            projectId: l,
                            thinking: eW,
                            turnStartedAt: eX,
                            restoring: es,
                            remixStartedAt: H,
                            recalling: eU,
                            thinkingActivity: v,
                            compacting: b,
                            saving: j,
                            projectUsage: p,
                            connState: g,
                            queued: eV,
                        }),
                    }),
                    null == eC
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eT,
                              className: dT.B5,
                              children: (0, i.jsx)(
                                  rI,
                                  { projectId: l, clarification: eC, onSubmit: eu ? en : void 0, onDismiss: eg },
                                  eC.id,
                              ),
                          }),
                    null == ek
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eT,
                              className: dT.B5,
                              children: (0, i.jsx)(
                                  lg,
                                  { projectId: l, request: ek, canSend: eu, onDismiss: e_, onSent: eS ? eM : void 0 },
                                  ek.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dT.Jx,
                children: [
                    (0, i.jsx)(ln, {
                        onJumpToActivity: D,
                        line: e3,
                        placement: eW && "bottom" === e2 ? "bottom" : null,
                        todos: e4,
                        todosLive: e7,
                        provisionalTodo: e5,
                        agents: e6,
                    }),
                    0 === U.annotations.length
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dT.g0,
                              "data-testid": "conjure-design-pending",
                              children: [
                                  (0, i.jsx)(x.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: ej.intl.formatToPlainString(eb.default["7b49dS"], {
                                          count: U.annotations.length,
                                      }),
                                  }),
                                  (0, i.jsx)(x.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: ej.intl.string(eb.default["5zG+CR"]),
                                  }),
                                  (0, i.jsx)(f.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: ej.intl.string(eb.default["/zOv9+"]),
                                      onClick: () => q(l),
                                  }),
                              ],
                          }),
                    null == eH ? null : (0, i.jsx)(r$, { pending: eH }, eH.publishTurnId),
                    null == W
                        ? null
                        : (0, i.jsx)("div", {
                              className: dT.qB,
                              children: (0, i.jsx)(nq.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: W.message,
                                  action: W.retry,
                              }),
                          }),
                    null == B
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dT.Db,
                              children: [
                                  (0, i.jsx)(nq.w, { type: "warning", role: "status", message: B.message }),
                                  (0, i.jsx)("div", {
                                      className: dT.jU,
                                      children: (0, i.jsx)(d.m, {
                                          text: ej.intl.string(ej.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(ti.K, {
                                              "aria-label": ej.intl.string(ej.t.WAI6xu),
                                              icon: tT.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: B.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == K
                        ? null
                        : (0, i.jsx)("div", {
                              className: dT.qB,
                              children: (0, i.jsx)(nq.w, {
                                  type: K.blocked ? "critical" : "warning",
                                  role: K.blocked ? "alert" : "status",
                                  message: K.message,
                              }),
                          }),
                    null == eR.ask ? null : (0, i.jsx)(r5, { projectId: l, ask: eR.ask, onDismiss: eR.dismiss }),
                    (0, i.jsx)(oc, {
                        projectId: l,
                        escapeScopeRef: o,
                        canSend: eu,
                        running: eW,
                        restoring: es,
                        onSend: X,
                        hasPendingContext: U.annotations.length > 0,
                        onInterrupt: eu ? Y : void 0,
                        onUploadFile: er,
                        onImport: u,
                        onSendToOtherProjects: e$ ? void 0 : ey.open,
                        onApprove: eY,
                        suggestion: eB,
                        questionOpen: e$,
                        secretPending: eR.ask?.form.kind === "keys",
                        modelSettings: y,
                        onModelSettingsChange: el,
                        onDraftHasTextChange: ee,
                        aiPaused: K?.blocked === !0,
                        visible: m,
                    }),
                ],
            }),
        ],
    });
}
var dD = n(761508),
    dO = n(209695),
    dq = n(207438),
    dF = n(683438),
    dG = n(564218),
    dU = n(488412),
    dz = n(667931);
function dB(e, t) {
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
var dK = n(36986),
    dW = n(311540),
    dH = n(747653),
    dV = n(234096);
function dX(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var dY = n(296032),
    dZ = n(872892);
let dJ = { running: dZ.Vf, ok: dZ.mo, error: dZ.Sr };
function dQ(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${dZ.Om} ${dJ[t]}`, role: "img", "aria-label": dU.Pv[t] });
}
function d0(e, t) {
    (0, eP.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function d1(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(tt.D, {
        className: dZ.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: dZ.sU,
                children: [
                    (0, i.jsx)(dQ, { status: (0, dz.lQ)(t) }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: dZ._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, dU.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(x.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, dU.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function d2(e) {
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
            (0, dG.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tr.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tn.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tl.rX, {
                    children: (0, i.jsx)(tl.Dr, {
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
            return (0, i.jsx)(ti.K, {
                ...e,
                buttonRef: l,
                icon: aX.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function d3(e) {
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
            ((t = (0, c.yK)([cY.A], () => cY.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [tS.Ay],
                () => {
                    let e = tS.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([dH.A], () => dH.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, dV.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => dB(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        dB(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(dX(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(dX(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, dW.J)(dK.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return p.isEmpty
        ? (0, i.jsxs)("div", {
              className: dZ.Ie,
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
              className: dZ.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: dZ.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: dZ.fH,
                              children: (0, i.jsx)(dF.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(d2, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(nO.Ch, {
                      className: dZ.XG,
                      children: [
                          (0, i.jsx)(dY.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, i.jsx)(x.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: dZ.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(d1, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, eP.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            d0(e, t.trace.id);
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
function d4(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function d5(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function d7(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function d6(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function d8(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function d9(e) {
    return ej.intl.string("preview" === e ? eb.default["2yLYlG"] : eb.default.eiAi57);
}
let fe = ["all", "preview", "stable", "web"];
function ft(e) {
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
function fn(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ej.intl.formatToPlainString(eb.default["XO/bN4"], {
              p50: d4(e.memory_p50_bytes ?? 0),
              p999: d4(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let fl = {
    db: () => eb.default["7l+DFG"],
    db_preview: () => eb.default.FAuffi,
    runtime: () => eb.default["Gkl+ab"],
    runtime_preview: () => eb.default.ynpJzv,
    bot: () => eb.default["5/i0cj"],
    bot_preview: () => eb.default.m2jsnw,
};
var fr = n(911608),
    fi = n(177427);
function fa(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fi.KE,
        children: [
            (0, i.jsx)("div", {
                className: fi.IQ,
                children:
                    "loading" === n
                        ? (0, i.jsx)(v.y, { type: v.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: ej.intl.string(eb.default.ZVByPX),
                            })
                          : null != t
                            ? (0, i.jsx)(x.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: ej.intl.formatToPlainString(eb.default.INVO50, { time: d6(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(f.$, { variant: "secondary", size: "sm", text: ej.intl.string(eb.default.oKEgiu), onClick: l }),
        ],
    });
}
function fs(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: fi.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(x.E, { variant: "body-xs/semibold", color: "text-muted", className: fi.Gf, children: t }),
            n,
        ],
    });
}
function fu(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: fi.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fi.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: fi.kS,
                        children: [a, (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: fi.kS,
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
function fo(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: fi.N8,
        children: [
            (0, i.jsxs)("div", {
                className: fi.x7,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(fr.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? fi.dh : void 0,
            }),
        ],
    });
}
function fc(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(fu, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: ej.intl.string(eb.default.E5hKVi),
            hint: ft(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(fu, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: "\u2014",
            hint: ej.intl.string(eb.default.AGvoMJ),
        });
    let l = fn(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fu, { label: ej.intl.string(eb.default["H/X+FI"]), value: d5(n.cpu_ms) }),
            null != l && (0, i.jsx)(fu, { label: ej.intl.string(eb.default.lmFmMO), value: l }),
        ],
    });
}
function fd(e) {
    let { analytics: t } = e,
        n = ej.intl.string(eb.default.LoZwWn);
    if ("ok" !== t.status)
        return (0, i.jsx)(fs, {
            title: n,
            children: (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: ft(t) }),
        });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? fl[t] : null) ? ej.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(fs, {
        title: n,
        children:
            0 === l.length
                ? (0, i.jsx)(x.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: ej.intl.string(eb.default.AGvoMJ),
                  })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, i.jsx)(
                          fu,
                          {
                              label: n,
                              value: ej.intl.formatToPlainString(eb.default["w/2voO"], { cpu: d5(t.cpu_ms) }),
                              hint: fn(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
var ff = n(678708),
    fm = n(414499),
    fh = n(714800),
    fg = n(81466),
    fp = n(424383),
    fx = n(816943),
    fv = n(268791),
    fb = n(514042),
    fj = n(738188),
    fy = n(872351),
    fw = n(708988),
    fk = n(150934),
    fA = n(417270);
let fC = "Restart Agent",
    fS = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fI(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fN(e, t) {
    return { label: e, value: null != t && "" !== t ? d6(t) : "Unknown", icon: "calendar" };
}
function fE(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function f_(e, t, n, l) {
    let [r, i] = fS[n.status];
    return { label: e, value: `${fE(n.bytes)} of ${fE(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fM(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = d6(e.at);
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
let fR = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fP(e) {
    let t = `container ${fI(e.local)} \xb7 remote ${fI(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fR[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${d7(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${d7(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${d7(n)} Ahead, ${d7(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fT = ["main", "wip"];
var fL = n(400154);
let f$ = {
        checkout: ff.FolderIcon,
        edit: lP.PencilIcon,
        remote: fm.CloudIcon,
        commits: fh.ListNumberedIcon,
        calendar: fg.CalendarIcon,
        save: fp.SaveIcon,
        objects: s7.ServerIcon,
        download: fx.CloudDownloadIcon,
        size: fv.SpeedometerIcon,
        file: fb.FileIcon,
    },
    fD = {
        ok: [ua.CircleCheckIcon, nu.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fj.WarningIcon, nu.A.colors.ICON_FEEDBACK_WARNING],
        error: [uN.CircleXIcon, nu.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fy.ArrowSmallUpIcon, nu.A.colors.ICON_MUTED],
        behind: [fw.ArrowSmallDownIcon, nu.A.colors.ICON_MUTED],
    };
function fO(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([cY.A], () => cY.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, dq.DK)(t), [t]),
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
                    `Updated ${d6(r)}`,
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
    return (0, i.jsxs)(fs, {
        title: "Git",
        children: [
            (0, i.jsx)("div", {
                className: fL.Lj,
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
                    if (!e.running || null != e.localError) return [fM(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fM(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : d7(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fT.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fP))
                        : l.push(
                              { label: "Main", value: fI(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fI(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? d7(e.commits) : "Unknown", icon: "commits" },
                            fN("Oldest Commit", e.oldest),
                            fN("Newest Commit", e.newest),
                            fM(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${d7(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${d7(t.loose)} loose (${d4(t.looseBytes)}) \xb7 ${d7(t.packed)} packed in ${n} (${d4(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${d7(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${d7(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                f_(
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
                                  f_("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = f$[r],
                        [u, o] = null != a ? fD[a] : [null, void 0];
                    return (0, i.jsx)(
                        fu,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: nu.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fq(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([cY.A], () => cY.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, dq.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = cY.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, dq.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                cl.h.dispatch({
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
            let u = a.useCallback(() => (0, dq.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fC,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, eg.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fL.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fL.nM,
                children: [
                    (0, i.jsx)(fk.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(f.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fA.RetryIcon,
                        text: fC,
                        loading: l,
                        disabled: l,
                        onClick: d,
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
                            return `Restarted \xb7 new instance since ${d6(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${d6(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function fF(e, t) {
    return (0, i.jsx)(fu, {
        label: e,
        value: ej.intl.formatToPlainString(eb.default.yHJxuP, { count: d7((0, dy.aM)(t)) }),
        hint: `${d7(t.input_tokens)} in \xb7 ${d7(t.output_tokens)} out \xb7 ${d7(t.cache_read_input_tokens)} cache read`,
    });
}
function fG(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        o,
        d,
        m,
        h,
        { projectId: g, status: p, fetchState: v, onRefresh: b } = e,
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
        } = ((t = (0, c.bG)([cY.A], () => cY.A.getLastTurnUsage(g), [g])),
        (n = (0, c.bG)([cY.A], () => cY.A.getLastCompaction(g), [g])),
        (l = (0, c.bG)([cY.A], () => cY.A.getLastCompactionDecline(g), [g])),
        (r = (0, c.bG)([cY.A], () => cY.A.getForceCompactionState(g), [g])),
        (s = (0, c.bG)([cY.A], () => cY.A.getSandboxRestartState(g), [g])),
        (u = (0, c.bG)([rG.A], () => rG.A.isThinking(g), [g])),
        (o = a.useCallback(() => (0, dq.Lj)(g), [g])),
        (d = a.useCallback(() => (0, dq.Lj)(g, !0), [g])),
        (m = a.useCallback(() => (0, dq.bq)(g), [g])),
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
            handleRestartWorkspace: m,
            lifetime: p?.agent?.lifetime ?? null,
            limits: h,
            session: p?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? h?.context_window_tokens ?? null,
        });
    return (0, i.jsxs)("div", {
        className: fL.Mf,
        children: [
            (0, i.jsx)(fa, { generatedAt: p?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, i.jsx)(fs, {
                title: ej.intl.string(eb.default.JghNal),
                children:
                    null == E
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.s0U5Fv),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fu, {
                                      label: ej.intl.string(eb.default["9nqym2"]),
                                      value: d7((0, dy.a7)(E.cost_usd)),
                                      hint: ej.intl.formatToPlainString(eb.default.NCdUIh, { count: d7(E.turns) }),
                                  }),
                                  fF(ej.intl.string(eb.default.xtxP0e), E.orchestrator),
                                  fF(ej.intl.string(eb.default["9Sj3SX"]), E.codegen),
                                  fF(ej.intl.string(eb.default.ANCEo3), (0, dy.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(fu, {
                                          label: ej.intl.string(eb.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${d7(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(fs, {
                title: ej.intl.string(eb.default.dZHPE5),
                children:
                    null == j
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.DfVjal),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  fF(ej.intl.string(eb.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(fu, {
                                      label: ej.intl.string(eb.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dy.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(fs, {
                title: ej.intl.string(eb.default.NbRk9a),
                children: [
                    null != y && null != R
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(fo, {
                                      label: ej.intl.string(eb.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: R,
                                      formatValue: d7,
                                  }),
                                  (0, i.jsx)(fu, {
                                      label: ej.intl.string(eb.default.mRbSns),
                                      value: `${d7(y.tokensBefore)} \u{2192} ${d7(y.tokensAfter)}`,
                                      hint: ej.intl.formatToPlainString(eb.default.Vq3skS, {
                                          count: d7(y.retainedMessages),
                                          time: d6(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != R
                                      ? ej.intl.formatToPlainString(eb.default.GMLCNv, { ceiling: d7(R) })
                                      : ej.intl.string(eb.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(fu, {
                            label: ej.intl.string(eb.default["4BX5KK"]),
                            value: `${d7(w.projected)} / ${d7(w.threshold)}`,
                            critical: !0,
                            hint: ej.intl.formatToPlainString(eb.default["6ngCax"], { time: d6(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fL.Lj,
                        children: [
                            (0, i.jsx)(f.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ej.intl.string(eb.default["1EiJeb"]),
                                disabled: "pending" === k,
                                onClick: S,
                            }),
                            (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof k && "compacted" !== k.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return ej.intl.string(eb.default.wox6Ev);
                                    if ("pending" === e) return ej.intl.string(eb.default.OcPHQ1);
                                    let t = d6(e.observedAt);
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
                                        (0, i.jsx)(f.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: ej.intl.string(eb.default.ZxG2AI),
                                            onClick: I,
                                        }),
                                        (0, i.jsx)(x.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ej.intl.string(eb.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: fL.Lj,
                        children: [
                            (0, i.jsx)(f.$, {
                                variant: "secondary",
                                size: "sm",
                                text: ej.intl.string(eb.default["5qCjBu"]),
                                loading: "pending" === A,
                                disabled: "pending" === A || C,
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
                                    if ("idle" === e) return ej.intl.string(eb.default.mlok8D);
                                    if ("pending" === e) return ej.intl.string(eb.default["1ugSyK"]);
                                    let t = d6(e.observedAt);
                                    return ej.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eb.default["76mfqO"] : eb.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(fq, { projectId: g }),
                ],
            }),
            (0, i.jsx)(fO, { projectId: g }),
            (null != M || p?.analytics != null) &&
                (0, i.jsxs)(fs, {
                    title: ej.intl.string(eb.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(fu, {
                                        label: ej.intl.string(eb.default.CLXHAs),
                                        value: d6(M.instance_since),
                                        hint: ej.intl.string(eb.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(fu, {
                                        label: ej.intl.string(eb.default["8V8e1Z"]),
                                        value: d7(M.sockets),
                                    }),
                                    (0, i.jsx)(fu, {
                                        label: ej.intl.string(eb.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ej.intl.string(eb.default.Wv025I)
                                            : ej.intl.string(eb.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(fu, {
                                            label: ej.intl.string(eb.default["3oUYnv"]),
                                            value: d7(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, i.jsx)(fc, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(fs, {
                    title: ej.intl.string(eb.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(fu, {
                            label: ej.intl.string(eb.default.IlDBN3),
                            value: d7(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(fu, {
                            label: ej.intl.string(eb.default["ZdzKR+"]),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: d7(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(fu, {
                            label: ej.intl.string(eb.default.cIhN2W),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: d7(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(fu, {
                            label: ej.intl.string(eb.default["+fOn/q"]),
                            value: d7(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(fu, { label: ej.intl.string(eb.default.kIHga0), value: d7(_.max_build_attempts) }),
                        (0, i.jsx)(fu, { label: ej.intl.string(eb.default.Iw03yW), value: d7(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var fU = n(237528),
    fz = n(629584),
    fB = n(697361),
    fK = n(531893);
function fW(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: fK.ut,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ej.intl.string(eb.default.h1SE6R),
              }),
          });
}
function fH(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: fK.qf,
              children: [
                  (0, i.jsx)(x.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: ej.intl.string(eb.default.h1SE6R),
                  }),
                  (0, i.jsx)(x.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ej.intl.string(eb.default["8SErdg"]),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: fK.qf,
              children: [
                  (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function fV(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: fK.ps,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default.V7Ri8H),
              }),
          })
        : null;
}
var fX = n(109079);
let fY = a.memo(function (e) {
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
        className: fX.vK,
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: fX.Mt,
                selectable: !0,
                children: (0, fB.R)(n.ts) ?? n.ts,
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
                className: fX.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: fX.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: fX.Cq, children: (0, i.jsx)(fU.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: fX.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(fU.v, {
                                text: ej.intl.string(eb.default.TrC9c8),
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
                                  (0, i.jsxs)(tt.D, {
                                      className: fX.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ej.intl.string(eb.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(nY.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(nZ.ChevronSmallRightIcon, {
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
                                      (0, i.jsx)(x.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: fX.dF,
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
function fZ(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([dO.A], () => dO.A.getLogs(t), [t]),
        l = (0, c.bG)([dO.A], () => dO.A.getHistoryState(t, "logs")),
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
                fe.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return d9(e);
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
        className: fX.$F,
        children: [
            (0, i.jsxs)("div", {
                className: fX.y4,
                children: [
                    (0, i.jsx)(fz.I, {
                        look: "pill",
                        "aria-label": ej.intl.string(eb.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: fX.KT,
                        children: (0, i.jsx)(dF.I, {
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
            n.length > 0 && (0, i.jsx)(fW, { state: l }),
            (0, i.jsxs)(nO.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: fX.sx,
                children: [
                    (0, i.jsx)(fV, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(fH, {
                              state: l,
                              emptyTitle: ej.intl.string(eb.default.S7qlPG),
                              emptyBody: ej.intl.string(eb.default.nD0S9z),
                          })
                        : 0 === d.length
                          ? (0, i.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: ej.intl.string(eb.default["4SIdrX"]),
                            })
                          : d.map((e) => (0, i.jsx)(fY, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
function fJ(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(fs, {
            title: t,
            children:
                s.length > 0
                    ? s
                    : (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: ej.intl.string(eb.default.umcjif),
                      }),
        })
    );
}
function fQ(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(fu, {
                      label: ej.intl.formatToPlainString(eb.default["01ZMS4"], { env: d9(n) }),
                      value: ((t = l.connected), ej.intl.string(t ? eb.default.Wv025I : eb.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(fu, {
                      label: ej.intl.string(eb.default["z1dh+F"]),
                      value: d7(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${d6(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(fu, { label: ej.intl.string(eb.default.Iz5GnJ), value: d7(l.guild_count) }),
                  (0, i.jsx)(fu, {
                      label: ej.intl.string(eb.default["7UqtNv"]),
                      value: d7(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ej.intl.formatToPlainString(eb.default.MasSly, {
                                    code: l.last_close_code,
                                    time: d6(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0 &&
                      (0, i.jsx)(fu, {
                          label: ej.intl.string(eb.default["x3+JXJ"]),
                          value: d7(l.dispatch_errors),
                          critical: !0,
                      }),
              ],
          })
        : (0, i.jsx)(fu, { label: d9(n), value: ej.intl.string(eb.default.lTHQss) });
}
function f0(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(fu, {
        label: d9(t),
        value: ej.intl.formatToPlainString(eb.default["Xq+wHT"], {
            requests: d7(n.requests),
            failures: d7(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ej.intl.formatToPlainString(eb.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: d6(n.last_failure.at),
                  })
                : ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: d6(n.since) }),
    });
}
function f1(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(fu, {
                label: ej.intl.formatToPlainString(eb.default["92gVTm"], { env: d9(t) }),
                value: d7(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    fu,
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
                                  ? ej.intl.formatToPlainString(eb.default.wxAWNv, { time: d6(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function f2(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(fu, {
        label: d9(t),
        value: ej.intl.formatToPlainString(eb.default.suAOj9, { calls: d7(n.calls), errors: d7(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function f3(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(fs, {
            title: t,
            children: (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: ej.intl.string(eb.default["Noami/"]),
            }),
        });
    let r = n.cpu_ms_total / n.requests,
        a = n.cpu_ms_total > 0;
    return (0, i.jsxs)(fs, {
        title: t,
        children: [
            (0, i.jsx)(fu, {
                label: ej.intl.string(eb.default.xtD4Zp),
                value: d7(n.requests),
                hint: ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: d6(n.since) }),
            }),
            (0, i.jsx)(fu, { label: ej.intl.string(eb.default.gfRhR3), value: d7(n.errors), critical: n.errors > 0 }),
            a
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(fo, {
                              label: ej.intl.string(eb.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: d5,
                          }),
                          (0, i.jsx)(fu, {
                              label: ej.intl.string(eb.default.mSKImM),
                              value: d5(r),
                              hint: ej.intl.formatToPlainString(eb.default.JqMU05, {
                                  total: d5(n.cpu_ms_total),
                                  wall: d5(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(fu, {
                      label: ej.intl.string(eb.default.LEJ5r3),
                      value: ej.intl.string(eb.default["2Ekb2b"]),
                      hint: ej.intl.string(eb.default.G0aq7i),
                  }),
            !a &&
                n.wall_ms_total > 0 &&
                (0, i.jsx)(fu, { label: ej.intl.string(eb.default.xvmL1D), value: d5(n.wall_ms_total) }),
            n.exceeded_cpu > 0 &&
                (0, i.jsx)(fu, {
                    label: ej.intl.string(eb.default["4sQYwH"]),
                    value: d7(n.exceeded_cpu),
                    critical: !0,
                }),
            (0, i.jsx)(fu, {
                label: ej.intl.string(eb.default.bQenOy),
                value: d7(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ej.intl.formatToPlainString(eb.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build && (0, i.jsx)(fu, { label: ej.intl.string(eb.default.xgpn4Y), value: d8(n.build) }),
        ],
    });
}
function f4(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ej.intl.string(eb.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: ej.intl.string(eb.default["2yLYlG"]), metrics: l },
                  { key: "stable", label: ej.intl.string(eb.default.eiAi57), metrics: n },
              ];
    return (0, i.jsx)(fs, {
        title: ej.intl.string(eb.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(fu, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(fu, {
                                  label: ej.intl.formatToPlainString(eb.default.u7kJJ4, { env: n }),
                                  value: d4(l.r2_bytes),
                                  hint: ej.intl.formatToPlainString(
                                      l.r2_truncated ? eb.default.lH0oQw : eb.default.m9h02S,
                                      { count: d7(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes &&
                                  (0, i.jsx)(fo, {
                                      label: ej.intl.formatToPlainString(eb.default.mnbPqt, { env: n }),
                                      used: l.db_bytes,
                                      max: s.db_bytes,
                                      formatValue: d4,
                                  }),
                          ],
                      },
                      t,
                  );
        }),
    });
}
function f5(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fL.Mf,
        children: [
            (0, i.jsx)(fa, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(f3, {
                            title: ej.intl.string(eb.default.o5xzvl),
                            metrics: t.worker.preview,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(f3, {
                            title: ej.intl.string(eb.default.n2X3ZK),
                            metrics: t.worker.stable,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(f4, { status: t }),
                        null != t.bot &&
                            (0, i.jsx)(fJ, {
                                title: ej.intl.string(eb.default["7mahem"]),
                                preview: t.bot.preview,
                                stable: t.bot.stable,
                                renderEnv: (e, t) => (0, i.jsx)(fQ, { env: e, bot: t }),
                            }),
                        null != t.outbound &&
                            (0, i.jsx)(fJ, {
                                title: ej.intl.string(eb.default.THneIO),
                                preview: t.outbound.preview,
                                stable: t.outbound.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f0, { env: e, metrics: t }),
                            }),
                        null != t.runtime &&
                            (0, i.jsx)(fJ, {
                                title: ej.intl.string(eb.default.vboq04),
                                preview: t.runtime.preview,
                                stable: t.runtime.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f1, { env: e, runtime: t }),
                            }),
                        null != t.ai &&
                            (0, i.jsx)(fJ, {
                                title: ej.intl.string(eb.default.UzhuEq),
                                preview: t.ai.preview,
                                stable: t.ai.stable,
                                renderEnv: (e, t) => (0, i.jsx)(f2, { env: e, metrics: t }),
                            }),
                        null != t.analytics && (0, i.jsx)(fd, { analytics: t.analytics }),
                        (0, i.jsxs)(fs, {
                            title: ej.intl.string(eb.default.fQMpFp),
                            children: [
                                (0, i.jsx)(fu, {
                                    label: ej.intl.string(eb.default["2yLYlG"]),
                                    value:
                                        null != t.deployments.preview_build
                                            ? d8(t.deployments.preview_build)
                                            : "\u2014",
                                }),
                                (0, i.jsx)(fu, {
                                    label: ej.intl.string(eb.default.eiAi57),
                                    value:
                                        null != t.deployments.stable_build ? d8(t.deployments.stable_build) : "\u2014",
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var f7 = n(592465);
function f6(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eN.BQ)(),
        [r, s] = a.useState(() => (l && eS?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([cY.A], () => cY.A.getStatus(t), [t]),
        o = (0, c.bG)([cY.A], () => cY.A.getFetchState(t), [t]),
        d = a.useCallback(() => {
            ((0, dq.R7)(t), (0, dq.DK)(t));
        }, [t]);
    (a.useEffect(() => d(), [d]), a.useEffect(() => (0, eA.Rw)(t), [t]));
    let f = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == eS || eS.projectId !== e) return null;
            let { traceId: t } = eS;
            return ((eS = null), t);
        })(t);
        return null != e && (d0(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        f();
    }, [f]),
        eI(t, () => {
            f() && s("trace");
        }));
    let m = a.useCallback(() => {
            (0, cN.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: cY.A.getStatus(t),
                        last_turn_usage: cY.A.getLastTurnUsage(t),
                        last_compaction: cY.A.getLastCompaction(t),
                        last_compaction_decline: cY.A.getLastCompactionDecline(t),
                        timing_traces: cY.A.getTimingTraces(t),
                        logs: dO.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, ep.P0)({ text: ej.intl.string(eb.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        h = ej.intl.string(eb.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: f7.nd,
        "aria-label": h,
        children: [
            (0, i.jsxs)(tZ.Ay, {
                "aria-label": h,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tZ.Ay.Icon, {
                            icon: cC.CopyIcon,
                            tooltip: ej.intl.string(eb.default.TkHqy2),
                            onClick: m,
                        }),
                        (0, i.jsx)(tZ.Ay.Icon, {
                            icon: tT.XSmallIcon,
                            tooltip: ej.intl.string(ej.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(tZ.Ay.ChannelIcon, { icon: cI.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(tZ.Ay.Title, { children: h }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: f7.rf,
                children: [
                    (0, i.jsxs)(dD.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ej.intl.string(eb.default.RvvWIh),
                        className: f7.vR,
                        children: [
                            (0, i.jsx)(dD.V.Item, { id: "logs", children: ej.intl.string(eb.default["+VRYCm"]) }),
                            (0, i.jsx)(dD.V.Item, { id: "worker", children: ej.intl.string(eb.default["50D0FZ"]) }),
                            (0, i.jsx)(dD.V.Item, { id: "agent", children: ej.intl.string(eb.default.UkbTK1) }),
                            l ? (0, i.jsx)(dD.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(fZ, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(f5, { status: u, fetchState: o, onRefresh: d })
                          : "trace" === r && l
                            ? (0, i.jsx)(d3, { projectId: t })
                            : (0, i.jsx)(fG, { projectId: t, status: u, fetchState: o, onRefresh: d }),
                ],
            }),
        ],
    });
}
var f8 = n(365912),
    f9 = n(873715);
function me(e) {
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
let mt = Object.freeze({ x: -1, y: -1 });
function mn(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = me(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var ml = n(192888);
function mr(e, t) {
    return (0, ml.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(mn, () => ({ status: "failed" }));
}
var mi = n(108308);
let ma = { x: 25, y: 21 };
function ms(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function mu(e, t, n, l) {
    let r = ms(e, n, l);
    return { x: r.left + r.width * t.x, y: r.top + r.height * t.y };
}
function mo(e, t) {
    return {
        left: Math.min(Math.max(e.x - 12, t.left), t.left + t.width - 24),
        top: Math.min(Math.max(e.y - 12, t.top), t.top + t.height - 24),
    };
}
function mc(e) {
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
function md(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o, annotations: d } = z(u),
        m = (0, eE.Zv)(u),
        h = (0, eP.Rv)(),
        g = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        p = g?.id ?? null,
        [v, b] = a.useState(null),
        [j, w] = a.useState(!1),
        [k, M] = a.useState(!1),
        [R, P] = a.useState(null),
        [T, D] = a.useState(!1),
        O = a.useRef(null),
        U = a.useRef(null),
        B = a.useRef(null),
        [K, W] = a.useState(null),
        [H, V] = a.useState(!1),
        [X, Y] = a.useState(null),
        [Z, J] = a.useState(null),
        Q = a.useRef(!1),
        [ee, et] = a.useState(!1),
        [en, el] = a.useState(null),
        er = o && !m && !h;
    null == X || (er && X.projectId === u) || Y(null);
    let ea = X?.projectId ?? null;
    a.useEffect(() => {
        if (null != ea) return () => (0, ls.xJ)(ea, "design");
    }, [ea]);
    let es = ne(r, er);
    a.useEffect(() => {
        if (!er || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void M(!0);
        (w(!0), M(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, f9.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    w(!1);
                    let n = "completed" === t.status ? mc(t.response) : null;
                    null == n ? M(!0) : (b(n), F(u, { url: n.url, title: n.title, viewport: n.viewport }));
                },
                () => {
                    e && (w(!1), M(!0));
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
        if (null == v) {
            eu.current = es;
            return;
        }
        if (t9(eu.current, es)) return;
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
                    (0, f9.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                        steps: l.length > 0 ? l : [{ action: "snapshot" }],
                        snapshot: 0 === n && l.length > 0,
                        timeoutMs: 8e3,
                        passive: !0,
                    }).then((e) => {
                        let n;
                        if ("completed" !== e.status || !em.current) return;
                        let l = mc(e.response);
                        null != l && (b(l), F(u, { url: l.url, title: l.title, viewport: l.viewport }));
                        let r = new Map();
                        (e.response.results.forEach((e, n) => {
                            let l = t[n];
                            if (null == l || "locate" !== e.action || !e.ok) return;
                            let i = me(e.element);
                            null != i && r.set(l.id, i);
                        }),
                            (n = L(u)).active &&
                                0 !== r.size &&
                                $(u, {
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
    }, [er, es, v, d, u, r]),
        a.useEffect(() => {
            if (!er)
                return () => {
                    (P(null), Y(null), el(null), b(null));
                };
        }, [er]));
    let ec = a.useRef(null),
        ed = a.useRef(null),
        ef = a.useRef(!1),
        em = a.useRef(!1);
    a.useEffect(() => {
        ((em.current = er), er || ((ec.current = null), (ed.current = null), (B.current = null), D(!1)));
    }, [er]);
    let eh = a.useCallback(
            function e() {
                if (ef.current) return;
                let t = ec.current;
                if (null == t) return;
                ec.current = null;
                let n = r();
                null != n &&
                    ((ef.current = !0),
                    mr(n, t).then((t) => {
                        if (((ef.current = !1), em.current)) {
                            if ("picked" !== t.status || mx(t.target, ey.current.rect, ey.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? P(null)
                                    : "unsupported" === t.status && V(!0);
                            else {
                                let e = S(t.target);
                                (W((t) => (mp(t, e) ? t : e)),
                                    P((e) => {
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
            let e = !Q.current;
            (J({ at: X.at, label: X.label, draft: X.draft, instant: e }), et(e), Y(null));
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
            let e = setTimeout(() => J(null), mh);
            return () => clearTimeout(e);
        }, [Z]));
    let ep = null == v || null == es || v.viewport.width < 1 ? 1 : es.width / v.viewport.width,
        ex = null != v || k,
        ev = a.useMemo(() => v?.elements ?? [], [v]),
        ey = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        ey.current = { rect: es, scale: ep };
    }, [es, ep]);
    let ew = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, ls.xJ)(u, "design"),
                    el(null),
                    (Q.current = !1),
                    Y({ projectId: u, target: e, anchor: t, draft: "", at: n, label: S(e) }));
            },
            [u],
        ),
        ek = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / ep, y: (e.clientY - t.top) / ep }), [ep]),
        eC = a.useCallback(() => {
            let e = B.current;
            if (null == e) return;
            let t = O.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = U.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(eC);
    let eS = a.useCallback(
            (e) => {
                if (null == es || null != en) return;
                if (((B.current = { x: e.clientX, y: e.clientY }), eC(), D(!0), null != X)) {
                    (Math.abs(e.clientX - X.at.x) > mg || Math.abs(e.clientY - X.at.y) > mg) && (Q.current = !0);
                    return;
                }
                if (!ex) return void P(null);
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
                        n = null != e && mx(e, es, ep) ? null : e;
                    if (null != n) {
                        let e = S(n);
                        W((t) => (mp(t, e) ? t : e));
                    }
                    P((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = ed.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((ed.current = n), (ec.current = n), eh());
            },
            [es, ep, ex, ek, H, ev, X, en, eC, eh],
        ),
        eI = null == en ? null : d.find((e) => e.id === en.id),
        eN = er && (T || X?.target.marker != null || eI?.target.marker != null);
    a.useEffect(() => {
        if (eN)
            return () => {
                let e = r();
                null != e && mr(e, mt);
            };
    }, [eN, r]);
    let e_ = a.useCallback(() => {
        (D(!1), P(null), (ed.current = null), (ec.current = null));
    }, []);
    a.useEffect(() => {
        if (!er || !T || !ex || H || null != X || null != en) return;
        let e = B.current,
            { rect: t, scale: n } = ey.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((ed.current = l), (ec.current = l), eh());
    }, [er, T, ex, H, X, en, eh]);
    let eM = a.useCallback(
            (e) => {
                if (null != X || null != en) {
                    (eg(), el(null));
                    return;
                }
                if (null == R || null == es) return;
                let t = ek(e, es);
                ew(
                    R,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? A
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(R, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [R, es, ek, X, en, ew, eg],
        ),
        eR = a.useCallback(() => {
            null != u && (P(null), ei(u)?.active === !0 ? eo(u) : q(u));
        }, [u]),
        eT = a.useCallback(() => {
            null != u &&
                (null != X
                    ? eg()
                    : en?.confirmingRemove === !0
                      ? el({ ...en, confirmingRemove: !1 })
                      : null != en
                        ? el(null)
                        : eR());
        }, [u, X, en, eg, eR]),
        eL = a.useRef(eT),
        e$ = a.useRef(u),
        eD = a.useRef(eR);
    a.useLayoutEffect(() => {
        ((eL.current = eT), (e$.current = u), (eD.current = eR));
    });
    let eO = a.useRef(null);
    a.useEffect(() => {
        if (er)
            return (
                t1.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        t1.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eL.current());
        }
        function t(e) {
            let t = e.target;
            !(0, t0.vq)(t) ||
                eO.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, f8.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == e$.current || ei(e$.current)?.active !== !0) && eD.current());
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
                    let n = null == R ? -1 : ev.findIndex((e) => e.ref === R.ref);
                    P(ev[(n + (t ? 1 : -1) + ev.length) % ev.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != R &&
                    (e.preventDefault(),
                    ew(R, A, { x: (es?.left ?? 0) + R.rect.x * ep, y: (es?.top ?? 0) + R.rect.y * ep }));
            },
            [u, X, en, ev, R, ew, eT, es, ep],
        ),
        eF = a.useCallback(
            (e) => {
                null == u ||
                    null == X ||
                    ((C(X.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, eA.dv)(
                            u,
                            (function (e, t) {
                                let { kind: n, name: l } = S(e),
                                    r = [n, l].filter((e) => "" !== e).join(": ");
                                return `${E}${r}${_}${N(e)}
${t.trim()}`;
                            })(X.target, X.draft),
                            e,
                        ),
                        eg(),
                        P(null)));
            },
            [u, X, eg],
        ),
        eG = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, t2.vX)(u, e)), [u]),
        eU = a.useCallback(() => {
            if (null != u && null != en && null != p && C(en.draft)) {
                var e, t;
                let n, l;
                ((e = en.id),
                    (t = en.draft.trim()),
                    null != (l = (n = L(u)).annotations.find((t) => t.id === e)) &&
                        G(l, p) &&
                        $(u, { ...n, annotations: n.annotations.map((n) => (n.id === e ? { ...n, comment: t } : n)) }),
                    el({ ...en, editing: !1 }));
            }
        }, [u, en, p]),
        ez = a.useCallback(() => {
            if (null != u && null != en && null != p) {
                var e;
                let t, n;
                ((e = en.id),
                    null != (n = (t = L(u)).annotations.find((t) => t.id === e)) &&
                        G(n, p) &&
                        $(u, { ...t, annotations: t.annotations.filter((t) => t.id !== e) }),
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
                      let { left: n, top: l } = mo(e, t);
                      return { x: n + 12, y: l + 12 };
                  })(mu(eI.target, eI.anchor, es, ep), es)
                : null;
    return (
        a.useEffect(() => {
            let e = r();
            if (eI?.target.marker == null || null == e) return;
            let { target: t, anchor: n } = eI;
            mr(e, { x: Math.round(t.rect.x + t.rect.width * n.x), y: Math.round(t.rect.y + t.rect.height * n.y) });
        }, [eI, r]),
        (0, tQ.createPortal)(
            (0, i.jsxs)("div", {
                ref: eO,
                className: mi.Li,
                children: [
                    (0, i.jsx)(nX.A, {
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
                                      className: mi.MT,
                                      style: { left: es.left, top: es.top, width: es.width, height: es.height },
                                      "data-plain-cursor": eW ? void 0 : "",
                                      "data-testid": "conjure-design-surface",
                                      role: "application",
                                      "aria-label": ej.intl.string(eb.default["speb/9"]),
                                      tabIndex: 0,
                                      onMouseMove: eS,
                                      onMouseLeave: e_,
                                      onClick: eM,
                                      onKeyDown: eq,
                                  }),
                                  null != R && null == R.marker && null == X && null == en
                                      ? (0, i.jsx)(mv, { box: ms(R, es, ep) })
                                      : null,
                                  (0, i.jsx)("div", {
                                      ref: O,
                                      className: mi.aZ,
                                      children: (0, i.jsx)("div", {
                                          className: mi.xz,
                                          "data-shown": null != R && null == en && null == X ? "" : void 0,
                                          "data-instant": ee ? "" : void 0,
                                          children: (0, i.jsxs)(x.E, {
                                              variant: "body-xs/medium",
                                              className: mi.Ux,
                                              children: [
                                                  null == K
                                                      ? null
                                                      : (0, i.jsx)("span", { className: mi.Tl, children: K.kind }),
                                                  null == K || "" === K.name
                                                      ? null
                                                      : (0, i.jsxs)("span", {
                                                            className: mi.kh,
                                                            children: [" ", K.name],
                                                        }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  (0, i.jsx)("div", {
                                      ref: U,
                                      className: mi.Y,
                                      children: eW ? (0, i.jsx)("div", { className: mi.u }) : null,
                                  }),
                                  null == eX
                                      ? null
                                      : (0, i.jsx)("div", {
                                            className: mi.aZ,
                                            style: {
                                                transform: `translate3d(${eX.at.x + 20}px, ${eX.at.y + 20}px, 0)`,
                                            },
                                            children: (0, i.jsx)("div", {
                                                className: mi.xz,
                                                "data-shown": "",
                                                "data-locked": "",
                                                "data-closing": null == X ? "" : void 0,
                                                children: (0, i.jsxs)(x.E, {
                                                    variant: "body-xs/medium",
                                                    className: mi.Ux,
                                                    children: [
                                                        (0, i.jsx)("span", {
                                                            className: mi.Tl,
                                                            children: eX.label.kind,
                                                        }),
                                                        "" === eX.label.name
                                                            ? null
                                                            : (0, i.jsxs)("span", {
                                                                  className: mi.kh,
                                                                  children: [" ", eX.label.name],
                                                              }),
                                                    ],
                                                }),
                                            }),
                                        }),
                                  null != eH && null == eH.marker
                                      ? (0, i.jsx)("div", {
                                            className: mi.D0,
                                            style: ms(eH, es, ep),
                                            "aria-hidden": !0,
                                        })
                                      : null,
                                  d.map((e, t) => {
                                      let n = mu(e.target, e.anchor, es, ep),
                                          l = { id: e.id, editing: !1, draft: e.comment, confirmingRemove: !1 };
                                      return (0, i.jsx)(
                                          "button",
                                          {
                                              type: "button",
                                              className: mi.xL,
                                              style: { ...mo(n, es), width: 24, height: 24 },
                                              "aria-label": ej.intl.formatToPlainString(eb.default.SxaIQA, {
                                                  index: t + 1,
                                                  target: I(e.target),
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
                                              children: (0, i.jsx)(mf, { authorId: e.authorId }),
                                          },
                                          e.id,
                                      );
                                  }),
                                  null == eV || null == u
                                      ? null
                                      : (0, i.jsx)(t6, {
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
                                      ? (0, i.jsxs)(mm, {
                                            point: eY,
                                            frame: es,
                                            authorId: eI.authorId,
                                            title: I(eI.target),
                                            testId: "conjure-design-popout",
                                            onDismiss: () => {
                                                en.confirmingRemove ? el({ ...en, confirmingRemove: !1 }) : el(null);
                                            },
                                            onMouseLeave: () => {
                                                en.editing || en.confirmingRemove || el(null);
                                            },
                                            children: [
                                                en.editing
                                                    ? (0, i.jsx)(lf.f, {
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
                                                    : (0, i.jsx)(x.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-default",
                                                          className: mi.aC,
                                                          children: eI.comment,
                                                      }),
                                                G(eI, p)
                                                    ? (0, i.jsx)("div", {
                                                          className: mi.eB,
                                                          children: en.confirmingRemove
                                                              ? (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(x.E, {
                                                                            variant: "body-xs/normal",
                                                                            color: "text-muted",
                                                                            className: mi.nv,
                                                                            children: ej.intl.string(eb.default.wOHvts),
                                                                        }),
                                                                        (0, i.jsx)(f.$, {
                                                                            variant: "secondary",
                                                                            size: "sm",
                                                                            text: ej.intl.string(eb.default["W/HWvP"]),
                                                                            onClick: () =>
                                                                                el({ ...en, confirmingRemove: !1 }),
                                                                        }),
                                                                        (0, i.jsx)(f.$, {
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
                                                                        (0, i.jsx)(f.$, {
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
                                                                            ? (0, i.jsx)(f.$, {
                                                                                  variant: "primary",
                                                                                  size: "sm",
                                                                                  disabled: !C(en.draft),
                                                                                  text: ej.intl.string(
                                                                                      eb.default.iicRP9,
                                                                                  ),
                                                                                  onClick: eU,
                                                                              })
                                                                            : (0, i.jsx)(f.$, {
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
function mf(e) {
    let { authorId: t } = e,
        n = (0, c.bG)([y.default], () => y.default.getUser(t), [t]);
    return (0, i.jsx)(aN.eu, {
        src: null == n ? null : a_.Ay.getUserAvatarURL(n),
        size: aE._3.SIZE_16,
        "aria-hidden": !0,
    });
}
function mm(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        { point: o, frame: c, authorId: d, title: f, testId: m, onDismiss: h, onMouseLeave: g, children: p } = e,
        v = a.useRef(null),
        b = a.useRef(null),
        [j, y] = a.useState(ma);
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
        className: mi.Nr,
        style: S,
        "data-testid": m,
        onMouseLeave: g,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), h());
        },
        children: [
            (0, i.jsxs)("div", {
                className: mi.MY,
                children: [
                    (0, i.jsx)("span", { ref: b, className: mi.ip, children: (0, i.jsx)(mf, { authorId: d }) }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        className: mi.Qc,
                        children: f,
                    }),
                ],
            }),
            (0, i.jsx)("div", { className: mi.zI, children: p }),
        ],
    });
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
    return (0, i.jsx)("div", { className: mi.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mb = n(318774),
    mj = n(91242),
    my = n(253932),
    mw = n(697744),
    mk = n(130324);
function mA(e) {
    let t = (0, mw.c)(),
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
    let r = (0, nG.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mC(e) {
    let { className: t } = e,
        { Component: n, events: l } = mA(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, mk.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: mk.ol,
                children: ej.intl.string(eb.default.AyiQEp),
            }),
        ],
    });
}
var mS = n(251363),
    mI = n(944142),
    mN = n(532247),
    mE = n(501628);
function m_(e) {
    let { progress: t } = e,
        { Component: n } = mA(1500),
        l = my.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mE.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mE.PM,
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
function mM(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([mI.A], () => (s ? mI.A.getLiveReload(t) : null), [s, t]),
        o = (0, tN.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mN.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mN.QP)(e, s)));
            let f = (0, c.bG)(
                    [mj.A],
                    () => {
                        let e = mj.A.getFrame(n);
                        return (0, t_.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, mS.ow)(null, n) && e();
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
        h = f ? null : (0, mN.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nX.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mE.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(m_, { progress: h }),
                  })
                : null,
        ],
    });
}
let mR = 0;
var mP = n(782134),
    mT = n(878014),
    mL = n(357858),
    m$ = n(343030),
    mD = n(759829),
    mO = n(11411),
    mq = n(206600),
    mF = n(240666);
function mG() {
    return (0, i.jsx)(nX.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: ej.intl.string(ej.t.ZTNur7),
    });
}
let mU = { width: 1 / 0, height: 1 / 0 };
function mz(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mU;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var mB = n(685364),
    mK = n(944100);
function mW(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let mH = { opacity: "", visibility: "", clipPath: "" };
var mV = n(178630),
    mX = n(924464);
function mY(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tE.A], () => ({
            mobile: tE.A.isBuilderPreviewMobile(),
            landscape: tE.A.isBuilderPreviewLandscape(),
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
            r = mH;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, mH), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = mK.A.getFrameEntry(n)?.container ?? null,
                        u = mK.A.getWinningTarget(n),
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
                                        null != l && ((n *= mW(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, mW(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = mK.A.subscribe(s);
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
                    s || (p.current = (0, mB.Tr)()),
                    () => {
                        e.classList.contains(mV.I0) || (0, mB.jp)(e);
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
            null != e && null != t && null != x && ((p.current = null), (0, mB.JR)(e, t, !1));
        }, [b, x]));
    let k = null != x && x.width > 0 ? x : null,
        A = b.mobile
            ? mz(
                  b.landscape,
                  null == k ? void 0 : { width: k.width - k.borderWidth, height: k.height - k.borderHeight },
              )
            : null,
        C = null == A ? void 0 : { width: A.width + (k?.borderWidth ?? 0), height: A.height + (k?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: mX.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(mX.hq, { [mV.Gt]: l, [mV.kH]: !s, [mV.I0]: r, [mV.Zy]: w }),
            style: C,
            children: (0, i.jsx)("div", { ref: g, className: o()(mX.R9, mV.hv), children: t }),
        }),
    });
}
var mZ = n(347927);
function mJ(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(mZ.Bf, l && mZ.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: mZ.Ux,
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
var mQ = n(332383),
    m0 = n(957272);
let m1 = o()(m0.qs, mV.Gt);
function m2(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.screenExpected ? (0, i.jsx)(m3, { ...e, onRetry: l }, t) : (0, i.jsx)(m4, { ...e, onRetry: l }, t);
}
function m3(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, t_.VA)(t, n),
        o = null != (0, mD.A)(u),
        { data: c, isLoading: d } = (0, e2.YY)(t),
        f = null != c && !(0, mT.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            try {
                await (0, tA.$N)(t);
            } catch {}
            x(!1);
        }, [t]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != mj.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tI.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(m4, { ...e })
        : f
          ? (0, i.jsx)(m7, { state: mq.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(m7, { state: h ? mq.n.Error : mq.n.Loading, framed: r, onRetry: s });
}
function m4(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: s = !0,
            screenExpected: u = !1,
            onRetry: o,
        } = e,
        { frame: c, state: d } = (0, mq.A)({ applicationId: t, surface: n, launch: l }),
        [f, m] = a.useState(!1),
        h = a.useCallback(async () => {
            m(!0);
            try {
                await (0, tA.$N)(t);
            } catch {}
            m(!1);
        }, [t]);
    if (((0, mF.A)(t, n), d === mq.n.Launched)) {
        let e = (0, i.jsx)(mO.A, { frameId: c.id, level: m$.A.WithinAppContent, className: m0.Z7, overlay: r });
        return (0, e6.Q5)(n) ? (0, i.jsx)(m5, { frame: c, framed: s, children: e }) : e;
    }
    return u && d === mq.n.DoesNotSupportSurface
        ? (0, i.jsx)(m7, { state: mq.n.Error, framed: s, onRetry: h, retrying: f })
        : (0, i.jsx)(m7, { state: d, framed: s, onRetry: o });
}
function m5(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, mQ.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mG, {}),
            (0, i.jsx)(mY, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function m7(e) {
    let { state: t, framed: n, onRetry: l, retrying: r = !1 } = e,
        a = n ? m1 : m0.qs;
    switch (t) {
        case mq.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: a,
                children: (0, i.jsx)(mJ, {
                    title: ej.intl.string(eb.default["9kpdo7"]),
                    body: ej.intl.string(eb.default.iIA8Nj),
                }),
            });
        case mq.n.NoApplication:
            return (0, i.jsx)(mC, { className: n ? m0.Fw : m0.qs });
        case mq.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: a,
                children: (0, i.jsx)(mJ, {
                    title: ej.intl.string(eb.default["7k4GyN"]),
                    body: ej.intl.string(eb.default.zdIy3R),
                }),
            });
        case mq.n.Error:
            return (0, i.jsxs)("div", {
                className: a,
                children: [
                    (0, i.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: ej.intl.string(eb.default.lTPbnG),
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: m0.tj,
                        children: ej.intl.string(eb.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: m0.pb,
                        children: (0, i.jsx)(f.$, {
                            size: "sm",
                            variant: "secondary",
                            text: ej.intl.string(eb.default["WFJ/vb"]),
                            onClick: l,
                            loading: r,
                        }),
                    }),
                ],
            });
        case mq.n.AwaitingLaunch:
        case mq.n.Loading:
            return n ? (0, i.jsx)(mG, {}) : (0, i.jsx)("div", { className: a, children: (0, i.jsx)(v.y, {}) });
    }
}
var m6 = n(308528),
    m8 = n(334738),
    m9 = n(5206),
    he = n(365971),
    ht = n(703462);
function hn(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(ht.fB, mV.Gt),
        children: [
            (0, i.jsx)(ts.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function hl(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, mB.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(ht.gK, mV.Gt, mV.kH),
            children: (0, i.jsx)("div", {
                className: o()(ht.$w, mV.hv),
                children: (0, i.jsx)(m9.A, { channel: t, guild: null, chatInputType: uJ.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function hr(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        [s, u] = a.useState(null),
        o = s?.previewApplicationId === r ? s.channelId : null,
        d = (0, c.bG)([lx.A], () => (null != o ? lx.A.getChannel(o) : null), [o]);
    ((t = d?.id ?? null),
        a.useEffect(() => {
            null != t && m6.A.preload(ly.ME, t);
        }, [t]),
        (n = (0, c.bG)([cv.A], () => cv.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, he.Xg)();
            return (
                (0, m8.yl)(t, e),
                () => {
                    (0, m8.dm)(t, e);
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
        ? (0, i.jsx)(hn, { message: ej.intl.string(eb.default["VP/O8s"]) })
        : null == d
          ? (0, i.jsx)(mG, {})
          : (0, i.jsx)(hl, { channel: d });
}
var hi = n(765671),
    ha = n(596977),
    hs = n(921853),
    hu = n(582063);
function ho(e) {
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
        className: hu.aF,
        children: [
            (0, i.jsx)(d.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(ti.K, {
                    icon: hs.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: hu.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, i.jsx)(x.E, {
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
                        : (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: ej.intl.string(eb.default.wVJL0P),
                          }),
            }),
            (0, i.jsx)(d.m, {
                text: o,
                position: "top",
                children: (0, i.jsx)(ti.K, {
                    icon: nZ.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
var hc = n(666476);
let hd = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hf() {
    (0, ep.P0)({ text: ej.intl.string(eb.default.jj3abP), variant: "critical" });
}
function hm(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = ej.intl.string(eb.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tr.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hh, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: hu.m2,
                        children: (0, i.jsx)(d.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(ti.K, {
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
                accept: hd.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (hd.includes(n.type)
                                ? n.size > hc.aI
                                    ? (0, ep.P0)({ text: ej.intl.string(eb.default.T8Spiu), variant: "critical" })
                                    : (0, iB.M$)(t, n).catch(hf)
                                : (0, ep.P0)({ text: ej.intl.string(eb.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hh(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([iz.A], () => iz.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tn.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ej.intl.string(eb.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(tl.rX, {
                children: [
                    (0, i.jsx)(tl.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ej.intl.string(eb.default.uQpDky),
                        icon: rd.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(tl.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ej.intl.string(eb.default.AiAz8J),
                        icon: fA.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, iB.Og)(t).catch(hf));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(tl.rX, {
                children: (0, i.jsx)(tl.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ej.intl.string(eb.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, iB.Y1)(t, !a) || hf();
                    },
                }),
            }),
        ],
    });
}
function hg(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, hi.Ay)(),
        { captures: d, selected: f } = iU(n),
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
        a.useEffect(() => (0, ha.L0)(), []),
        (0, i.jsxs)("div", {
            className: o()(hu.JH, mV.Gt),
            children: [
                (0, i.jsx)(iW, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: hu.dw,
                    children: (0, i.jsx)("div", {
                        className: hu.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(m2, { applicationId: t, surface: e6.p$, frameOverlay: r, framed: !1 }),
                    }),
                }),
                null != n ? (0, i.jsx)(hm, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(ho, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var hp = n(869146),
    hx = n(187645);
let hv = [],
    hb = o()(hx.t, hx.L);
function hj(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hv } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mj.A], () => (0, e6.Mm)(e, mj.A.getAllFrames()), [e]),
            r = (0, mQ.Fh)(l, t),
            i = (0, c.bG)([hp.A], () => hp.A.getWindowOpen(ly.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, t_.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, t_.VA)(e, u),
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
                        await tI.A.launchFrame({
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
        [mj.A],
        () =>
            (0, e6.Mm)(t, mj.A.getAllFrames())
                .filter((e) => (0, t_.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tQ.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mO.A, { frameId: e, level: m$.A.Backstage, className: hb }, e)),
        }),
        document.body,
    );
}
function hy(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(mJ, {
        title: ej.intl.string(eb.default.xlEjZ8),
        body: ej.intl.string(eb.default["4ByPbd"]),
        children: (0, i.jsx)(f.$, {
            size: "sm",
            variant: "primary",
            text: ej.intl.string(eb.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var hw = n(187097),
    hk = n(388664),
    hA = n(384739);
function hC(e) {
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
                        await (0, tA.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, hk.A)(await (0, hA.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(mJ, {
        wide: !0,
        title: ej.intl.string(eb.default.HSmn1d),
        body: ej.intl.string(eb.default["5ptUPz"]),
        children: [
            (0, i.jsx)(f.$, {
                size: "sm",
                variant: "primary",
                text: ej.intl.string(eb.default.vYIlne),
                loading: l,
                onClick: s,
            }),
            r
                ? (0, i.jsx)("div", {
                      role: "alert",
                      children: (0, i.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: ej.intl.string(eb.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var hS = n(652227);
let hI = o()(hS.qs, mV.Gt);
function hN(e) {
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
            renderFrameOverlay: b,
            paused: j = !1,
            onResume: y,
        } = e,
        w = (0, c.bG)([rD.A], () => null != p && null != rD.A.getSetupStartedAt(p), [p]),
        k = (0, c.bG)([rD.A], () => null != p && rD.A.isStarting(p), [p]),
        A = (function (e, t, n) {
            let { data: l, error: r } = (0, e2.YY)(n ? t : null),
                i = null != l && (0, mT.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && cl.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            cl.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => cl.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tA.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(p, t, (w || k) && "frame" === m && f.modes.includes("frame")),
        C = (0, sQ.ss)(p),
        S = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mG, {});
    if (d?.type === "bot_install" && !S)
        return (0, i.jsx)("div", {
            className: hI,
            children: (0, i.jsx)(hy, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return w ? (0, i.jsx)(mG, {}) : (0, i.jsx)(mC, { className: hS.qs });
    if (null == t) return null;
    if (S)
        return (0, i.jsxs)("div", {
            className: o()(hI, hS.Lk),
            role: "status",
            children: [
                (0, i.jsx)(v.y, {}),
                (0, i.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: ej.intl.string(eb.default["+1Em5x"]),
                }),
            ],
        });
    if (A && !j) return (0, i.jsx)(mG, {});
    let I = (0, eX.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hS.RG,
        children: [
            (0, e6.Q5)(l) && !j
                ? (0, i.jsx)(hj, {
                      applicationId: t,
                      shownFrameId: I ? (0, t_.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            I
                ? j
                    ? (0, i.jsx)(hE, { projectId: p, onResume: y })
                    : (0, i.jsx)(m2, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: b?.(l),
                          screenExpected: "settled" === C && f.modes.includes("frame"),
                      })
                : null,
            "widget" === m && null != h
                ? "unavailable-authorization-revoked" === f.profileState
                    ? (0, i.jsx)("div", {
                          className: hI,
                          children: (0, i.jsx)(mJ, {
                              wide: !0,
                              title: ej.intl.string(eb.default["08U+YO"]),
                              body: ej.intl.string(eb.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != p
                      ? (0, i.jsx)("div", {
                            className: hS.qs,
                            children: (0, i.jsx)(hC, { projectId: p, applicationId: h }),
                        })
                      : (0, i.jsx)(hw.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hg, { applicationId: t, projectId: p, size: g, frameOverlay: b?.(t_.ZN) })
                : null,
            "bot" === m && null != n && null != p ? (0, i.jsx)(hr, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function hE(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mL.Pu)(t),
        (0, i.jsx)("div", {
            className: hI,
            children: (0, i.jsx)(mJ, {
                wide: !0,
                title: ej.intl.string(eb.default.MMWEH2),
                body: ej.intl.string(eb.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(f.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mP.PlayIcon,
                              text: ej.intl.string(eb.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var h_ = n(175841),
    hM = n(156548),
    hR = n(750506),
    hP = n(867193),
    hT = n(539197),
    hL = n(977020);
function h$(e) {
    let { projectId: t } = e,
        n = (0, hT.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hT.Ie)(e);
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
        className: hL.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hT.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hL.hN, hL.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hL.hN, hL.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hL.UE, { [hL.SP]: n.shown, [hL.Vq]: n.pressed, [hL.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hD = n(417760);
function hO(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([rG.A], () => null != e && rG.A.isThinking(e)),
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
        m = ej.intl.string(d ? (u ? eb.default["VJW/5P"] : eb.default["+hD2Iz"]) : eb.default["h+i1r9"]),
        h =
            null != r
                ? (0, i.jsx)(f.$, {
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
              className: o()(hD.M0, hD.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(dc.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(h_.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "none", className: hD.ID, children: m }),
                  d ? (0, i.jsx)(nX.A, { children: ej.intl.string(eb.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hD.lC, children: h }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hD.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hD.sp,
                      children: [
                          (0, i.jsx)(h_.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(dc.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hD.f4,
                              children: [
                                  (0, i.jsx)(x.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hD.w9,
                                      children: m,
                                  }),
                                  d
                                      ? (0, i.jsx)(x.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hD.Rb,
                                            children: ej.intl.string(eb.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hD.lC, children: h }) : null,
              ],
          });
}
function hq(e) {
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
        c = (0, eP.Rv)(),
        d = (0, hM.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, hM.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t8(r());
            m((t) => (t9(t, e) ? t : e));
            let t = null == h ? null : t8(h);
            (x((e) => (t9(e, t) ? e : t)), null != h && (0, hP.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hP.C)(0));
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
            let [e] = a.useContext(hR.uY),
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
                      className: hD.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hD.QF,
                          children: (0, i.jsx)(hO, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tQ.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(nX.A, {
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
                ? (0, tQ.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hD.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(uT, {}),
                              }),
                              (0, i.jsx)("div", {
                                  className: hD.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(h$, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var hF = n(621884),
    hG = n(853555),
    hU = n(327152);
let hz = { width: 1280, height: 720 },
    hB = new Map(),
    hK = !1;
function hW() {
    let e = new Map();
    for (let t of new Set([...rG.A.getActivityOrderedProjectIds(), ...(0, eE.T7)()])) {
        if (!(rG.A.isThinking(t) || (0, eE.wK)(t)) || eU.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = tS.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e6.Rc)(t), (0, e6.Th)(t)].find(t_.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...hB]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            hB.delete(t),
            n.unregisterLookup(),
            mK.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, hU.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        hB.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hx.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    hH(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (hB.set(e, l),
                    (l.unregisterLookup = (0, hG.Ng)(e, () => (0, mS.n5)(n, t))),
                    mK.A.registerFrameTarget(t, n, m$.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of hB) hH(t.element, e, t.frameId);
}
function hH(e, t, n) {
    if (mj.A.getFrame(n)?.surface.type === eY.U.OVERLAY) {
        let l = eH(tS.Ay.getProject(t));
        (e.classList.remove(hx.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, hU.Pn)(n, l));
        return;
    }
    let l = tE.A.isBuilderPreviewMobile();
    e.classList.toggle(hx.L, !l);
    let r = l ? mz(tE.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, hU.Pn)(n, r ?? hz));
}
var hV = n(873727),
    hX = n(47671),
    hY = n(418842),
    hZ = n(413599);
let hJ = 0;
var hQ = n(487887);
let h0 = null;
var h1 = n(780338),
    h2 = n(782603),
    h3 = n(189714);
function h4(e) {
    let { projectId: t } = e,
        n = (0, h3.iI)(t),
        l = a.useRef(null),
        r = ej.intl.string(ej.t.h850Ss);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: l,
        animation: tr.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tn.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tl.rX, {
                    children: (0, i.jsx)(tl.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ej.intl.string(n ? eb.default.s9rCuH : eb.default["a+i/As"]),
                        action: () => (0, h3.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(tZ.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? h1.BellSlashIcon : h2.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var h5 = n(541940);
function h7(e) {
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
        w = (0, tN.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([hZ.A], () => (0, hV.x4)(hZ.A.theme)),
            l = (0, c.bG)([hX.A], () => hX.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([aS.Ay], () => ({
                reducedMotion: aS.Ay.useReducedMotion,
                fontScale: (0, hV.U0)(),
                highContrast: aS.Ay.isHighContrastModeEnabled,
                forcedColors: aS.Ay.useForcedColors,
                underlineLinks: aS.Ay.alwaysShowLinkDecorations,
            })),
            d = my.hH.useSetting(),
            f = (0, c.bG)([uW.A], () => uW.A.hidePersonalInformation),
            m = (0, hY.C)(),
            h = (0, c.bG)(
                [mj.A, tE.A],
                () =>
                    tE.A.isBuilderPreviewMobile() &&
                    mj.A.getFrame(t)?.applicationId === tE.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, mS.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++hJ,
                    baseTheme: n,
                    customTheme: (0, hV.Lq)(),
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
                (0, ml.W)(l, "set-env", a, {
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
                let n = (0, mS.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, mS.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, hG.Ng)(t, () => (0, mS.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, mS.ow)(j, k), [j, k]),
        C = a.useCallback(() => (x ? (0, mS.ow)(j, k) : j), [x, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(h5.Mh, u),
                children: [
                    d,
                    (0, i.jsxs)("div", {
                        className: h5.Ji,
                        children: [
                            (0, i.jsx)("div", { className: h5.qj }),
                            (0, i.jsx)("div", { className: h5.p0, children: (0, i.jsx)("div", { className: h5.RB }) }),
                            f,
                            b,
                            (0, i.jsxs)("div", {
                                className: h5.jN,
                                children: [
                                    v
                                        ? null
                                        : (0, i.jsx)(hq, {
                                              projectId: t ?? null,
                                              applicationId: l,
                                              previewApplicationId: r,
                                              resolveTarget: C,
                                              frameId: k,
                                          }),
                                    (0, i.jsx)("div", {
                                        ref: y,
                                        id: m,
                                        role: null == m ? void 0 : "tabpanel",
                                        "aria-labelledby": h,
                                        className: h5.fm,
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
                          (0, i.jsx)(md, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nL, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function h6(e) {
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
            onCloseDebug: C,
            restoreState: S,
            previewReady: I,
            previewGate: N,
            previewBanner: E,
            availability: _,
            activeMode: M,
            widgetApplicationId: R,
            overlayWidgetSize: P,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, hF.k)(s, R);
    let $ = m.type === eY.U.MAIN || (0, e6.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tE.A], () => ({
            mobile: tE.A.isBuilderPreviewMobile(),
            landscape: tE.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? hQ.aX.LANDSCAPE : hQ.aX.PORTRAIT), (h0 = e));
                else {
                    if (h0 !== e) return;
                    ((l = hQ.aX.UNHANDLED), (h0 = null));
                }
                cl.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nD.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nD.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, eX.yf)(_, M),
        G = null != d && (0, e6.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, t_.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, e6.Mm)(t)) e.id !== l.current && (0, e3.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mR), (0, eG.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mR && (0, eG.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            if (null != s)
                return (
                    hK ||
                        ((hK = !0),
                        rG.A.addChangeListener(hW),
                        tS.Ay.addChangeListener(hW),
                        mj.A.addChangeListener(hW),
                        tE.A.addChangeListener(hW),
                        eU.A.addChangeListener(hW),
                        (0, eE.W3)(hW),
                        hW()),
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
        z = (0, tJ.P)({ maxWidth: U, minWidth: 450 }),
        B = j || $;
    return (0, i.jsx)("div", {
        className: h5.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: h5.LB,
            children: (0, i.jsx)(h7, {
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
                mainClassName: null == p ? void 0 : o()(h5.ez, { [h5.zt]: j }),
                content: (0, i.jsx)(hN, {
                    applicationId: d,
                    previewApplicationId: f,
                    surface: m,
                    frameLaunchParams: h,
                    backgroundPreviewSurfaces: g,
                    previewReady: I,
                    previewGate: N,
                    availability: _,
                    activeMode: M,
                    widgetApplicationId: R,
                    overlayWidgetSize: P,
                    projectId: s,
                    paused: T,
                    onResume: L,
                    renderFrameOverlay: (e) =>
                        (0, i.jsx)(mM, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && B
                        ? (0, i.jsx)("div", {
                              className: j ? o()(h5.v7, { [h5.z4]: z, [h5.iu]: z && null != x }) : h5.LL,
                              children: (0, i.jsx)(tY.A, {
                                  sidebarType: tY.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: h5.cO,
                                      children: A
                                          ? (0, i.jsx)(f6, { projectId: s, onClose: C ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mb.Ay, { projectId: s }),
                                                    (0, i.jsx)(h8, { projectId: s, onClose: y }),
                                                    (0, i.jsx)("div", {
                                                        className: h5.cb,
                                                        children: (0, i.jsx)(
                                                            d$,
                                                            {
                                                                projectId: s,
                                                                restoreState: S,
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
function h8(e) {
    let { projectId: t, onClose: n } = e,
        l = ej.intl.string(eb.default.vLoFRs),
        r = ej.intl.string(eb.default.JD6Oit);
    return (0, i.jsx)(tZ.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(h4, { projectId: t }),
                (0, i.jsx)(tZ.Ay.Icon, { icon: tX.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(tZ.Ay.Title, { children: l }),
    });
}
var h9 = n(473935),
    ge = n(785389),
    gt = n(889558),
    gn = n(860402);
let gl = new Set();
var gr = n(127139),
    gi = n(256616),
    ga = n(719588),
    gs = n(273569);
function gu(e) {
    (0, ep.P0)({ text: e, variant: "critical" });
}
function go(e) {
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
        g = (0, ga.A)(t, n),
        p = (0, sZ.CU)(t),
        x = (0, tD.UC)(t),
        { pending: v, connect: b } = (function (e, t) {
            let [n, l] = a.useState(gl),
                r = a.useRef(gl),
                i = a.useCallback((e) => {
                    ((r.current = (0, ge.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, ge.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, gn.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gt.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, ge.rq)(l.error)
                                              ? ej.intl.string(eb.default["jCQ/1B"])
                                              : ej.intl.string(eb.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, gu),
        j = (0, c.bG)([rF.A], () => rF.A.getDeclaredConnections(t), [t]),
        y = (function (e) {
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
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, ge.Xl)(j), [j]), connectPending: v }),
        w = a.useMemo(() => new Map(j.map((e) => [e.type, e])), [j]);
    return (0, i.jsxs)(tn.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(tl.rX, {
                      children: (0, i.jsx)(tl.Dr, { id: "remix", label: ej.intl.string(eb.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(tl.rX, {
                children: [
                    r
                        ? (0, i.jsx)(tl.Dr, {
                              id: "move",
                              label: ej.intl.string(eb.default.J9OF2X),
                              action: () => (0, gs.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(tl.Dr, { id: "export", label: ej.intl.string(eb.default.WsEEP7), action: s }),
                    (0, i.jsx)(tl.Dr, { id: "history", label: ej.intl.string(eb.default["3hIVou"]), action: u }),
                ],
            }),
            cN.p5 || null != d
                ? (0, i.jsxs)(tl.rX, {
                      children: [
                          cN.p5
                              ? (0, i.jsx)(tl.Dr, {
                                    id: "copy-link",
                                    label: ej.intl.string(ej.t.WqhZss),
                                    icon: rf.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rf.LinkIcon },
                                    action: () => (0, gr.V)(l, t),
                                })
                              : null,
                          cN.p5
                              ? (0, i.jsx)(tl.Dr, {
                                    id: "copy-project-id",
                                    label: ej.intl.string(eb.default["nm/zuU"]),
                                    icon: h9.IdIcon,
                                    leadingAccessory: { type: "icon", icon: h9.IdIcon },
                                    action: () => (0, gr.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(tl.sL, {
                                    id: "debug",
                                    label: ej.intl.string(eb.default.Mt5k9d),
                                    leftIcon: cI.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cI.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || y.length > 0
                ? (0, i.jsxs)(tl.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(tl.Dr, {
                                    id: "connect-tool",
                                    label: ej.intl.string(eb.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          y.map((e) =>
                              (0, i.jsx)(
                                  tl.Dr,
                                  {
                                      id: e.id,
                                      label: e.label,
                                      disabled: e.disabled,
                                      dontCloseOnAction: !0,
                                      action: () => {
                                          let t = null == e.connectionType ? null : w.get(e.connectionType);
                                          null != t && b(t);
                                      },
                                  },
                                  e.id,
                              ),
                          ),
                      ],
                  })
                : null,
            r
                ? (0, i.jsxs)(tl.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(tl.Dr, {
                                    id: "unpublish",
                                    label: ej.intl.string(eb.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = tS.Ay.getProject(t);
                                        null != e && (0, gi.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(tl.Dr, {
                              id: "delete",
                              label: ej.intl.string(ej.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != x
                ? (0, i.jsx)(tl.rX, {
                      children: (0, i.jsx)(tl.Dr, {
                          id: "unpublish-from-server",
                          label: ej.intl.string(eb.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = tS.Ay.getProject(t);
                              null != e && (0, tz.A)({ project: e, target: x, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function gc(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tr.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(go, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(j.A.Icon, {
                ref: t,
                icon: aX.MoreHorizontalIcon,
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
var gd = n(663417),
    gf = n(31300),
    gm = n(646270),
    gh = n(831453),
    gg = n(358618),
    gp = n(70688),
    gx = n(80291),
    gv = n(64656),
    gb = n(100663),
    gj = n(152916),
    gy = n(65051),
    gw = n(113494),
    gk = n(86147),
    gA = n(729475),
    gC = n(12470),
    gS = n(811893),
    gI = n(387758),
    gN = n(715482),
    gE = n(429582),
    g_ = n(475815);
function gM(e) {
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
            let n = (0, hM.cR)(e?.id ?? null),
                l = (0, eE.Zv)(t),
                r = (0, c.bG)(
                    [hp.A, mj.A],
                    () => null != e && hp.A.getWindowOpen(ly.MLl.ACTIVITY_POPOUT) && mj.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, t_.x1)(e) || r || l) return null;
            let i = (0, hM.fl)(e.id);
            return null != i && (0, g_.Ub)(i) ? { active: n, toggle: () => (0, hM.U8)(e.id) } : null;
        })(s, t),
        m = n ? mP.PlayIcon : gw.PauseIcon,
        h = f?.active === !0 ? gk.FullscreenExitIcon : gA.FullscreenEnterIcon,
        g = o ? gC.WindowReturnIcon : gS.WindowLaunchIcon,
        p = ej.intl.string(eb.default.WjdaFw),
        x = (0, hG.UJ)(t),
        v = null != x ? (0, gE.FO)(x) : null;
    return (0, i.jsx)(tn.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(tl.rX, {
            children: [
                (0, i.jsx)(tl.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ej.intl.string(n ? eb.default.ZKd2Cw : eb.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(tl.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ej.intl.string(f.active ? ej.t.Z7MyNB : ej.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(tl.Dr, {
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
                    ? (0, i.jsx)(tl.Dr, {
                          id: "open-devtools",
                          icon: gI.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gI.AngleBracketsIcon },
                          label: ej.intl.string(eb.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gR(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tr.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tr.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gM, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(tZ.Ay.Icon, {
                ref: t,
                icon: gN.ChevronLargeDownIcon,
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
var gP = n(705609);
function gT(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(tZ.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gL(e) {
    let t,
        n,
        l,
        r,
        a,
        s,
        u,
        o,
        d,
        {
            project: f,
            toolbar: m,
            activeMode: h,
            activeTarget: g,
            onCloseApp: p,
            onAdd: v,
            widgetRefreshApplicationId: b,
            previewPaused: j,
            onTogglePreviewPaused: w,
            onTogglePopout: k,
            poppedOut: A,
            agentDrivingPreview: C,
            previewControlsBlocked: S,
            blockedPreviewControlLabel: I,
            previewPanelId: N,
            editToggle: E,
        } = e,
        {
            previewTargetOptions: _,
            handleSelectPreviewTarget: M,
            previewFrame: R,
            refreshFrame: P,
            isRefreshing: T,
            handleRefresh: L,
            mobilePreview: $,
            mobilePreviewLabel: D,
            handleToggleMobilePreview: O,
            landscapePreview: q,
            rotatePreviewLabel: F,
            handleRotatePreview: G,
        } = m,
        U = "frame" === h,
        z = (0, gv.A)(R?.id),
        { pending: B, refresh: K } = (0, gx.A)(b),
        W = eh(f.id) && !j,
        H =
            ((t = (0, tG.A)(f)),
            (n = (0, sW.fL)(f)),
            (l = f?.application_id ?? null),
            (r = f?.id ?? null),
            (s = null != (a = g?.mode === "frame" && g.surface === eY.U.APP_CHANNEL ? g : null)),
            (u = a?.view?.id ?? null),
            (o = a?.appChannel ?? null),
            (d = (0, c.bG)(
                [lx.A, o5.A, y.default, lv.A, tO.A],
                () => {
                    if (!t || !s || null == n || null == l || null == r) return null;
                    let e = tO.A.getPublishStatus(r)?.views?.mounts.appChannels ?? [],
                        i = Object.values(lx.A.getMutableGuildChannelsForGuild(n))
                            .filter(
                                (e) =>
                                    e.type === ly.rbe.GUILD_APP &&
                                    e.application_id === l &&
                                    o5.A.can(ly.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != u) {
                        let t = e.filter((e) => e.view === u),
                            n = i.find((e) =>
                                t.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lp.m1)(e, y.default, lv.A) === (0, gy.A)(l);
                                }),
                            );
                        return n?.id ?? null;
                    }
                    if (null != o) {
                        let e = (0, gy.A)(o);
                        return i.find((t) => (0, lp.m1)(t, y.default, lv.A) === e)?.id ?? null;
                    }
                    return i[0]?.id ?? null;
                },
                [t, s, n, l, r, u, o],
            )),
            t
                ? g?.mode === "widget"
                    ? { type: "profile" }
                    : null != n && null != d
                      ? { type: "app_channel", guildId: n, channelId: d }
                      : null
                : null),
        V = U ? (0, gj.A)(R) : null,
        X = null;
    "widget" === h
        ? null != b &&
          (X = (0, i.jsx)(gT, {
              icon: gd.RefreshIcon,
              label: ej.intl.string(eb.default["/nOi5n"]),
              disabled: B,
              onClick: K,
          }))
        : (0, t_.x1)(P) &&
          (X = (0, i.jsx)(gT, {
              icon: gd.RefreshIcon,
              label: ej.intl.string(eb.default.FZIHQN),
              disabled: T,
              onClick: L,
          }));
    let Y = I(D),
        Z = I(F),
        J = null != E || null != X || U || z;
    return (0, i.jsxs)("div", {
        className: gP.M0,
        children: [
            (0, i.jsx)(tw, { targets: _, activeTarget: g, projectName: f.name, onSelect: M, onAdd: v, panelId: N }),
            (0, i.jsxs)("div", {
                className: gP.o1,
                children: [
                    null != H
                        ? (0, i.jsx)(tt.D, {
                              className: gP.ho,
                              onClick: () =>
                                  (function (e) {
                                      if ("app_channel" === e.type)
                                          return void (0, o6.pX)(ly.BVt.CHANNEL(e.guildId, e.channelId));
                                      let t = y.default.getCurrentUser()?.id;
                                      null != t && (0, gb.openUserProfileModal)({ userId: t, appContext: ly.BRT.APP });
                                  })(H),
                              children: (0, i.jsx)(x.E, {
                                  variant: "body-sm/medium",
                                  color: "none",
                                  children: ej.intl.string(ej.t["3xjX0U"]),
                              }),
                          })
                        : null,
                    J
                        ? (0, i.jsxs)("div", {
                              className: gP.Io,
                              children: [
                                  E,
                                  U
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(gT, {
                                                    icon: $ ? gf.ScreenIcon : gm.MobilePhoneIcon,
                                                    label: Y,
                                                    disabled: S,
                                                    onClick: O,
                                                }),
                                                $
                                                    ? (0, i.jsx)(tZ.Ay.Icon, {
                                                          icon: gh.RotateIcon,
                                                          tooltip: Z,
                                                          "aria-label": Z,
                                                          role: "switch",
                                                          "aria-checked": q,
                                                          selected: q,
                                                          disabled: S,
                                                          onClick: G,
                                                      })
                                                    : null,
                                            ],
                                        })
                                      : null,
                                  X,
                                  null != V
                                      ? (0, i.jsx)(gT, {
                                            icon: V.muted ? gg.VoiceXIcon : tu.VoiceNormalIcon,
                                            label: V.label,
                                            onClick: V.toggle,
                                        })
                                      : null,
                                  z
                                      ? (0, i.jsx)(gT, {
                                            icon: gp.DoorExitIcon,
                                            label: ej.intl.string(eb.default["/TlGcK"]),
                                            onClick: p,
                                        })
                                      : null,
                                  U
                                      ? (0, i.jsx)(gR, {
                                            projectId: f.id,
                                            previewPaused: j,
                                            pauseDisabled: !j && C,
                                            onTogglePreviewPaused: w,
                                            drawing: W,
                                            fullscreenFrame: j ? null : R,
                                            onTogglePopout: k,
                                            poppedOut: A,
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
var g$ = n(845079),
    gD = n(631417);
function gO(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = ej.intl.string(eb.default.FzfmQ8);
    return (0, i.jsx)(j.A, {
        hideSearch: !0,
        toolbar: n,
        className: gD.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: gD.QF,
            children: [
                null == r
                    ? (0, i.jsx)(s5.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: nu.A.colors.ICON_STRONG,
                          className: gD.Kk,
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
                    ? (0, i.jsx)(d.m, {
                          asContainer: !0,
                          text: u,
                          position: "bottom",
                          children: (0, i.jsx)(tt.D, {
                              className: gD.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(g$.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(j.A.Title, { className: gD.Qw, wrapperClassName: gD.DD, children: t }),
                s
                    ? (0, i.jsxs)(x.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: gD.qY,
                          children: [
                              (0, i.jsx)(lP.PencilIcon, {
                                  size: "xxs",
                                  color: nu.A.colors.ICON_SUBTLE,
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
var gq = n(606128),
    gF = n(323140);
function gG(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: v, guildId: k } = e,
        A = a.useContext(eO.A),
        [C] = a.useState(() => (null != A ? eF.A.getProjectView(A) : null)),
        [S, I] = a.useState(C?.chatOpen ?? !0),
        [N, E] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != A && (0, eq.g7)(A, { chatOpen: S, debugOpen: N });
    }, [A, S, N]);
    let _ = a.useCallback(
            (e) => {
                null != A && (0, eq.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        M = (0, eN.Qy)(),
        R = (0, e_.f)("ConjureSelectedProjectScreen"),
        P = a.useCallback(() => I(!0), []),
        T = a.useCallback(() => {
            (E(!1), I(!0));
        }, []),
        { restoreState: L, handleRestoreVersion: $ } = (function (e, t) {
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
                                                    (0, ep.P0)({
                                                        text: ej.intl.formatToPlainString(eb.default.Z4n6LX, {
                                                            title: (0, eT.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, e$.c)(o, r);
                                                null != e && (0, ep.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, ep.P0)({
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
        })(s, T),
        O = s?.id ?? null,
        F = (0, eD.bP)(),
        G = F?.blocking === !0 && F.projectId === O,
        {
            integrationStatus: U,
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
                    [tS.Ay, tC.A],
                    () => (null == l ? null : (tS.Ay.getIntegrationStatus(l) ?? tC.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, e2.YY)(u ?? void 0),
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
                            await (0, e2.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tA.CG)(l)?.catch(() => (0, tA.U1)(l, e.signal)) ?? (0, tA.U1)(l, e.signal));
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
            (0, c.bG)([tO.A], () => (null == O ? void 0 : tO.A.getPublishStatus(O)?.previewAppChannels), [O]) ??
            U?.preview_app_channels,
        X = (0, c.bG)([tO.A], () => (null == O ? void 0 : tO.A.getPublishStatus(O)?.views?.views), [O]),
        Y = (0, c.bG)([tO.A], () => (null == O ? null : (tO.A.getPublishStatus(O)?.publishState ?? null)), [O]),
        Z = (0, c.bG)(
            [eA.Ay],
            () => {
                if (null == O) return !1;
                let e = eA.Ay.getConnState(O);
                return "failed" === e || "closed" === e;
            },
            [O],
        ),
        J = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id),
        Q = (0, c.bG)([eA.Ay], () => null != O && eA.Ay.isAccessRefused(O, J), [O, J]),
        {
            availability: ee,
            activeMode: et,
            setMode: en,
            frameSurface: es,
            frameSurfaceOptions: eu,
            setFrameSurface: ef,
            appChannel: em,
            setAppChannel: ek,
            view: eC,
            setView: eS,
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
                    previewAppChannels: f = e8,
                    previewViews: m = e9,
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
                N = (0, c.bG)([e5.default], () => e5.default.getId()),
                { applicationWidgetConfig: E } = (0, e1.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, eX.yZ)({
                    widgetTop: _?.[e0.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[e0.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[e0.m.MINI_PROFILE] != null,
                }),
                R = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: P } = (0, e2.YY)(n ?? void 0),
                T = null != n && P?.bot?.id != null,
                { data: L, isLoading: $ } = (0, e2.YY)(t ?? void 0),
                D = l || (0, e4.X)(L),
                O = null != t && $ && null == L,
                q = (0, eX.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: R, hasBotDm: T },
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
                U = a.useMemo(() => (0, e7.ku)(r, m), [r, m]),
                {
                    frameSurface: z,
                    view: B,
                    appChannel: K,
                } = (0, e7.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = B?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, e6.sY)(t, z, W);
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
                        n = U.map(e7.BR),
                        l = !F && (0 === e.length || U.includes(eY.U.MAIN));
                    for (let r of (0, e6.Mm)(t)) {
                        let t = (0, e6._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === eY.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e3.r)(r.id);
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
            declaredActivity: H,
            previewSupportedSurfaces: s?.preview_supported_surfaces,
            installScope: s?.install_scope ?? null,
            ownerAuthorizationRevoked: U?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: U?.test_app_authorization_missing === !0,
            supportsOverlay: s?.preview_supported_surfaces?.includes(ez.q7.OVERLAY) === !0,
            previewAppChannels: V,
            previewViews: X,
            initialSelection: C?.previewSelection,
            onSelectionChange: _,
        }),
        eW = eH(s);
    ((0, eV.x)(O, (e) => {
        ee.modes.includes(e) && en(e);
    }),
        eI(O, () => {
            (I(!0), E(!0));
        }));
    let eZ = ee.modes.includes("frame"),
        eJ = (0, c.bG)([eU.A], () => eU.A.isPaused(O), [O]),
        eQ = (function (e) {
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
                x = (0, c.bG)([tE.A], () => tE.A.isBuilderPreviewMobile()),
                v = ej.intl.string(x ? eb.default.tKGF0Q : eb.default.peqEOY),
                b = a.useCallback(() => (0, eG.GG)(!x), [x]),
                j = (0, c.bG)([tE.A], () => tE.A.isBuilderPreviewLandscape()),
                y = ej.intl.string(j ? eb.default.tunI2l : eb.default.DoNdjA),
                w = a.useCallback(() => (0, eG.Lw)(!j), [j]),
                k = (0, e6.jS)(t),
                A = o?.customId,
                C = a.useMemo(() => (0, e6.Op)(k, r, A), [k, r, A]),
                S = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, e6.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tN.A)(t?.preview_application_id ?? null, C),
                N = (0, tN.A)(t?.preview_application_id ?? null, t_.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, t_.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, e6.Mm)(E.applicationId))
                            (0, t_.x1)(e) && !e.data.proxyTicketRefreshing && tI.A.refreshProxyTicket(e.id);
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
            frameSurfaceOptions: eu,
            previewAppChannels: V,
            previewViews: X,
            frameLaunchParams: eB,
            setMode: en,
            setFrameSurface: ef,
            setAppChannel: ek,
            setView: eS,
        }),
        { previewSurface: te, backgroundPreviewSurfaces: tt, previewFrame: tr } = eQ,
        ti = (0, b.A)(tr),
        ta = eZ && !eJ,
        ts = eh(O),
        tu = ti.isPoppedOut ? eb.default.pmkK8i : eJ ? eb.default.Yet11p : null,
        to = null != tu;
    function tc(e) {
        return null == tu ? e : ej.intl.formatToPlainString(tu, { label: e });
    }
    let td = a.useCallback(() => I(!1), []),
        {
            designFeedbackActive: tf,
            designFeedbackToggleRef: tm,
            agentDrivingPreview: th,
            designFeedbackLabel: tg,
            handleToggleDesignFeedback: tp,
        } = (function (e, t, n) {
            let { active: l } = z(e);
            a.useEffect(() => {
                null != e && l && !t && q(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eE.Zv)(e),
                s = ej.intl.string(i ? eb.default.Sme0T0 : l ? eb.default.vn5Rzu : eb.default["cl/Jyl"]),
                u = a.useCallback(() => {
                    if (null != e) {
                        if (l) return void q(e);
                        (n(), D(e));
                    }
                }, [e, l, n]);
            return {
                designFeedbackActive: l,
                designFeedbackToggleRef: r,
                agentDrivingPreview: i,
                designFeedbackLabel: s,
                handleToggleDesignFeedback: u,
            };
        })(O, ta && (!ti.isPoppedOut || ts), T),
        [tx] = a.useState(() => w.isPlatformEmbedded && (0, tk.qM)());
    a.useEffect(() => {
        null != O && ts && !ta && ec(O);
    }, [O, ts, ta]);
    let tv = a.useCallback(() => {
            null != O &&
                (T(),
                (function (e) {
                    let t = ei(e);
                    if (null != t) {
                        t.active || ea(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = el.getState();
                    el.setState({ byProject: { ...n, [e]: er } });
                })(O),
                ed(O, "marker"));
        }, [O, T]),
        tb = a.useCallback(
            (e) => {
                if (null != O) {
                    T();
                    for (let t of ((ey = { projectId: O, text: e }), ew)) t();
                }
            },
            [O, T],
        ),
        ty = a.useCallback(() => {
            null != O && eo(O);
        }, [O]),
        tw =
            to && !ts
                ? tc(ej.intl.string(eb.default["XWU+XF"]))
                : ej.intl.string(ts ? eb.default.tuQ5f3 : th ? eb.default.agwlrD : eb.default["XWU+XF"]),
        tT = to ? tc(ej.intl.string(eb.default["cl/Jyl"])) : tg,
        tL = a.useCallback(() => {
            E((e) => !e && (I(!0), !0));
        }, []),
        tH = a.useCallback(() => E(!1), []),
        tX = a.useCallback(() => {
            null != O && (0, eG._j)(O);
        }, [O]),
        tY = a.useCallback(() => {
            null != O && (eJ ? (0, eG._j)(O) : (0, eG.di)(O, tr?.id));
        }, [O, eJ, tr?.id]),
        tZ = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = tr?.id), (0, eA.Bn)(e), (0, e3.r)(t), (0, eG.rO)(e)), v());
        }, [s, tr?.id, v]),
        tJ =
            ((t = (0, ev.z)(s)),
            (l = a.useCallback(
                (e) => {
                    if (null == s) return;
                    let t = s.id,
                        n = (0, ex.vt)(e);
                    null != n
                        ? (0, ep.P0)({ text: n, variant: "critical" })
                        : (0, eg.A)({
                              title: ej.intl.formatToPlainString(eb.default["Gm+u1+"], { name: s.name }),
                              subtitle: ej.intl.string(eb.default.M7H3sJ),
                              confirmText: ej.intl.string(eb.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  P();
                                  try {
                                      await (0, ex.Hj)(t, e, ej.intl.string(eb.default.Owerd3));
                                  } catch {
                                      (0, ep.P0)({ text: ej.intl.string(eb.default["Q+l4Hv"]), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, P],
            )),
            { onExport: t, onImport: (r = (0, ex.yN)(l)).open, importInput: r.input }),
        tQ = a.useCallback(async () => {
            null != O && (await (0, tM.vL)(O, k));
        }, [k, O]),
        t0 = (function (e, t) {
            let n = (0, c.bG)([tR.A], () => (null == e ? null : tR.A.getPrompt(e)), [e]),
                [l, r] = a.useState(!1),
                i = n?.id ?? null,
                s = a.useCallback(async () => {
                    if (null != e && null != i) {
                        r(!0);
                        try {
                            await (0, tM.vL)(e, t);
                        } finally {
                            r(!1);
                        }
                        (0, tP.aS)(e) && (0, tP.xy)(e, i, "added");
                    }
                }, [i, t, e]),
                u = a.useCallback(() => {
                    null != e && null != i && (0, tP.xy)(e, i, "skipped");
                }, [i, e]);
            return a.useMemo(
                () => (null == n ? null : { prompt: n, adding: l, onAddBot: s, onDismiss: u }),
                [n, l, s, u],
            );
        })(O, k),
        t1 = (t0?.adding ?? !1) || B,
        t2 = (0, eX.aN)(et, {
            installScope: s?.install_scope ?? null,
            previewReady: W,
            integrationInstalled: U?.integration_installed ?? null,
        })
            ? { type: "bot_install", onAddBot: t0?.onAddBot ?? tQ, loading: t1 }
            : K && null == U
              ? { type: "checking" }
              : void 0,
        t3 =
            null == t0
                ? null
                : (0, i.jsx)(t$, {
                      reason: t0.prompt.reason,
                      loading: t1,
                      onAddBot: t0.onAddBot,
                      onDismiss: t0.onDismiss,
                  }),
        t4 = (0, c.bG)([tS.Ay], () => null != O && tS.Ay.isProjectDeleting(O), [O]);
    a.useEffect(() => {
        ((null == s && u) || t4) && v();
    }, [s, u, t4, v]);
    let {
            publishOptions: t5,
            publish: t7,
            state: t6,
            variant: t8,
            text: t9,
            hint: ne,
            pendingChanges: nt,
        } = (0, tB.A)(O, k, K || B),
        nn = (0, tF.A)(O, t7, t5),
        nl = (0, tD.UC)(O),
        nr = (0, tG.A)(s),
        ni = a.useCallback(() => {
            null != s && (0, tK.A)(s, k);
        }, [s, k]),
        na = "frame" === et && !eJ && (0, t_.x1)(tr) && (ti.isPoppedOut || ti.canPopout),
        ns = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: L?.status === "restoring",
                    onRestoreVersion: (e, t) => $(e, t, !0),
                }),
                    (0, eP.mM)(async () => {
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
        }, [s, L?.status, $]);
    (0, eR.z)(O, ns);
    let nu = null == s || Q ? void 0 : () => (0, tW.A)(s.id, { guildId: k, isPreview: !0, publishOptions: t5 }),
        no = ee.modes.includes("widget") && "available" === ee.profileState ? eK : null,
        nc =
            null == t7 || null == s
                ? null
                : (0, i.jsx)("div", {
                      className: gF.As,
                      onMouseDown:
                          null == O || t7.disabled
                              ? void 0
                              : (e) => {
                                    0 === e.button && (0, tq.dx)(O);
                                },
                      onContextMenu:
                          null == nl
                              ? void 0
                              : (e) => {
                                    (0, tU.jA)(e, () =>
                                        (0, i.jsx)(tn.W, {
                                            "data-menu-migrated": !0,
                                            navId: `conjure-publish-actions-${s.id}`,
                                            "aria-label": ej.intl.string(ej.t.ogxXGq),
                                            onClose: tU.Z_,
                                            onSelect: tU.Z_,
                                            children: (0, i.jsx)(tl.Dr, {
                                                id: "unpublish-from-server",
                                                label: ej.intl.string(eb.default.mS61Dm),
                                                color: "danger",
                                                action: () => (0, tz.A)({ project: s, target: nl, action: "remove" }),
                                            }),
                                        }),
                                    );
                                },
                      children: (0, i.jsx)(d.m, {
                          text: ne,
                          children: (0, i.jsx)(f.$, {
                              size: "sm",
                              variant: t8,
                              icon: "publishing" === t6 ? gU : void 0,
                              text: t9,
                              onClick: () => nn("header"),
                          }),
                      }),
                  }),
        nd = ej.intl.string(eb.default.FzfmQ8),
        nf = ej.intl.string(eb.default.xjJAQm),
        nm = (0, i.jsx)(gO, {
            title: s?.name ?? ej.intl.string(eb.default.G1WwgK),
            project: s,
            onOpenProjectSettings: nu,
            draft: nt,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: gF.FO,
                          children: [
                              null != nu
                                  ? (0, i.jsx)(j.A.Icon, {
                                        icon: m.SettingsIcon,
                                        tooltip: nd,
                                        "aria-label": nd,
                                        onClick: nu,
                                    })
                                  : null,
                              (0, i.jsx)(gc, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, tS.PV)(s),
                                  onExport: tJ.onExport,
                                  onHistory: ns,
                                  onConnectTool: R ? () => (0, eM.A)(s.id) : void 0,
                                  onToggleDebug: M ? tL : void 0,
                                  debugOpen: N,
                                  onRemix: nr && (0, tS.H_)(s) ? ni : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: gF.Cl,
                                  children: [(0, i.jsx)(tV, { projectId: s.id }), nc],
                              }),
                              S || Q
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: gF.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(j.A.Icon, {
                                                icon: h.PanelOpenIcon,
                                                tooltip: nf,
                                                "aria-label": nf,
                                                onClick: P,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        nh = a.useId(),
        ng = (function (e, t) {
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
        })(et, es, em, eC),
        np = eZ
            ? tx
                ? (0, i.jsx)(j.A.Icon, {
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tw,
                      "aria-label": tw,
                      role: "switch",
                      "aria-checked": ts,
                      selected: ts,
                      disabled: (to || th) && !ts,
                      onClick: ts ? ty : tv,
                  })
                : (0, i.jsx)(j.A.Icon, {
                      ref: tm,
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tT,
                      "aria-label": tT,
                      role: "switch",
                      "aria-checked": tf,
                      selected: tf,
                      disabled: to || th,
                      onClick: tp,
                  })
            : null,
        nx =
            null != s && (null == Y ? Z : "nothing_built" !== Y)
                ? (0, i.jsx)(gL, {
                      editToggle: np,
                      project: s,
                      toolbar: eQ,
                      activeMode: et,
                      activeTarget: ng,
                      onCloseApp: tZ,
                      onAdd: tb,
                      widgetRefreshApplicationId: no,
                      previewPaused: eJ,
                      onTogglePreviewPaused: tY,
                      onTogglePopout: na ? (ti.isPoppedOut ? ti.popIn : ti.popOut) : void 0,
                      poppedOut: ti.isPoppedOut,
                      agentDrivingPreview: th,
                      previewControlsBlocked: to,
                      blockedPreviewControlLabel: tc,
                      previewPanelId: nh,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(gF.nj, gq.T),
        children: [
            tJ.importInput,
            (0, i.jsx)("main", {
                className: gF.JX,
                children: G
                    ? (0, i.jsx)("div", {
                          className: gF.j5,
                          children: (0, i.jsx)("div", {
                              className: gF.sD,
                              children: (0, i.jsx)(p.D, {
                                  variant: "heading-lg/semibold",
                                  children: ej.intl.string(eb.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: gF.j5,
                            children: [
                                nm,
                                (0, i.jsxs)("div", {
                                    className: gF.sD,
                                    children: [
                                        (0, i.jsx)(p.D, {
                                            variant: "heading-lg/semibold",
                                            children: ej.intl.string(eb.default.G1WwgK),
                                        }),
                                        (0, i.jsx)(x.E, {
                                            variant: "body-md/normal",
                                            color: "text-muted",
                                            children: ej.intl.string(eb.default.fINulo),
                                        }),
                                        (0, i.jsx)(f.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: ej.intl.string(eb.default["WFJ/vb"]),
                                            onClick: () => (0, tA.EY)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : Q
                        ? (0, i.jsxs)("div", {
                              className: gF.j5,
                              children: [
                                  nm,
                                  (0, i.jsx)("div", {
                                      className: gF.sD,
                                      children: (0, i.jsx)(p.D, {
                                          variant: "heading-lg/semibold",
                                          children: ej.intl.string(eb.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(tM.bI.Provider, {
                              value: t5,
                              children: (0, i.jsx)(
                                  h6,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tm,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: te,
                                      frameLaunchParams: eB,
                                      backgroundPreviewSurfaces: tt,
                                      header: nm,
                                      controlBar: nx,
                                      previewPanelId: null == nx ? void 0 : nh,
                                      previewPanelLabelledBy: null == nx || null == ng ? void 0 : tj(nh, ng),
                                      chatOpen: S,
                                      onCloseChat: td,
                                      debugOpen: M && N,
                                      onCloseDebug: tH,
                                      onRestoreVersion: $,
                                      onImportProject: (0, tS.PV)(s) ? tJ.onImport : void 0,
                                      restoreState: L,
                                      previewReady: W,
                                      previewGate: t2,
                                      previewBanner: t3,
                                      availability: ee,
                                      activeMode: et,
                                      widgetApplicationId: eK,
                                      overlayWidgetSize: eW,
                                      previewPaused: eJ,
                                      onResumePreview: tX,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
function gU() {
    return (0, i.jsx)(v.y, { type: v.t.SPINNING_CIRCLE_SIMPLE, className: gF.Hv, itemClassName: gF.C5 });
}
