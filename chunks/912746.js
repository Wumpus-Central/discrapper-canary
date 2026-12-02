n.d(t, { A: () => g_ });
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
let P = Object.freeze({ active: !1, annotations: Object.freeze([]), context: null }),
    R = new Map(),
    T = new Set();
function L(e) {
    return R.get(e) ?? P;
}
function $(e, t) {
    for (let n of (t.active || 0 !== t.annotations.length ? R.set(e, t) : R.delete(e), [...T]))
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
    R.has(e) && $(e, P);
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
    let t = a.useCallback(() => (null == e ? P : L(e)), [e]);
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
    ej = n(792996),
    ey = n(540665);
let ew = new Set(),
    ek = null;
function eA(e, t) {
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
                ew.add(t),
                () => {
                    ew.delete(t);
                }
            );
        }, [e]));
}
var eC = n(400421),
    eS = n(573083),
    eI = n(971079),
    eN = n(61577),
    eE = n(686507),
    e_ = n(192308),
    eM = n(128761),
    eP = n(503922),
    eR = n(967008),
    eT = n(777847),
    eL = n(227007),
    e$ = n(398773),
    eD = n(735769),
    eO = n(513845),
    eq = n(802905),
    eF = n(951178);
let eG = { width: 320, height: 240 };
function eU(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eG;
}
function ez(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eB(e) {
    return eU(e?.preview_overlay_widget ?? null);
}
var eK = n(855859),
    eW = n(238490),
    eH = n(991690);
function eV(e) {
    return e
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "");
}
var eX = n(696645);
function eY(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
function eZ(e, t) {
    if ("bot" === e.mode) return ej.intl.string(eb.default.gThNz6);
    if ("frame" === e.mode && null != e.view) return e.view.name;
    if ("frame" === e.mode && e.surface === eH.U.APP_CHANNEL) {
        let n = e.appChannel ?? eV(t);
        if ("" !== n) return `#${n}`;
    }
    switch (e.mode) {
        case "frame":
            if (null != e.view) return e.view.name;
            return null == e.appChannel
                ? (0, eX.X)(e.surface)
                : ej.intl.formatToPlainString(eb.default["6xVl+N"], {
                      surface: (0, eX.X)(e.surface),
                      channel: e.appChannel,
                  });
        case "widget":
            return ej.intl.string(eb.default.y5GiL1);
        case "overlay":
            return ej.intl.string(eb.default["2940LX"]);
        case "bot":
            return ej.intl.string(eb.default.tjpaGN);
    }
}
var eJ = n(598748),
    eQ = n(294323),
    e0 = n(627363),
    e1 = n(457827),
    e2 = n(25451),
    e3 = n(46653),
    e4 = n(373677),
    e5 = n(754027);
let e7 = [],
    e6 = [];
var e8 = n(52724),
    e9 = n(323384),
    te = n(983851),
    tt = n(794083),
    tn = n(861004),
    tl = n(687966),
    tr = n(430392),
    ti = n(939249),
    ta = n(789645),
    ts = n(388155);
function tu(e, t) {
    return `${e}-tab-${eY(t).replace(/\s+/g, "-")}`;
}
function to(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
let tc = { [eH.U.APP_CHANNEL]: e9.AppsIcon, [eH.U.VOICE_CHANNEL]: te.VoiceNormalIcon, [eH.U.MAIN]: tt.ActivitiesIcon };
function td(e) {
    let { targets: t, activeTarget: n, projectName: l, onSelect: r, closableTarget: s, onClose: u, panelId: c } = e,
        f = null == n ? null : eY(n),
        m = null == s ? null : eY(s),
        h = t.findIndex((e) => eY(e) === m),
        g = t.some((e) => eY(e) === f) ? f : t.length > 0 ? eY(t[0]) : null,
        p = ej.intl.string(eb.default["/TlGcK"]),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null);
    a.useEffect(() => {
        let e = v.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [v]);
    let y = (function (e, t) {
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${ts.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(v, t);
    async function w(e) {
        let t,
            n = b.current;
        if (null == n) return;
        let l = (0, e8.C)({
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
    function k(e) {
        let t = v.current,
            n = e.currentTarget.closest(`.${ts.Mf}`);
        null != t && null != n && to(t, n);
    }
    a.useLayoutEffect(() => {
        let e = v.current,
            t = j.current;
        null != e && null != t && to(e, t);
    }, [f]);
    let A = h < 0 ? null : eZ(t[h], l);
    return (0, i.jsxs)("div", {
        ref: v,
        className: o()(ts.vR, { [ts.e$]: y.left, [ts.Rh]: y.right }),
        children: [
            (0, i.jsx)("div", {
                ref: b,
                className: ts.gj,
                role: "tablist",
                "aria-label": ej.intl.string(eb.default.I2ucou),
                children: t.map((e, t) => {
                    let n = eY(e),
                        a = n === f,
                        s = eZ(e, l),
                        u = (function (e) {
                            switch (e.mode) {
                                case "frame":
                                    return tc[e.surface];
                                case "widget":
                                    return tn.UserSquareIcon;
                                case "overlay":
                                    return tl.GameControllerIcon;
                                case "bot":
                                    return tr.RobotIcon;
                            }
                        })(e);
                    return (0, i.jsxs)(
                        "div",
                        {
                            ref: a ? j : void 0,
                            className: o()(ts.Mf, { [ts.yR]: a, [ts.P5]: t === h, [ts.h5]: h >= 0 && t > h }),
                            children: [
                                (0, i.jsxs)(ti.D, {
                                    id: tu(c, e),
                                    className: ts.eg,
                                    role: "tab",
                                    "aria-selected": a,
                                    "aria-controls": a ? c : void 0,
                                    tabIndex: n === g ? 0 : -1,
                                    onClick: () => r(e),
                                    onKeyDown: w,
                                    onFocus: k,
                                    children: [
                                        (0, i.jsx)(u, { size: "xs", color: "currentColor", className: ts.Ll }),
                                        (0, i.jsx)(x.E, {
                                            variant: "body-sm/medium",
                                            color: "none",
                                            lineClamp: 1,
                                            className: ts.Gn,
                                            children: s,
                                        }),
                                    ],
                                }),
                                (0, i.jsx)("span", { className: ts.Jp }),
                            ],
                        },
                        n,
                    );
                }),
            }),
            null != A
                ? (0, i.jsx)(d.m, {
                      position: "bottom",
                      text: p,
                      ariaHidden: !0,
                      children: (0, i.jsx)(ti.D, {
                          className: ts.b,
                          onClick: u,
                          "aria-label": `${p}, ${A}`,
                          children: (0, i.jsx)(ta.XSmallIcon, { size: "xs", color: "currentColor" }),
                      }),
                  })
                : null,
        ],
    });
}
var tf = n(27184),
    tm = n(233470),
    th = n(153207),
    tg = n(260498),
    tp = n(625180),
    tx = n(672929),
    tv = n(111534),
    tb = n(165610),
    tj = n(738604),
    ty = n(485104),
    tw = n(141299),
    tk = n(408278),
    tA = n(286630);
function tC(e) {
    let { reason: t, loading: n, onAddBot: l, onDismiss: r } = e,
        a = ej.intl.string(eb.default.sRzJdk),
        s = ej.intl.string(eb.default.fTN8Xq);
    return (0, i.jsxs)("section", {
        className: tA.v,
        "aria-label": a,
        children: [
            (0, i.jsxs)("div", {
                className: tA.P,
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
                children: (0, i.jsx)(tk.K, {
                    "aria-label": s,
                    icon: ta.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: r,
                    disabled: n,
                }),
            }),
        ],
    });
}
var tS = n(530165),
    tI = n(722701),
    tN = n(962998),
    tE = n(585412),
    t_ = n(811587);
function tM(e) {
    let t = e?.id,
        n = (0, c.bG)([tI.A], () => (null == t ? null : (tI.A.getPublishStatus(t)?.publishState ?? null)), [t]);
    return null != n ? (0, t_.l)(n) : (e?.supported_surfaces?.length ?? 0) > 0;
}
var tP = n(165862),
    tR = n(477782),
    tT = n(442433),
    tL = n(167483),
    t$ = n(719593),
    tD = n(95264),
    tO = n(616334),
    tq = n(265872);
function tF(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, c.cf)(
            [tg.Ay, tI.A],
            () => {
                let e = tg.Ay.getProject(t),
                    n = tI.A.getPublishStatus(t)?.publishState,
                    l = null != e && (0, tg.PV)(e);
                return { canShare: null != e && null != n && (l ? "nothing_built" !== n : (0, t_.l)(n)) };
            },
            [t],
        ),
        r = a.useRef(null);
    return l
        ? (0, i.jsx)(tq.Q, {
              targetElementRef: r,
              position: "bottom",
              align: "right",
              ignoreModalClicks: !0,
              renderPopout: async () => {
                  let { default: e } = await Promise.all([n.e(440720), n.e(159957), n.e(441532), n.e(838858)]).then(
                      n.bind(n, 958234),
                  );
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
var tG = n(450030),
    tU = n(812771),
    tz = n(58736),
    tB = n(743898),
    tK = n(333007),
    tW = n(621466),
    tH = n(775121),
    tV = n(989145),
    tX = n(81369),
    tY = n(826745),
    tZ = n(34595),
    tJ = n(470779);
function tQ(e) {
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
        } = (0, tZ.FM)({ projectId: t, surface: "design", onUploadFile: g }),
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
        className: o()(tJ.M0, { [tJ.ho]: E && !h, [tJ.ET]: h }),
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
                              className: tJ.Fg,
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
                                  className: tJ.tY,
                                  onClick: () => S.current?.click(),
                                  "aria-label": ej.intl.string(eb.default.lgvqSB),
                                  children: (0, i.jsx)(tX.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: tJ.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, i.jsx)(tY.y, {
                autoFocus: !0,
                rows: 1,
                className: tJ.hF,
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
                      className: tJ.ZO,
                      children: j.map((e) => (0, i.jsx)(tZ.Nl, { draft: e, onRemove: k }, e.localId)),
                  })
                : null,
        ],
    });
}
function t0(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function t1(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function t2(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = a.useState(() => (t ? t0(e()) : null));
    return (
        a.useEffect(() => {
            if (!t) return;
            function n() {
                let t = t0(e());
                l((e) => (t1(e, t) ? e : t));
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
var t3 = n(876798),
    t4 = n(48507),
    t5 = n(193885),
    t7 = n(744898),
    t6 = n(803656),
    t8 = n(241326),
    t9 = n(972213),
    ne = n(646514);
function nt(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function nn(e, t, n) {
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
let nl = nn("red", nt(ne.A.unsafe_rawColors.RED_400), () => ej.intl.string(eb.default.tvXfjt)),
    nr = [
        nl,
        nn("yellow", nt(ne.A.unsafe_rawColors.YELLOW_300), () => ej.intl.string(eb.default.FYuaJ1)),
        nn("green", nt(ne.A.unsafe_rawColors.GREEN_360), () => ej.intl.string(eb.default["Vv+paS"])),
        nn("blue", nt(ne.A.unsafe_rawColors.BLUE_345), () => ej.intl.string(eb.default.k9b1QJ)),
        nn("white", nt(ne.A.unsafe_rawColors.WHITE), () => ej.intl.string(eb.default["1sOXwH"])),
    ];
function ni(e) {
    return nr.find((t) => t.id === e) ?? nl;
}
var na = n(39416);
function ns(e) {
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
function nu(e) {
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
function no(e) {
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
function nc(e) {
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
let nd = ee.map((e) => nc(Math.min(16, e + 3))),
    nf = et.map((e) => nc(Math.min(16, e / 2.5))),
    nm = [eb.default.jZtZUr, eb.default.cTQdD0, eb.default.J3ucEg],
    nh = {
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
function ng(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, i.jsx)(d.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)("span", {
            className: na.z6,
            "data-active": l ? "" : void 0,
            children: (0, i.jsx)(t3.k, {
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
function np(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(d.m, {
        text: n,
        position: "left",
        children: (0, i.jsx)(tk.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function nx(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [s, u] = a.useState(!1),
        o = a.useCallback(() => u(!1), []),
        c = a.useCallback(() => u((e) => !e), []);
    return (0, i.jsxs)("div", {
        className: na.pr,
        onMouseEnter: () => u(!0),
        onMouseLeave: o,
        children: [
            n(c),
            s
                ? (0, i.jsx)("div", {
                      className: na.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(o),
                  })
                : null,
        ],
    });
}
function nv(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: a, onClear: s } = e,
        { tool: u, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = ni(n.colorId),
        h = nh[o],
        g = ej.intl.string(eb.default.hUm825),
        p = ej.intl.string(eb.default.n5IA3a),
        x = ej.intl.string(eb.default.r5dX6t),
        v = ej.intl.string(eb.default.VfYqDq);
    return (0, i.jsxs)("div", {
        className: na.t$,
        children: [
            (0, i.jsx)("div", {
                className: na.NT,
                children: (0, i.jsx)(ng, {
                    icon: nu,
                    label: ej.intl.string(eb.default.YtyKcM),
                    pressed: "pick" === u,
                    onClick: () => ed(t, "pick"),
                }),
            }),
            (0, i.jsxs)("div", {
                className: na.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": ej.intl.string(eb.default["0IAEFf"]),
                children: [
                    (0, i.jsx)(ng, {
                        icon: ns,
                        label: ej.intl.string(eb.default.qTOXqb),
                        pressed: "move" === u,
                        onClick: () => ed(t, "move"),
                    }),
                    (0, i.jsx)(ng, {
                        icon: t4.LettersIcon,
                        label: ej.intl.string(eb.default.AGb8aK),
                        pressed: "text" === u,
                        onClick: () => ed(t, "text"),
                    }),
                    (0, i.jsx)(nx, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(ng, {
                                icon: t5.PaintbrushThinIcon,
                                label: g,
                                pressed: "marker" === u,
                                onClick: () => {
                                    (ed(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            nd.map((n, l) =>
                                (0, i.jsx)(
                                    ng,
                                    {
                                        icon: n,
                                        label: ej.intl.string(nm[l]),
                                        pressed: "marker" === u && c === l,
                                        onClick: () => {
                                            (ea(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), O(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nx, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, i.jsx)(ng, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === u || "square" === u,
                                onClick: () => {
                                    (ed(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(nh).map((n) =>
                                (0, i.jsx)(
                                    ng,
                                    {
                                        icon: nh[n].icon,
                                        label: nh[n].label(),
                                        pressed: u === n,
                                        onClick: () => {
                                            (ed(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nx, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, i.jsx)(ng, {
                                icon: no,
                                label: p,
                                pressed: "eraser" === u,
                                onClick: () => {
                                    (ed(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            nf.map((n, l) =>
                                (0, i.jsx)(
                                    ng,
                                    {
                                        icon: n,
                                        label: ej.intl.string(nm[l]),
                                        pressed: "eraser" === u && d === l,
                                        onClick: () => {
                                            (ea(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), O(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, i.jsx)(nx, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, i.jsx)(np, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            nr.map((n) =>
                                (0, i.jsx)(
                                    ng,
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
                    (0, i.jsx)("div", { className: na.Gz, role: "separator" }),
                    (0, i.jsx)(np, {
                        icon: t7.UndoIcon,
                        label: ej.intl.string((0, w.cX)() ? eb.default["j/XmBQ"] : eb.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, i.jsx)(np, {
                        icon: t6.RedoIcon,
                        label: ej.intl.string((0, w.cX)() ? eb.default.C7jhpn : eb.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: a,
                    }),
                    (0, i.jsx)(np, {
                        icon: t8.TrashIcon,
                        label: ej.intl.string(eb.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: s,
                    }),
                    (0, i.jsx)("div", { className: na.Gz, role: "separator" }),
                    (0, i.jsx)(np, { icon: t9.XLargeIcon, label: ej.intl.string(eb.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let nb = ne.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    nj = ne.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    ny = ne.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function nw(e, t, n) {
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
                    (e.strokeStyle = ny),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function nk(e) {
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
let nA = { dx: 0, dy: 0 },
    nC = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    nS = 1;
function nI(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        s = null != n && n === l ? t : null,
        u = el.useState((e) => (null == s ? null : (e.byProject[s] ?? null))),
        { active: o } = z(s),
        c = (0, e_.Rv)(),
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
        let t = await (0, tf.wn)(e);
        if (null != t) return t;
        function n() {
            f(!1);
        }
        (0, tK.flushSync)(() => f(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, tf.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (a.useEffect(() => {
        if (null != s) return (es(s, h), () => es(s, null));
    }, [s, h]),
    null == s || null == u || !u.active || c)
        ? null
        : (0, i.jsx)(nN, { projectId: s, state: u, capturing: d, resolveIframe: r });
}
function nN(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        s = t2(r),
        [u, o] = a.useState(null),
        [c, d] = a.useState(0),
        [f, m] = a.useState(null),
        [h, g] = a.useState(nA),
        p = a.useRef(null),
        x = a.useRef(null),
        v = a.useRef(null),
        b = a.useRef(null),
        j = a.useRef(null),
        { tool: y, history: w } = n,
        k = ni(n.colorId),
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
                                  i(n, `fill="none" stroke="${nj}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${nb}" stroke-width="2"`),
                                  i(3, `fill="${t ?? nb}" stroke="${nj}" stroke-width="1"`),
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
        nw(r, null == u ? a : [...a, u], { width: s.width, height: s.height });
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
                id: `mark-${nS++}`,
                kind: "text",
                color: k.value,
                size: 20 / s.width,
                at: e.at,
                text: e.value.trim(),
            };
            (X(n, s) && ef(t, { type: "commit", shape: n }), o(null), em(t));
        }, [t, k, s]),
        R = a.useCallback(() => {
            ((j.current = null), o(null), em(t));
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
                                id: `mark-${nS++}`,
                                kind: "erase",
                                width: et[n.eraserSize] / s.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${nS++}`,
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
                                id: `mark-${nS++}`,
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
                ((b.current = null), g(nA), ef(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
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
                    (0, tW.Cw)((0, tW.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = nC[s];
                null != u && (e.preventDefault(), ed(t, u));
            }
            return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
        }, [t]),
        a.useEffect(() => {
            if (A) return (tH.A.disable(), () => tH.A.enable());
        }, [A]),
        null == s)
    )
        return null;
    let U = Math.max(8, s.left - c - 8),
        z = null == N ? null : J(null == b.current ? N : H(N, h.dx, h.dy), s);
    return (0, tK.createPortal)(
        (0, i.jsxs)("div", {
            children: [
                (0, i.jsx)("div", {
                    className: na.qe,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "aria-hidden": !0,
                }),
                (0, i.jsxs)("div", {
                    className: na.Pw,
                    style: { left: s.left, top: s.top, width: s.width, height: s.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, i.jsx)("canvas", {
                            ref: p,
                            className: na.Ji,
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
                                  className: na.r1,
                                  style: { left: z.x, top: z.y, width: z.width, height: z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsx)("span", { className: na.p$, "data-corner": "nw" }),
                                      (0, i.jsx)("span", { className: na.p$, "data-corner": "ne" }),
                                      (0, i.jsx)("span", { className: na.p$, "data-corner": "sw" }),
                                      (0, i.jsx)("span", { className: na.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == u
                    ? null
                    : (0, i.jsx)(tQ, {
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
                          onUploadFile: (e) => (0, tV.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== u.value.trim(),
                          closing: !1,
                      }),
                (0, i.jsx)("div", {
                    ref: x,
                    className: na.ej,
                    style: { left: U, top: s.top },
                    "data-conjure-edit-rail": "",
                    children: (0, i.jsx)(nv, { projectId: t, state: n, onExit: D, onUndo: O, onRedo: q, onClear: F }),
                }),
            ],
        }),
        document.body,
    );
}
var nE = n(308081),
    n_ = n(516521),
    nM = n(683071),
    nP = n(65593),
    nR = n(218394),
    nT = n(115982),
    nL = n(886540);
function n$(e) {
    return !(0, nL.BL)(e) && !0 !== e.stopRequested;
}
var nD = n(104317),
    nO = n(643278),
    nq = n(566424),
    nF = n(683063),
    nG = n(140735),
    nU = n(847374),
    nz = n(320448),
    nB = n(138212);
function nK(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: a, ...s } = e;
    return (0, i.jsxs)("section", {
        className: o()(nB.Nr, r),
        ...s,
        children: [
            (0, i.jsxs)("header", {
                className: o()(nB.wx, null != n && nB.o5, a),
                children: [
                    (0, i.jsx)(x.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                    n,
                ],
            }),
            l,
        ],
    });
}
var nW = n(148590);
function nH(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function nV(e) {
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
        b = h ? nU.ChevronSmallDownIcon : nz.ChevronSmallRightIcon,
        j = null != n || l;
    return (0, i.jsxs)(nK, {
        ...f,
        title: t,
        trailing: j
            ? (0, i.jsxs)("span", {
                  className: nW.ZY,
                  children: [
                      n,
                      l
                          ? (0, i.jsx)(ti.D, {
                                className: nW.L$,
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
        headerClassName: h ? void 0 : nW.RG,
        "data-superseded": l ? "true" : void 0,
        children: [c, (0, i.jsx)("div", { id: m, className: o()(nW.rf, u), hidden: !h, children: d })],
    });
}
var nX = n(883646);
let nY = [];
function nZ(e) {
    let { status: t } = e;
    return (0, i.jsxs)("span", {
        className: o()(nX.xL, {
            [nX.Vb]: "in_progress" === t,
            [nX.cT]: "completed" === t,
            [nX.GZ]: "unfinished" === t,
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
                className: nX.Qd,
                itemClassName: nX.xB,
                "aria-hidden": !0,
            }),
            (0, i.jsx)("svg", {
                className: nX.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, i.jsx)("path", { className: nX.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function nJ(e) {
    let { agents: t, active: n } = e,
        l = a.useMemo(() => (n ? t : nY), [n, t]),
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
        className: nX.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            g.map((e) => {
                let { key: t, mark: n, name: l, task: a } = e,
                    { Illocon: s } = n;
                return (0, i.jsx)(
                    nF.u,
                    {
                        asset: (0, i.jsx)(s, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: a,
                        position: "top",
                        children: (0, i.jsx)("span", {
                            className: nX.MA,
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
                      className: nX.qA,
                      children: `+${p}`,
                  })
                : null,
        ],
    });
}
function nQ(e) {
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
            ((t = (r ?? nY).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? nY),
                [t],
            ));
    return (0, i.jsxs)("ul", {
        className: nX.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || s ? t : "unfinished");
                return (0, i.jsxs)(
                    "li",
                    {
                        className: o()(nX.AS, { [nX.J1]: "completed" === n }),
                        "data-arriving": u.has(e.id) ? "true" : void 0,
                        children: [
                            (0, i.jsx)(nZ, { status: n }),
                            (0, i.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: nX.iV,
                                selectable: !0,
                                children: (0, i.jsx)("span", {
                                    className: nX.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, i.jsx)(nJ, { agents: c.get(e.id) ?? nY, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, i.jsxs)("li", {
                      className: nX.AS,
                      "data-provisional": !0,
                      children: [
                          (0, i.jsx)(nZ, { status: "pending" }),
                          (0, i.jsx)(x.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: nX.iV,
                              selectable: !0,
                              children: (0, i.jsx)("span", { className: nX.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function n0(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: a = !0, superseded: s = !1 } = e,
        { completed: u, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = ej.intl.formatToPlainString(eb.default["P/I+JW"], { completed: u, total: o }),
        d = ej.intl.formatToPlainString(eb.default["7tzwKB"], { completed: u, total: o });
    return (0, i.jsx)(nV, {
        title: ej.intl.string(eb.default.RtzECX),
        meta: (0, i.jsx)(nH, { children: c }),
        superseded: s,
        showLabel: ej.intl.string(eb.default.RKyN9q),
        hideLabel: ej.intl.string(eb.default.xydHoj),
        className: nX.Nr,
        bodyClassName: nX.rf,
        beforeBody: r && !s ? (0, i.jsx)(nG.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, i.jsx)(nQ, { todos: t, provisional: n, agents: l, live: a }),
    });
}
var n1 = n(308665),
    n2 = n(59678),
    n3 = n(903847);
function n4(e) {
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
              className: n3.qd,
              "data-placement": m,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, i.jsxs)("div", {
                      className: o()(n3.vK, { [n3.ho]: x && f, [n3.ET]: !f }),
                      children: [
                          null == c
                              ? (0, i.jsx)("ol", {
                                    className: o()(n3.Rk, n2.pj),
                                    "data-live": "true",
                                    children: (0, i.jsx)(nq.A, {
                                        glyph: (0, i.jsx)(n1.A, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, i.jsx)(ti.D, {
                                    className: n3.pZ,
                                    onClick: c,
                                    "aria-label": ej.intl.string(eb.default.hEK6qu),
                                    children: (0, i.jsx)("ol", {
                                        className: o()(n3.Rk, n2.pj),
                                        "data-live": "true",
                                        children: (0, i.jsx)(nq.A, {
                                            glyph: (0, i.jsx)(n1.A, {}),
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
                                    children: (0, i.jsx)(ti.D, {
                                        className: n3.BO,
                                        onClick: _,
                                        "aria-expanded": b,
                                        "aria-label": ej.intl.string(eb.default.RtzECX),
                                        children: (0, i.jsx)(nO.ClipboardListIcon, {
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
                            className: o()(n3.vB, { [n3.pg]: b && C, [n3.ui]: !b }),
                            children: (0, i.jsx)(n0, {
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
let n5 = new Map(),
    n7 = (0, k.D)(() => ({ byMessageKey: {} }));
function n6(e, t) {
    let { [e]: n, ...l } = n7.getState().byMessageKey;
    n7.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var n8 = n(195880),
    n9 = n(287111),
    le = n(16619);
function lt(e) {
    let t = (0, le.qh)("ConjureClarificationProjectPicker");
    return a.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var ln = n(337232),
    ll = n(890497),
    lr = n(103557),
    li = n(29073),
    la = n(590077);
function ls(e) {
    let { projectId: t, request: n, canSend: l, onDismiss: r, onSent: s } = e,
        u = (function (e, t, n, l, r) {
            let i = lt(e),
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
                                : (0, n9.RQ)(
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
                        ((t = tg.Ay.getProject(e)?.name ?? e),
                        (n = ej.intl.formatToPlainString(eb.default.ScoZLp, { name: t, projectId: e })),
                        `${C}

${n}`);
                    Promise.allSettled(
                        k.map((e) => {
                            let t = x.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, n8.m)() }), x.current.set(e.projectId, t)),
                                (0, ln.s)(e.projectId, l, t.nonce)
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
        className: o()(li.nd, li.jx),
        "aria-labelledby": d,
        "data-conjure-app-build-request": n.id,
        children: [
            (0, i.jsxs)("div", {
                className: li.wx,
                children: [
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        id: d,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: li.TK,
                        children: n.summary,
                    }),
                    (0, i.jsx)(tk.K, {
                        icon: ta.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: u.dismiss,
                        "aria-label": ej.intl.string(eb.default.KQUuAZ),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: la.r,
                children: [
                    0 === c.length
                        ? (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ej.intl.string(eb.default.TbbzW5),
                          })
                        : (0, i.jsx)(ll.Z, {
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
                    (0, i.jsx)(lr.f, {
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
                className: li.qr,
                children: (0, i.jsx)("div", {
                    className: li.zt,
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
var lu = n(47167),
    lo = n(734057),
    lc = n(994500),
    ld = n(360047);
function lf(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
var lm = n(652215);
function lh(e) {
    return 0 === e.options.length && null == e.input;
}
function lg(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function lp(e, t, n) {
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
function lx(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function lv(e, t, n, l) {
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
let lb = {
    [lm.rbe.GUILD_TEXT]: "text",
    [lm.rbe.GUILD_VOICE]: "voice",
    [lm.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [lm.rbe.GUILD_STAGE_VOICE]: "stage",
    [lm.rbe.GUILD_FORUM]: "forum",
    [lm.rbe.GUILD_MEDIA]: "media",
};
function lj(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = lo.A.getChannel(t)?.type) ? void 0 : lb[n];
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
let ly = { channel: "#", role: "@", user: "@", project: "", server: "" },
    lw = {
        channel: [eb.default["9+dfPT"], eb.default.pGSJqE],
        role: [eb.default["2VkCoD"], eb.default.c8YlX8],
        user: [eb.default.GZIAxl, eb.default["4bptbQ"]],
        project: [eb.default.twlOb6, eb.default.twlOb6],
        server: [eb.default.ZWXDeI, eb.default.ZWXDeI],
    };
function lk(e, t) {
    return ej.intl.string(lw[e][+!!t]);
}
var lA = n(658675),
    lC = n(22231),
    lS = n(123292),
    lI = n(900797),
    lN = n(331322),
    lE = n(771871),
    l_ = n(700915),
    lM = n(985965),
    lP = n(831819);
function lR(e) {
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
            className: lP.Nz,
            children: (0, i.jsxs)(lN.B, {
                gap: 4,
                children: [
                    (0, i.jsx)(l_.A, {
                        caller: t.sides.caller,
                        target: t.sides.target,
                        callerProject: t.callerProject,
                        targetProject: t.targetProject,
                        flow: t.flow,
                    }),
                    null != t.purpose ? (0, i.jsx)(lM.A, { purpose: t.purpose }) : null,
                    null != o
                        ? (0, i.jsxs)("div", {
                              className: lP.em,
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
                                                (0, i.jsx)(lS.Q, {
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
                              className: lP.zM,
                              children: [
                                  (0, i.jsx)("span", { id: l, hidden: !0, children: t.aria }),
                                  (0, i.jsx)(lE.z, {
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
var lT = n(344587),
    lL = n(155078);
function l$(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let lD = [];
function lO(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? ej.intl.string(eb.default.ZZ641e)
          : ej.intl.string(1 === e.options.length ? eb.default["2g3gk9"] : eb.default.dkzChE);
}
var lq = n(762026);
function lF(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function lG(e, t) {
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
var lU = n(682163),
    lz = n(300344),
    lB = n(614733),
    lK = n(904363),
    lW = n(950902),
    lH = n(136722),
    lV = n(778858),
    lX = n(808728),
    lY = n(696451),
    lZ = n(71393),
    lJ = n(488926),
    lQ = n(426035),
    l0 = n(246338);
let l1 = lH.kg(lm.xBc.VIEW_CHANNEL, lm.xBc.SEND_MESSAGES);
var l2 = n(384017);
function l3(e) {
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
        return lj(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: l2.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, i.jsx)(ll.Z, {
                  ...p,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => a(g(e), t),
              })
            : (0, i.jsx)(ll.Z, {
                  ...p,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => a(null == e ? [] : g([e]), t),
              }),
    });
}
function l4(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        s = (0, lz.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: s, disabled: u, onChange: o } = e,
            d =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, c.bG)(
                    [tg.Ay],
                    () => {
                        let e = t ? tg.Ay.getProject(l) : null;
                        return null == e ? null : (0, lQ.ug)(e);
                    },
                    [l, t],
                )),
                a.useEffect(() => {
                    null == r || null == n || lY.Ay.isMember(r, n) || lV.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, c.bG)(
                    [lX.A, lY.Ay, lZ.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = lZ.A.getGuild(r)?.safetyAlertsChannelId,
                            l = lX.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, l0.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && lY.Ay.isMember(r, n))
                            return lJ.$3({ permission: l1, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? lH.BY;
                        return lH.X8(s, l1) ? null : a;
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
                            o(((e = []), lj("channel", [d.id], () => (0, lu.m1)(d, y.default, lc.A), e)), r));
                    }
                    return;
                }
                1 !== s.length || s[0].id !== f.current ? (m.current = !0) : null == d && ((m.current = !0), o([], r));
            }
        }, [d, u, r, o, s]);
    })({ projectId: t, guildId: n, ...r }),
    null == s)
        ? l
        : (0, i.jsx)(l3, { ...r, guildId: n, options: s, placeholder: lk("channel", !0 === r.question.multi_select) });
}
function l5(e) {
    let { guildId: t, ...n } = e,
        l = (0, lK.A)(t);
    return (0, i.jsx)(l3, { ...n, guildId: t, options: l, placeholder: lk("role", !0 === n.question.multi_select) });
}
function l7(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: a } = (0, lB.A)(t);
    return (0, i.jsx)(l3, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: a,
        placeholder: lk("user", !0 === n.question.multi_select),
    });
}
function l6(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = lt(t),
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
    return 0 === s.length ? n : (0, i.jsx)(l3, { ...l, options: s, placeholder: lk("project", !1) });
}
function l8(e) {
    let t = e.target;
    (0, tW.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function l9(e) {
    let { fallback: t, ...n } = e,
        l = (0, le.z9)("ConjureClarificationEntityPicker"),
        r = a.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lU.Ay, { guild: e, size: lU.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, i.jsx)("div", {
              onFocus: l8,
              onMouseUp: l8,
              children: (0, i.jsx)(l3, { ...n, options: r, placeholder: lk("server", !1) }),
          });
}
function re(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, lW.Tj)(t, !0);
    if ("project" === l.question.input) return (0, i.jsx)(l6, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, i.jsx)(l9, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, i.jsx)(l4, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, i.jsx)(l5, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, i.jsx)(l7, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var rt = n(87221),
    rn = n(26430),
    rl = n(750943),
    rr = n(173936),
    ri = n(95477),
    ra = n(256905),
    rs = n(490707),
    ru = n(800284),
    ro = n(907702);
function rc(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: s, gone: u, handleError: c } = (0, rs._)(t, n),
        [d, f] = a.useState(null),
        m = null != s && d === s;
    return u
        ? (0, i.jsxs)("span", {
              className: o()(ro.Gt, ro.b6),
              children: [
                  (0, i.jsx)(rt.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: ej.intl.string(eb.default.lhgD88),
                  }),
              ],
          })
        : (0, i.jsx)("span", {
              className: o()(ro.Gt, { [ro.iP]: !m }),
              children:
                  null != s
                      ? (0, i.jsx)("img", {
                            src: s,
                            alt: l,
                            className: ro.Sl,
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
function rd(e) {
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
        className: o()(ro.Vs, { [ro.Q9]: s, [ro.RX]: u }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, i.jsxs)(ti.D, {
                className: o()(ro.Up, { [ro.XF]: null != r.image }),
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
                        className: ro.$_,
                        children: [
                            null != r.image
                                ? (0, i.jsx)(rc, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, i.jsx)("span", { className: ro.Gt }),
                            (0, i.jsx)("span", {
                                className: ro.q3,
                                "aria-hidden": !0,
                                children: a
                                    ? (0, i.jsx)(lA.P, { checked: s, disabled: u })
                                    : (0, i.jsx)(lE.T, { checked: s, disabled: u }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: ro.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, lL.E)(t) : "")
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
                      className: ro.B4,
                      children: (0, i.jsx)(d.m, {
                          text: ej.intl.string(eb.default.HQEXJM),
                          children: (0, i.jsx)(tk.K, {
                              icon: t8.TrashIcon,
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
                        className: ro.B4,
                        children: (0, i.jsx)(d.m, {
                            text: ej.intl.string(eb.default["4/eeDD"]),
                            children: (0, i.jsx)(tk.K, {
                                icon: rn.MaximizeIcon,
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
function rf(e) {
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
                    Promise.all(n.map((e) => (0, tV.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, ra.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = g.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, ru.B)(t, n[l].image.attachment_id),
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
        className: ro.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, i.jsxs)("div", {
                      ref: h,
                      className: o()(ro.fF, "gallery" === m ? ro.nV : ro.nM, { [ro.m3]: d }),
                      role: d ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, i.jsx)(
                                  rd,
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
                                    rd,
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
            (0, i.jsx)(rm, {
                projectId: t,
                own: c,
                disabled: r,
                reachable: s,
                uploadText: ej.intl.string(/\bicons?\b/i.test(n.question) ? eb.default.qU4WN6 : eb.default.cbMDDB),
            }),
        ],
    });
}
function rm(e) {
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
        className: ro.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, i.jsxs)("div", {
                className: ro.QJ,
                children: [
                    (0, i.jsx)(f.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: rl.ImagePlusIcon,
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
                              icon: rr.LinkIcon,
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
                        className: ro.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, n9.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            o
                ? (0, i.jsxs)("div", {
                      className: ro.vG,
                      children: [
                          (0, i.jsx)("div", {
                              className: ro.Hs,
                              children: (0, i.jsx)(ri.k, {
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
                              className: ro.gd,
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
                                  (0, i.jsx)(lS.Q, {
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
function rh(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: s = !0, selected: u } = e,
        c = a.useId(),
        d = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, i.jsxs)(ti.D, {
        className: o()(l2.uK, { [l2.ue]: l, [l2.h4]: !0 === u }),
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
                ? (0, i.jsx)("span", { className: l2.dy, children: (0, i.jsx)(lA.P, { checked: u, disabled: l }) })
                : (0, i.jsx)("span", { className: l2.Gy, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("span", {
                className: l2.qO,
                children: [
                    (0, i.jsx)("span", {
                        className: l2.l8,
                        children: (0, i.jsx)(x.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: l2.ed,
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
                      className: l2.rM,
                      children: ej.intl.string(eb.default.zku6r1),
                  })
                : null,
        ],
    });
}
function rg(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: a = !0, onPick: s, own: u } = e,
        o = !0 === n.multi_select;
    return l$(n)
        ? (0, i.jsx)(rf, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: a, onPick: s, own: u })
        : (0, i.jsx)(i.Fragment, {
              children: n.options.map((e, t) =>
                  (0, i.jsx)(
                      rh,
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
let rp = [],
    rx = [];
function rv(e) {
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
        f = !0 === n.multi_select ? ej.intl.string(eb.default.tE8qbz) : lO(n);
    return (0, i.jsxs)("div", {
        className: o()(l2.Ge, l2.x1),
        "data-direction": a,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: l2.aK,
                      children: f,
                  }),
            (0, i.jsx)(rg, {
                projectId: t,
                question: n,
                selected: r,
                disabled: s,
                onPick: () => void 0,
                reachable: !1,
                own: lG(u, c),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && l$(n))
                ? null
                : (0, i.jsxs)("div", {
                      className: l2.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: l2.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lC.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == d ? null : (0, i.jsx)("span", { className: o()(l2.Pu, l2.es), children: d }),
                      ],
                  }),
            !0 === n.upload
                ? (0, i.jsx)("div", {
                      className: l2.$0,
                      children: (0, i.jsx)(lS.Q, {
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
function rb(e) {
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
                                let l = lf(e, t, n[t.id] ?? []);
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
                                let l = await (0, ld.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let d = (0, c.cf)(
                [tg.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, tg.Ay.getProject(e)])),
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
                                callerHasPreview: null == h || (0, eF._7)(h),
                                callerLiveOnVibeyard: !1,
                            },
                            p = s[a.key] ?? o.build,
                            x = t.questions.find((e) => e.id === i);
                        return {
                            sides: g,
                            callerProject: h ?? null,
                            targetProject: d[a.target] ?? null,
                            flow: x?.link_flow ?? o.flow,
                            purpose: (0, lq.xP)(x?.link_purpose ?? o.purpose),
                            data: (0, lq.Bw)(g, p),
                            value: p,
                            aria: (0, lq.sr)(g),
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
        [Z, J] = a.useState({ id: Y.id, expanded: !1 }),
        Q = Z.id === Y.id && Z.expanded,
        [ee, et] = a.useState(null),
        en = j[Y.id] ?? "",
        el = !0 === Y.multi_select,
        er = l$(Y),
        ei = el ? ej.intl.string(eb.default.tE8qbz) : lO(Y),
        ea = el
            ? (w[Y.id] ?? rp)
            : ((t = v[Y.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : lD),
        es = (function (e, t, n) {
            let [l, r] = a.useState({}),
                [i, s] = a.useState({}),
                [u, o] = a.useState({}),
                c = ej.intl.string(eb.default.wTsP5l),
                d = a.useCallback((e) => l[e] ?? null, [l]),
                f = a.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === u[e.id] : lF(t[e.id])),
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
                        if (u) return lG(h, f(a));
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
                                    null != l && (0, tV.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, tV.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    o((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !lF(e[d])) return e;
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
                                (0, tV.gm)(e, t).then(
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
        { text: ec, phase: ed } = (0, lT.Q)(Y.question),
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
                        let i = lx(t, n);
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
                                              let r = lf(e, t, [n]);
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
                                              return (0, ld.Ol)(t, n, l);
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
                let t = lp(l, e, X);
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
        eE = a.useMemo(() => (el ? lv(Y, ea, en, eN(Y)) : null), [en, el, eN, Y, ea]),
        e_ = A[Y.id] ?? rx,
        eM = E(Y.id),
        eP = a.useMemo(() => {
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
                          ...e_.map((t) => (t.name.startsWith(ly[e]) ? t.name : `${ly[e]}${t.name}`)),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [en, S, e_, Y.id, Y.input]),
        eR = a.useCallback(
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
                        ? lv(Y, [t.optionId], en)
                        : lv(Y, [], en, t)
            );
        }, [v, en, Y]),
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
        eW = eO ?? (null == eP && null == eE ? (v[Y.id] ?? null) : null),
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
                          return null == lp(e, r, n) && "" === lx(e, r) ? null : r;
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
                    (0, tW.vq)(e.target, HTMLTextAreaElement) ||
                    (0, tW.vq)(e.target, HTMLInputElement) ||
                    ((!(0, tW.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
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
                      className: l2.Xy,
                      children: [
                          (0, i.jsx)("span", {
                              className: l2.Gy,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(lC.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, i.jsx)(tY.y, {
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
                              placeholder: ej.intl.string(lh(Y) ? eb.default.yLN1x6 : eb.default["tOC+tn"]),
                              "aria-label": ej.intl.formatToPlainString(eb.default["4JeYPB"], { question: Y.question }),
                              disabled: H,
                              rows: 1,
                              className: l2.Pu,
                              "data-conjure-clarification-other": Y.id,
                          }),
                      ],
                  });
    return (0, i.jsxs)("section", {
        className: o()(l2.$O, { [l2.fI]: eG && !ez, [l2.Oh]: ez }),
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
                className: l2.rf,
                style: null == O ? void 0 : { height: O.heading + O.rows },
                "data-moving": F ? "" : void 0,
                children: [
                    (0, i.jsxs)("div", {
                        ref: U,
                        className: l2.wx,
                        children: [
                            (0, i.jsx)(x.E, {
                                ref: B,
                                tag: "span",
                                id: `${Y.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: Q ? void 0 : p,
                                className: o()(li.TK, l2.R_, { [l2.TB]: "exit" === ed, [l2.JU]: "enter" === ed }),
                                children: ec,
                            }),
                            em || Q
                                ? (0, i.jsx)("div", {
                                      className: li.Q7,
                                      children: (0, i.jsx)(d.m, {
                                          text: eh,
                                          children: (0, i.jsx)(tk.K, {
                                              icon: Q ? lI.ChevronSmallUpIcon : nU.ChevronSmallDownIcon,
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
                                : (0, i.jsx)(ti.D, {
                                      className: o()(li.gb, li.Q7),
                                      onClick: eK,
                                      "aria-label": ej.intl.string(eb.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, i.jsx)(ta.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: l2.Cg,
                        style: null == O ? void 0 : { insetBlockStart: O.heading },
                        children: (0, i.jsxs)("div", {
                            className: l2.I,
                            children: [
                                (0, i.jsxs)("div", {
                                    ref: K,
                                    className: l2.Ge,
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
                                                  className: l2.aK,
                                                  children: ei,
                                              }),
                                        (0, i.jsx)(rg, {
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
                                                                  ((n = t[Y.id] ?? rp),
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
                                            ? (0, i.jsx)(re, {
                                                  projectId: n,
                                                  question: Y,
                                                  value: e_,
                                                  disabled: H,
                                                  onChange: eR,
                                                  onFocus: eT,
                                                  onBlur: eL,
                                                  fallback: lg(Y) ? null : eQ,
                                              })
                                            : null,
                                        null != eM ? (0, i.jsx)(lR, { link: eM, disabled: H }) : null,
                                        null != Y.note
                                            ? (0, i.jsx)(x.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: l2.aK,
                                                  children: Y.note,
                                              })
                                            : null,
                                        lg(Y) ? eQ : null,
                                        !0 === Y.upload
                                            ? (0, i.jsx)("div", {
                                                  className: l2.$0,
                                                  children: (0, i.jsx)(lS.Q, {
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
                                          rv,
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
            V > 1 || el || er || null != Y.input || null != m || !0 === Y.optional || lh(Y)
                ? (0, i.jsxs)("div", {
                      className: li.qr,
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
                              className: li.zt,
                              children: [
                                  eC
                                      ? (0, i.jsx)(lS.Q, {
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
var rj = n(557744),
    ry = n(223347),
    rw = n(890698),
    rk = n(27232),
    rA = n(505930);
let rC = [1, 2, 3, 4, 5];
n(786986);
var rS = n(693654);
function rI(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        s = a.useId(),
        u = a.useId();
    return (0, i.jsxs)("div", {
        className: rS.zm,
        children: [
            (0, i.jsx)(x.E, { id: s, variant: "body-sm/medium", color: "text-default", children: (0, rw.wy)(t) }),
            (0, i.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": s,
                "aria-required": !0,
                className: rS.uf,
                children: rC.map((e) => {
                    let a = null != n && e <= n,
                        s = a ? rk.StarIcon : rA.StarOutlineIcon;
                    return (0, i.jsxs)(
                        "label",
                        {
                            className: rS.uK,
                            children: [
                                (0, i.jsx)("input", {
                                    type: "radio",
                                    name: u,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: rS.hF,
                                    "aria-label": (0, rw.MF)(t, e),
                                }),
                                (0, i.jsx)("span", {
                                    className: o()(rS.d4, { [rS.cO]: a }),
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
function rN(e) {
    let { pending: t } = e,
        n = (0, rw.PM)(t),
        l = a.useId();
    return (0, i.jsxs)("section", {
        className: rS.Nr,
        "aria-labelledby": l,
        children: [
            (0, i.jsx)("div", {
                className: rS.X8,
                children: (0, i.jsx)(d.m, {
                    text: ej.intl.string(ej.t.WAI6xu),
                    asContainer: !0,
                    children: (0, i.jsx)(tk.K, {
                        "aria-label": ej.intl.string(ej.t.WAI6xu),
                        icon: ta.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, i.jsxs)(lN.B, {
                gap: 12,
                children: [
                    (0, i.jsxs)(lN.B, {
                        gap: 4,
                        className: rS.wx,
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
                    (0, i.jsxs)(lN.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, i.jsx)(
                                    rI,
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
                    (0, i.jsx)(lr.f, {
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
                    (0, i.jsx)(lN.B, {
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
var rE = n(894443),
    r_ = n(525530),
    rM = n(564963),
    rP = n(442331),
    rR = n(513425);
function rT(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: ej.intl.string(eb.default.F2yVHg) };
}
var rL = n(512976),
    r$ = n(661095);
let rD = new Set(),
    rO = new Set();
function rq(e) {
    return (
        rO.add(e),
        () => {
            rO.delete(e);
        }
    );
}
function rF(e) {
    if (!rD.has(e)) for (let t of ((rD = new Set([...rD, e])), rO)) t();
}
function rG() {
    return a.useSyncExternalStore(rq, () => rD);
}
function rU(e) {
    if ("assistant" !== e.role) return null;
    let t = rT(e.projectEvent);
    return null != t ? t : (0, nL.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function rz(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? rU(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function rB(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = ej.intl.string(eb.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != rU(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let rK = [];
function rW(e, t, n) {
    let l = rG(),
        r = (0, c.bG)([rR.A], () => null != n && rB(n, rR.A.getMessages(e), l), [e, n, l]);
    return {
        saved: r,
        superseded: (0, c.bG)([rR.A], () => null != n && rz(rR.A.getMessages(e)).has(n), [e, n]),
        summary: (0, c.yK)(
            [rP.A, lo.A],
            () => {
                var n;
                let l = rP.A.getSettings(e);
                return null == t || null == l
                    ? rK
                    : ((n = (e) => lo.A.getChannel(e)?.name ?? null),
                      (0, rL.f8)(t, l).flatMap((e) => {
                          let t = (0, rL.Fk)(e, l);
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
                                                      })(t.def, (0, r$.De)(l, t.def), n),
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
function rH(e, t) {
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
            let l = (0, rL.f8)(e, t);
            return l.length > 0 && 0 === (0, rL.C3)({ keys: l }, t, !0);
        })(n, t, r)
            ? i
                ? "superseded"
                : "open"
            : "saved",
        presentation: (0, rL.xn)(n, t),
        needed: (0, rL.C3)(n, t, r),
        form: { kind: "settings", request: n, askId: l },
    };
}
let rV = new Set();
function rX(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, e_.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, i.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: a } = t;
    (0, tO.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != a,
        isPreview: !0,
        onSaved: null != a ? () => rF(a) : void 0,
    });
}
var rY = n(694264);
function rZ(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = a.useCallback(() => rX(t, n.form), [n, t]),
        s = ej.intl.string(eb.default.DLw3tf);
    return (0, i.jsxs)("section", {
        className: rY.M,
        "aria-label": s,
        children: [
            (0, i.jsxs)("div", {
                className: rY.P,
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
                children: (0, i.jsx)(tk.K, {
                    "aria-label": ej.intl.string(eb.default["920tul"]),
                    icon: ta.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var rJ = n(975571),
    rQ = n(427123);
let r0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var r1 = n(874421),
    r2 = n(932111),
    r3 = n(940874),
    r4 = n(404373),
    r5 = n(89222);
function r7(e) {
    return "" !== r5.A.getDraft(e).trim();
}
var r6 = n(29080);
function r8(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, nT.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, nT.Lf)(r) }),
    };
}
var r9 = n(62617),
    ie = n(182368);
let it = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    il = {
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
    ir = {
        snail: {
            Illocon: function (e) {
                let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: s = 64 } = e,
                    u = a.useMemo(
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
                    className: (0, r9.Z)(),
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
                        () => (0, r9.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }),
                        [s],
                    );
                return (0, i.jsx)("img", {
                    style: u,
                    src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
                    className: (0, r9.Z)(),
                    alt: t,
                    "aria-label": n,
                    "aria-hidden": l,
                    role: r ?? "img",
                });
            },
            tint: "var(--illo-yellow-40)",
        },
        bot: { Illocon: ie.u, tint: "var(--illo-purple-40)" },
    };
function ii(e) {
    return { ...ir[e], name: ej.intl.string(il[e]()) };
}
function ia(e) {
    return it.includes(e) ? ii(e) : void 0;
}
function is(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % it.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, it[(t + n) % it.length]);
            }),
            l
        );
    })(e))
        t.set(n, ii(l));
    return t;
}
var iu = n(615839);
function io(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : ej.intl.string(eb.default.KcFvbo);
}
var ic = n(60160),
    id = n(101147);
function im(e) {
    let t = (0, nT.SY)(e.steps);
    return null != t ? (0, nT.WQ)(t) : io(e.task);
}
function ih(e) {
    let t = is(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? ia(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: io(e.task),
                      todoId: e.task.todoId,
                      line: im(e),
                  },
              ];
    });
}
function ig(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: a, connectsDown: s } = e,
        u = n.task,
        o = "running" === u.status,
        c = (0, nT.SY)(n.steps),
        d = o
            ? im(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(io(e));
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
                                  duration: (0, iu.MB)(e.durationMs),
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
                                    className: n2.dO,
                                    children: n.steps.map((e) =>
                                        (0, i.jsx)(
                                            id.A,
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
                                      className: n2.iq,
                                      children: (0, i.jsx)(ic.A, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, i.jsx)(nq.A, {
        glyph: (0, i.jsx)(nF.u, {
            asset: (0, i.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: a,
            body: io(u),
            position: "left",
            children: (0, i.jsx)("span", {
                className: n2.nC,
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
var ip = n(998445),
    ix = n(643210),
    iv = n(648127),
    ib = n(372795),
    ij = n(163897);
let iy = "conjure-browser-viewer";
function iw(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, c.yK)(
            [ix.A],
            () =>
                n.flatMap((e) => {
                    let n = ix.A.getTab(t, e);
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
        className: ij.kR,
        "aria-label": ej.intl.string(eb.default.Uvkr1G),
        children: l.map((e) =>
            (0, i.jsx)("li", { children: (0, i.jsx)(ik, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function ik(e) {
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
        c = (0, e_.Ry)(iy),
        [d, f] = a.useState(!1),
        m = a.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        g = (0, iv.i)(l.session);
    return (0, i.jsxs)(ti.D, {
        innerRef: s,
        className: o()(ij.Nr, h && ij.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, e_.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(277162),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, i.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: iy },
                )
            );
        },
        "aria-label": ej.intl.formatToPlainString(eb.default.G3a822, { title: g }),
        children: [
            (0, i.jsxs)("div", {
                className: ij.Gt,
                children: [
                    (0, i.jsx)(ib.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !u || c || h,
                        className: ij.Ji,
                        "aria-label": ej.intl.formatToPlainString(eb.default.rnwqXb, { name: g }),
                        onStateChange: m,
                    }),
                    d
                        ? null
                        : (0, i.jsx)("div", {
                              className: ij.qf,
                              children: (0, i.jsx)(ip.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, i.jsx)("div", {
                              className: ij.HS,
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
                className: ij.pG,
                children: [
                    (0, i.jsx)("span", { className: o()(ij.W9, h && ij.oM) }),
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
var iA = n(268409);
let iC = new WeakMap(),
    iS = new WeakMap();
function iI(e) {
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
            [rR.A],
            () => {
                if (0 === s.length) return s;
                let e = (function (e) {
                    let t = iC.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = iS.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), iS.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (iC.set(e, n), n);
                })(rR.A.getMessages(t));
                return s.filter((t) => e.get(t) === n);
            },
            [s, t, n],
        );
    return 0 === u.length
        ? null
        : (0, i.jsx)("li", { className: iA.h, children: (0, i.jsx)(iw, { projectId: t, sessionIds: u }) });
}
var iN = n(469393);
function iE(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eM.lG)(t.authored_at);
    return (0, i.jsx)(nK, {
        title: ej.intl.string(eb.default["t+b0rz"]),
        children: (0, i.jsxs)("div", {
            className: iN.r,
            children: [
                (0, i.jsxs)("div", {
                    className: iN.z,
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
var i_ = n(288610),
    iM = n(493490),
    iP = n(17742);
let iR = [];
function iT(e) {
    let t = (0, c.bG)([iM.A], () => (null != e ? iM.A.getCaptures(e) : iR)),
        n = (0, c.bG)([iM.A], () => (null != e ? iM.A.getSelectedCapture(e) : null)),
        [l, r] = a.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        a.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, iP._F)(e, n);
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
var iL = n(714917),
    i$ = n(463660),
    iD = n(970211);
function iO(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: s,
        } = (function (e, t) {
            let n = (0, c.bG)([iL.A], () => (null != e ? iL.A.getBackground(e) : null)),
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
                                r = await (0, i$.Mg)(e, l);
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
        u = iT(n ? t : null);
    return null != u.selected
        ? null != u.src
            ? (0, i.jsx)("img", { className: iD.F1, src: u.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, i.jsx)("img", {
                className: o()(iD.LO, { [iD.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: s,
            });
}
var iq = n(155718);
function iF(e, t) {
    return e.supported_surfaces?.includes(t) === !0;
}
let iG = ["command", "user_command", "message_command", "message"],
    iU = new Set([iq.kc.CHAT, iq.kc.USER, iq.kc.MESSAGE]);
function iz(e) {
    return e.type ?? iq.kc.CHAT;
}
function iB(e) {
    return iU.has(iz(e));
}
function iK(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function iW(e, t) {
    let n = iG.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        l = [...n.filter((e) => !iK(e)), ...n.filter(iK)].slice(0, 3);
    for (let r of t || 1 === n.length ? e : []) {
        if (l.length >= 3) break;
        l.includes(r) || iK(r) || l.push(r);
    }
    return iG.flatMap((t) => e.filter((e) => e.kind === t && l.includes(e)));
}
function iH(e, t, n) {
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
    let s = e.commands.filter(iB).map((e) =>
            (function (e, t) {
                let n = e.description?.trim() ?? "",
                    l = "" !== n ? n : t.reply;
                switch (iz(e)) {
                    case iq.kc.USER:
                        return { kind: "user_command", user: e.name, bot: l };
                    case iq.kc.MESSAGE:
                        return { kind: "message_command", user: e.name, bot: l };
                    default:
                        return { kind: "command", user: `/${e.name}`, bot: l };
                }
            })(e, n),
        ),
        u = "messages" === t ? [] : s.filter(iK),
        o = i.length > 0 ? iW([...i, ...u], !0) : iW("both" === t ? [...s, a] : s, !1);
    return o.length > 0 ? o : [r];
}
var iV = n(377941),
    iX = n.n(iV);
n(205816);
var iY = n(886094);
function iZ(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let iJ = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function iQ(e) {
    return e.type === iq.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === iq.kc.USER || e.type === iq.kc.MESSAGE
          ? ""
          : "/";
}
let i0 = {
        [eF.q7.APP_CHANNEL]: eb.default["3/aHX6"],
        [eF.q7.VOICE_CHANNEL]: eb.default["3/aHX6"],
        [eF.q7.ACTIVITY]: eb.default["3/aHX6"],
        [eF.q7.OVERLAY]: eb.default["rPpf5/"],
        [eF.q7.PROFILE_WIDGET]: null,
        [eF.q7.AUTOMOD]: null,
        [eF.q7.BOT]: null,
        [eF.q7.APPLICATION_COMMANDS]: null,
    },
    i1 = [eF.q7.ACTIVITY, eF.q7.APP_CHANNEL, eF.q7.VOICE_CHANNEL, eF.q7.OVERLAY];
function i2(e) {
    return i1.find((t) => iF(e, t)) ?? null;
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
    ae = (((r = {}).PRIVATE = "private"), (r.PUBLIC = "public"), r),
    at = n(773669);
let an = [],
    al = {},
    ar = {};
function ai(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function aa(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: i9.IMAGE,
        visibility: ae.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var as = n(127258),
    au = n(803306),
    ao = n(587895),
    ac = n(432005),
    ad = n(963852),
    af = n(95701),
    am = n(619019),
    ah = n(427262);
let ag = new af.nA({ id: "1337", guild_id: "1337", type: lm.rbe.GUILD_TEXT, name: "preview" });
function ap(e, t) {
    let {
            bot: n = !1,
            discriminator: l = "0000",
            enabled: r = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = (0, c.bG)([y.default], () => y.default.getUser(e), [e]);
    return (
        a.useEffect(() => {
            r && i?.username !== t && (0, au.nj)(new am.A({ id: e, username: t, discriminator: l, bot: n }));
        }, [r, i, e, t, l, n]),
        i
    );
}
let ax = /^@\S+/;
var av = n(775602);
let ab = [eb.default["3eTjcV"], eb.default.l3j5nS];
var aj = n(97808),
    ay = n(778712),
    aw = n(486020),
    ak = n(46054),
    aA = n(200700);
let aC = {
        alert: { label: () => ej.intl.string(eb.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => ej.intl.string(eb.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => ej.intl.string(eb.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => ej.intl.string(eb.default.RGzFNK), blockedStyle: !1 },
    },
    aS = {
        blocked: { label: () => ej.intl.string(eb.default.YdnZ8q), tone: "red" },
        alert: { label: () => ej.intl.string(eb.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => ej.intl.string(eb.default.RGzFNK), tone: "green" },
    },
    aI = ["blocked", "alert", "allowed"],
    aN = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function aE(e) {
    var t, n;
    let l,
        r = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : ej.intl.formatToPlainString(ej.t["3LYql6"], {
                      duration:
                          ((n = t.timeout_seconds),
                          null != (l = (0, aA.getFriendlyDurationString)(n))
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
var a_ = n(984097),
    aM = n(13673);
let aP = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function aR(e) {
    let { example: t } = e,
        n = aE(t);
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
let aT = ["glazedgamer", "sprinkles", "donutking"];
function aL(e) {
    var t;
    let { example: n, username: l, showReason: r } = e,
        { label: a, blockedStyle: s } = aC[n.outcome];
    return (0, i.jsxs)("li", {
        className: o()(a_.nM, { [o()(a_.HV, aM.DX)]: s }),
        children: [
            (0, i.jsx)(nG.A, { children: `${a()}: ` }),
            (0, i.jsx)("span", {
                className: a_.my,
                children: (0, i.jsx)(aj.eu, {
                    src: (0, aw.AE)(void 0, void 0),
                    size: ay._3.SIZE_24,
                    "aria-label": ej.intl.string(eb.default["1yI0xV"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: a_.fw,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", children: l }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = n.content), ak.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    r ? (0, i.jsx)(aR, { example: n }) : null,
                ],
            }),
        ],
    });
}
function a$(e) {
    let { group: t, firstIndex: n } = e,
        l = a.useId(),
        r = aS[t.section],
        s = new Set(t.examples.map(aE)),
        u = 1 === s.size ? t.examples.map(aE)[0] : null;
    return (0, i.jsxs)("div", {
        className: a_.UO,
        children: [
            (0, i.jsxs)("div", {
                className: a_.RZ,
                children: [
                    (0, i.jsx)(x.E, {
                        id: l,
                        variant: "body-xs/semibold",
                        color: aP[r.tone],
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
                                      className: a_.IQ,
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
                className: a_.m7,
                "aria-labelledby": l,
                children: t.examples.map((e, t) =>
                    (0, i.jsx)(aL, { example: e, username: aT[(n + t) % aT.length], showReason: s.size > 1 }, t),
                ),
            }),
        ],
    });
}
function aD(e) {
    var t;
    let { automod: n } = e,
        l =
            ((t = n.examples),
            aI
                .map((e) => ({ section: e, examples: t.filter((t) => aN[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        r = n.rule_name.trim();
    return (0, i.jsxs)("div", {
        className: a_.Nr,
        children: [
            "" !== r
                ? (0, i.jsx)("div", {
                      className: a_.hk,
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
                    a$,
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
var aO = n(276293),
    aq = n(460905),
    aF = n(110384),
    aG = n(365199),
    aU = n(633018),
    az = n(763754),
    aB = n(267508),
    aK = n(194085),
    aW = n(20851),
    aH = n(692508),
    aV = n(798819);
function aX(e) {
    let { item: t } = e,
        { iconLeft: n, icon: l } = t;
    return (0, i.jsxs)("div", {
        className: o()(aV.item, aV.labelContainer, aV.colorDefault, {
            [aV.focused]: !0 === t.highlighted,
            [aV.disabled]: !0 === t.muted,
        }),
        children: [
            null != n
                ? (0, i.jsx)("div", {
                      className: aV.iconContainerLeft,
                      children: (0, i.jsx)(n, { color: "currentColor", className: aV.icon }),
                  })
                : null,
            (0, i.jsx)("div", { className: o()(aV.label, aH.Gy), children: t.label }),
            null != l
                ? (0, i.jsx)("div", {
                      className: aV.iconContainer,
                      children: (0, i.jsx)(l, { color: "currentColor", className: aV.icon }),
                  })
                : null,
        ],
    });
}
function aY(e) {
    let { target: t, commandName: n, appIconSrc: l } = e,
        r = a.useMemo(
            () =>
                null != l
                    ? (e) => {
                          let { className: t } = e;
                          return (0, i.jsx)("img", { src: l, alt: "", className: o()(t, aH.ak) });
                      }
                    : void 0,
            [l],
        ),
        s =
            "message" === t
                ? { label: ej.intl.string(ej.t["5IEsGx"]), icon: aF.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: ej.intl.string(ej.t.LYju5J), muted: !0 };
    return (0, i.jsx)("div", {
        className: o()(aV.menu, aH.MK),
        "aria-hidden": !0,
        children: (0, i.jsxs)("div", {
            className: aV.scroller,
            children: [
                (0, i.jsx)(aX, { item: s }),
                (0, i.jsx)("div", { className: aV.separator }),
                (0, i.jsx)(aX, { item: { label: n, iconLeft: r, highlighted: !0 } }),
            ],
        }),
    });
}
function aZ() {}
function aJ(e) {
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
        (n = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(p))),
        (l = n?.preview_application_id ?? n?.application_id),
        (r = (0, c.bG)([ao.A], () => ao.A.getApplication(l)?.getIconURL(80) ?? null, [l])),
        (s = n?.name ?? ej.intl.string(eb.default.JEYq8M)),
        (u = (0, c.bG)([y.default], () => (null != l ? y.default.getUser(l) : void 0), [l])),
        (f = ap("31337", s, { bot: !0, enabled: !(d = u?.bot === !0) })),
        (m = d ? u : f),
        (h = ap("31338", ej.intl.string(eb.default["9iAOsw"]), { discriminator: "0003" })),
        (g = ap("31339", (0, ah.mG)(t) ?? "", { enabled: null != t })),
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
                                      a = (0, ac.rh)({
                                          ...(0, ad.Ay)({
                                              channelId: ag.id,
                                              content: e,
                                              author: t,
                                              type: l ?? lm.lAJ.DEFAULT,
                                          }),
                                          id: i,
                                          state: lm.cmJ.SENT,
                                          ...(null != n
                                              ? {
                                                    interaction: {
                                                        id: i,
                                                        name: n,
                                                        type: as.G.APPLICATION_COMMAND,
                                                        user: (0, ad.Vi)(s),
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
                                              messageType: lm.lAJ.CHAT_INPUT_COMMAND,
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
                                                  messageType: lm.lAJ.CONTEXT_MENU_COMMAND,
                                              }));
                                          break;
                                      }
                                      case "message":
                                          (d(((l = t.user), l.trim().replace(ax, `<@${a.id}>`)), s),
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
    let k = ag.name;
    return (0, i.jsxs)("div", {
        className: aH.Ix,
        children: [
            (0, i.jsxs)("div", {
                className: aH.ZO,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aO.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, i.jsx)("ol", {
                className: o()(aH.TE, "group-spacing-16"),
                children: b.map((e) => {
                    let { key: t, record: n, isCommandReply: l, menu: r } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: null != r ? aH.Rz : void 0,
                            children: [
                                (0, i.jsx)(aW.A, {
                                    message: n,
                                    channel: ag,
                                    author: (0, az.FT)(n.author, ag),
                                    isGroupStart: !0,
                                    avatarOverride: n.author.bot ? (j ?? void 0) : void 0,
                                    childrenExecutedCommand: l ? (0, i.jsx)(aB.A, { message: n, channel: ag }) : void 0,
                                    usernameClassName: r?.target === "user" ? aH.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, i.jsx)("div", {
                                          className: aH.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, i.jsxs)(aK.Ay, {
                                              children: [
                                                  (0, i.jsx)(aK.qv, {
                                                      label: ej.intl.string(ej.t.lfIHs4),
                                                      icon: aq.ReactionIcon,
                                                      onClick: aZ,
                                                  }),
                                                  (0, i.jsx)(aK.qv, {
                                                      label: ej.intl.string(ej.t["5IEsGx"]),
                                                      icon: aF.ArrowAngleLeftUpIcon,
                                                      onClick: aZ,
                                                  }),
                                                  (0, i.jsx)(aK.qv, {
                                                      label: ej.intl.string(ej.t["UKOtz+"]),
                                                      icon: aG.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: aZ,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, i.jsx)("div", {
                                          className: "user" === r.target ? aH.ET : aH.je,
                                          inert: !0,
                                          children: (0, i.jsx)(aY, {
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
                className: aH.DA,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)(aU.SlashBoxIcon, { size: "sm", color: "currentColor" }),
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
var aQ = n(332173);
function a0(e) {
    let { name: t } = e;
    return (0, i.jsxs)(aQ.A, { children: ["/", t] });
}
function a1(e) {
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
                        let t = [...e].sort((e, t) => t.length - e.length).map(iX());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, i.jsx)(a0, { name: e.name }, e.start) : e.text));
}
n(827669);
var a2 = n(757789),
    a3 = n(26137),
    a4 = n(231483),
    a5 = n(558393);
let a7 = { frame: eb.default.Z2bt4u, bot: eb.default.EbvC13, commands: eb.default.EbvC13, automod: eb.default.tiMvei },
    a6 = {
        user_widget: { server: eb.default.VlI3et, personal: eb.default.njJ4YL },
        overlay_widget: { server: eb.default.nUcjJ1, personal: eb.default.RDpKqP },
    };
function a8(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var a9 = n(573634);
let se = {
    frame: tl.GameControllerIcon,
    overlay_widget: a2.WindowTopIcon,
    user_widget: a3.UserCircleIcon,
    bot: tr.RobotIcon,
    commands: tr.RobotIcon,
    automod: a4.ShieldIcon,
};
function st(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, i.jsxs)("div", {
        className: o()(a9.e7, l),
        children: [(0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function sn(e) {
    let { labels: t } = e;
    return (0, i.jsx)("ul", {
        className: a9.Ip,
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                {
                    className: a9.jw,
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
function sl(e) {
    let { name: t, description: n } = e;
    return (0, i.jsxs)("li", {
        className: a9.lj,
        children: [
            (0, i.jsx)("span", {
                className: o()(a9.Vo, a9.G),
                children: (0, i.jsx)(e9.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, i.jsxs)("div", {
                className: a9.aV,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function sr(e) {
    let { commands: t } = e;
    return (0, i.jsx)("ul", {
        className: a9.wZ,
        children: t.map((e, t) => {
            let n = iQ(e),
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
                                ? (0, i.jsx)(a0, { name: e.name })
                                : (0, i.jsx)(aQ.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function si(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, i.jsx)("ul", {
        className: a9.p_,
        children: t.map((e, t) =>
            (0, i.jsx)(
                "li",
                {
                    className: a9.Aw,
                    children: (0, i.jsx)(x.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, i.jsx)(a1, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function sa(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: a, commandNames: s } = e,
        u = a8(t) ? e9.AppsIcon : se[t.kind],
        o = (function (e, t) {
            if (a8(e)) return ej.intl.string(eb.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = a6[e.kind];
                return ej.intl.string(t ? n.server : n.personal);
            }
            return ej.intl.string(a7[e.kind]);
        })(t, n),
        c = n && t.kind in a6 ? ej.intl.string(eb.default.UXJCSG) : null;
    return (0, i.jsxs)("section", {
        className: a9.s9,
        "aria-label": o,
        children: [
            (0, i.jsxs)("div", {
                className: a9.JQ,
                children: [
                    (0, i.jsx)("span", {
                        className: a9.Vo,
                        children: (0, i.jsx)(u, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, i.jsx)(x.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, i.jsx)("div", { className: a9.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, i.jsx)(x.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, i.jsx)(a1, { text: l[0], commandNames: s }),
                  })
                : l.length > 0
                  ? (0, i.jsx)(si, { bullets: l, commandNames: s })
                  : null,
            a.length > 0 ? (0, i.jsx)("div", { className: a9.PG, children: a }) : null,
        ],
    });
}
function ss(e) {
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
                                let n = t.map(iX()).join("|");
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
        className: a9.aN,
        children: [
            (0, i.jsxs)("div", {
                className: a9.Lv,
                children: [(0, i.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, i.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, i.jsx)("div", { className: a9.yF, role: "separator" }),
                            (0, i.jsx)(sa, {
                                experience: t,
                                inServer: u,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        a = n
                                            ? ((r = null != l ? a5.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: eb.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t, n;
                                                          return (
                                                              (t = Object.hasOwn(iJ, e) ? iJ[e] : e),
                                                              null != (n = Object.hasOwn(lm.xBc, t) ? lm.xBc[t] : null)
                                                                  ? (0, iY.A)(n, r)
                                                                  : iZ(e)
                                                          );
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: eb.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: iZ,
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
                                                      st,
                                                      { caption: n, children: (0, i.jsx)(sn, { labels: l }) },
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
                                                        if (t.surfaces.includes(eF.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: eV(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(eF.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eF.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, i.jsx)(
                                                                st,
                                                                {
                                                                    className: a9.Iw,
                                                                    caption: ej.intl.formatToPlainString(
                                                                        eb.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, i.jsx)("ul", {
                                                                        className: a9.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, i.jsx)(
                                                                                sl,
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
                                                                    st,
                                                                    {
                                                                        caption: ej.intl.string(eb.default.MY6UGJ),
                                                                        children: (0, i.jsx)(sn, { labels: r }),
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
                                                              st,
                                                              {
                                                                  caption: ej.intl.string(ej.t["0hKkS+"]),
                                                                  children: (0, i.jsx)(sr, { commands: e.commands }),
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
var su = n(633075),
    so = n(591410),
    sc = n(27399);
function sd(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        r = a.useMemo(() => new su.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, i.jsx)("div", {
              className: sc.H,
              children: (0, i.jsx)(so.A, {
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
var sf = n(443863);
function sm(e) {
    let t,
        { projectId: n, src: l, alt: r, size: a, onError: s } = e,
        u =
            ((t = Math.min(1, 1872 / a.width, 970 / a.height)),
            { width: i4(a.width * t, 1920), height: i4(a.height * t, 1018) });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(iO, { projectId: n }),
            (0, i.jsx)("div", {
                className: sf.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": i5,
                    "--custom-conjure-plan-overlay-widget-end": i7,
                    "--custom-conjure-plan-overlay-widget-width": u.width,
                    "--custom-conjure-plan-overlay-widget-height": u.height,
                },
                children: (0, i.jsx)("img", { src: l, alt: r, className: sf.M7, onError: s }),
            }),
        ],
    });
}
function sh(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, tV.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, ra.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, ru.B)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function sg(e) {
    return new Promise((t) => setTimeout(t, e));
}
function sp(e) {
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
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await sg(50);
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
            className: o()(sf.nj, sf.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(i3) },
            children: (0, i.jsx)(sm, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function sx(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: a, gone: s, handleError: u } = (0, rs._)(t, r);
    return s
        ? null
        : (0, i.jsx)(ti.D, {
              className: sf.xX,
              onClick: () => sh(t, [{ id: r, alt: l }], 0),
              "aria-label": ej.intl.string(eb.default.TvAPIm),
              children: null == a ? null : (0, i.jsx)("img", { src: a, alt: l, className: sf.sN, onError: u }),
          });
}
function sv(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: s, gone: u, handleError: d } = (0, rs._)(t, r),
        [f, m] = a.useState(!1),
        [h, g] = a.useState(!1),
        {
            slide: p,
            labels: v,
            pick: b,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, c.bG)([av.Ay], () => av.Ay.useReducedMotion),
                [r, i] = a.useState(0),
                [s, u] = a.useState(!1),
                o = t && !l && !n && !s,
                d = l && !s ? 0 : r;
            a.useEffect(() => {
                if (!o) return;
                let e = setInterval(() => i((e) => (e + 1) % ab.length), 4e3);
                return () => clearInterval(e);
            }, [o]);
            let f = a.useCallback((e) => {
                    (u(!0), i(e));
                }, []),
                m = a.useCallback(() => f(d), [f, d]);
            return { slide: d, labels: ab.map((e) => ej.intl.string(e)), pick: f, hold: m };
        })({ ready: null != s, paused: f || h }),
        j = ej.intl.string(eb.default.mjryK4),
        y = ej.intl.string(eb.default["rPpf5/"]),
        { generateImage: w } = (0, i_.R)({
            renderComponent: (e) =>
                null == s ? null : (0, i.jsx)(sp, { ...e, projectId: t, src: s, alt: y, size: l }),
            imageOptions: { width: 1920 },
        });
    return u
        ? null
        : (0, i.jsxs)("div", {
              className: sf.RM,
              onMouseEnter: () => m(!0),
              onMouseLeave: () => m(!1),
              onFocus: () => g(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || g(!1);
              },
              children: [
                  (0, i.jsx)(ti.D, {
                      className: o()(sf.xX, sf.nj, { [sf.qQ]: 0 === p }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(i3) },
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
                                  t = await (0, tV.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), sg(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, ra.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, ru.B)(n, l) },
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
                                ? (0, i.jsx)("img", { src: s, alt: j, className: sf.Ac, onError: d })
                                : (0, i.jsx)(sm, { projectId: t, src: s, alt: y, size: l, onError: d }),
                  }),
                  (0, i.jsx)("div", {
                      className: sf._4,
                      role: "group",
                      "aria-label": ej.intl.string(eb.default.EH36X6),
                      children: v.map((e, t) =>
                          (0, i.jsx)(
                              ti.D,
                              {
                                  className: o()(sf.c, { [sf.Cw]: p === t }),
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
function sb(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: a, gone: s, handleError: u } = (0, rs._)(t, n);
    return s
        ? null
        : (0, i.jsx)("li", {
              children: (0, i.jsx)(ti.D, {
                  className: sf.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == a ? null : (0, i.jsx)("img", { src: a, alt: "", className: sf.rA, onError: u }),
              }),
          });
}
function sj(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: ej.intl.formatToPlainString(eb.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("section", {
              className: sf.Op,
              children: (0, i.jsxs)("div", {
                  className: sf.uW,
                  children: [
                      (0, i.jsx)(x.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: ej.intl.string(eb.default.ubBJcy),
                      }),
                      (0, i.jsx)("ul", {
                          className: sf.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: a } = e;
                              return (0, i.jsx)(sb, { projectId: t, id: r, alt: a, onOpen: () => sh(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function sy(e) {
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
            ((n = iF(v, eF.q7.APPLICATION_COMMANDS)),
            (l =
                iF(v, eF.q7.BOT) || n
                    ? null != v.bot
                        ? v.bot.interaction
                        : n && v.commands.some(iB)
                          ? "commands"
                          : null
                    : null),
            (r = a.useMemo(
                () =>
                    null == l
                        ? []
                        : iH(v, l, {
                              message: ej.intl.string(eb.default.J7qggf),
                              reply: ej.intl.string(eb.default.nqYtiy),
                              event: ej.intl.string(eb.default["05lU9W"]),
                          }),
                [v, l],
            )),
            { botInteraction: l, botExchanges: r }),
        w = (function (e, t) {
            let { widget_config: n, widget_preview: l = ar } = t,
                r = (0, c.bG)([at.default], () => at.default.locale),
                i = (0, c.bG)([tg.Ay], () => {
                    let t = tg.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                s = (function (e, t) {
                    let [n, l] = a.useState(al);
                    return (
                        a.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, tV.PK)(e, l.id).then(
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
                                                          ...ai(n),
                                                          ...(null != n.fallback ? { fallback: ai(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = i8.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  return null == a[eJ.m.WIDGET_TOP] || null == a[eJ.m.WIDGET_BOTTOM]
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
                                                                    type: i8.oG.MEDIA,
                                                                    media: { url: t, width: 256, height: 256 },
                                                                });
                                                        } else
                                                            "number" == typeof i
                                                                ? (r[e] = { type: i8.oG.NUMBER, value: i })
                                                                : (r[e] = { type: i8.oG.STRING, value: i });
                                                    return r;
                                                })(e, t, n),
                                                applicationAssets: Object.keys(n).map(aa),
                                                getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                                localizedStrings: an,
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
                        .filter((e) => "/" === iQ(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        S =
            ((u =
                null == (s = i2(v))
                    ? null
                    : (v.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(s);
                      })?.id ?? null)),
            (d = null != (o = v.design_image) && o.id !== i6(v)?.id ? o : null),
            (m = i6(v)),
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
                    null != m && null != g ? { experienceId: g, design: m, size: eU(v.overlay_widget ?? null) } : null,
            }),
        I = a.useMemo(
            () =>
                v.commands.some(iB)
                    ? iH({ ...v, bot: void 0 }, "commands", {
                          message: ej.intl.string(eb.default.J7qggf),
                          reply: ej.intl.string(eb.default.nqYtiy),
                          event: ej.intl.string(eb.default["05lU9W"]),
                      })
                    : [],
            [v],
        ),
        N = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(p)?.name, [p]),
        E = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(p)?.install_scope === "guild", [p]),
        _ = (0, c.bG)(
            [tg.Ay, lZ.A],
            () => {
                let e = tg.Ay.getProject(p)?.guild_id;
                return null != e ? (lZ.A.getGuild(e) ?? null) : null;
            },
            [p],
        ),
        M =
            k && null != b
                ? ej.intl.formatToPlainString(eb.default.YZ3qJs, { version: b.version })
                : ej.intl.string(eb.default["3b6e7o"]),
        P = k ? (0, i.jsx)(nH, { children: ej.intl.string(eb.default.hF2c41) }) : null;
    return (0, i.jsxs)(nV, {
        title: M,
        meta: P,
        superseded: k,
        showLabel: ej.intl.string(eb.default.yD8EJS),
        hideLabel: ej.intl.string(eb.default.nSPGNb),
        bodyClassName: sf.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, i.jsx)("div", {
                className: sf.Qs,
                children: (0, i.jsx)(ss, {
                    appName: N ?? v.experiences?.[0]?.name ?? "",
                    inServer: E,
                    guild: _,
                    intro: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(x.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, i.jsx)(a1, { text: v.summary, commandNames: C }),
                            }),
                            (0, i.jsx)(sj, { projectId: p, proposal: v }),
                            "" !== A
                                ? (0, i.jsxs)("section", {
                                      className: sf.uW,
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
                                              children: (0, i.jsx)(a1, { text: A, commandNames: C }),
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
                                            ? (0, i.jsx)(sx, {
                                                  projectId: p,
                                                  design: S.ui.design,
                                                  alt: ej.intl.string(
                                                      null == (t = i2(v)) ? eb.default["3/aHX6"] : i0[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === S.overlay?.experienceId
                                            ? (0, i.jsx)(sv, {
                                                  projectId: p,
                                                  design: S.overlay.design,
                                                  size: S.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, i.jsxs)(i.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != w ? (0, i.jsx)(sd, { ...w }) : null;
                            case "automod":
                                return null != v.automod && v.automod.examples.length > 0
                                    ? (0, i.jsx)(aD, { automod: v.automod })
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
                                        (r = l.some((e) => "command" === e.kind || iK(e))),
                                        0 === n.length || r ? l.slice(0, 3) : [...l.slice(0, 2), n[0]]
                                    );
                                })(e, y, I);
                                return t.length > 0 ? (0, i.jsx)(aJ, { projectId: p, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: C,
                }),
            }),
            null == j || k
                ? null
                : (0, i.jsxs)("div", {
                      className: sf.qr,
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
var sw = n(289565);
function sk(e) {
    let { onDismiss: t, children: n } = e;
    return null == t
        ? (0, i.jsx)("div", { className: sw.m, children: n })
        : (0, i.jsxs)("div", {
              className: sw.Z,
              children: [
                  n,
                  (0, i.jsx)(d.m, {
                      text: ej.intl.string(ej.t.WAI6xu),
                      asContainer: !0,
                      children: (0, i.jsx)(tk.K, {
                          "aria-label": ej.intl.string(ej.t.WAI6xu),
                          icon: ta.XSmallIcon,
                          variant: "icon-only",
                          size: "sm",
                          onClick: t,
                      }),
                  }),
              ],
          });
}
function sA(e, t) {
    return null != t && ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState);
}
function sC(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && sA(t, e.status);
}
let sS = new WeakMap();
function sI(e) {
    let { projectId: t, publish: n } = e,
        l = (0, tE.A)(t, n);
    return (0, i.jsx)(f.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function sN(e) {
    let { projectId: t, cta: n } = e,
        l = (0, tj.Ay)(t);
    return null != l && sC(l, n)
        ? (0, i.jsx)(sk, {
              children: (0, i.jsxs)(lN.B, {
                  gap: 12,
                  align: "start",
                  children: [
                      (0, i.jsx)(sI, { projectId: t, publish: l }),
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
var sE = n(303345),
    s_ = n(44255),
    sM = n(416473),
    sP = n(289830);
function sR(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, c.bG)(
                    [tg.Ay],
                    () => {
                        let t = tg.Ay.getProject(e);
                        return null != t && (0, tg.jf)(t);
                    },
                    [e],
                ),
                [r, i] = a.useState("idle"),
                [s, u] = a.useState(null),
                o = a.useCallback(async () => {
                    (i("sending"), u(null));
                    try {
                        (await (0, sM.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (u(e instanceof sE.A ? e.message : ej.intl.string(eb.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [d] = a.useState(() => Date.now()),
                f =
                    t.next_run_at > d
                        ? ej.intl.formatToPlainString(eb.default.orZDqY, { time: (0, s_.TP)(t.next_run_at) })
                        : null;
            return {
                summary: (0, s_.lD)(t.trigger),
                firstPublish: f,
                status: r,
                error: s,
                onTurnOn: l && n && "on" !== r ? o : void 0,
            };
        })(t, n, l);
    return (0, i.jsx)(nK, {
        title: ej.intl.string(eb.default.ZtfX9V),
        children: (0, i.jsxs)("div", {
            className: sP.r,
            children: [
                (0, i.jsxs)("div", {
                    className: sP.z,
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
var sT = n(478016),
    sL = n(989271);
function s$(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = a.useId(),
        s = null == l;
    return (0, i.jsxs)(ti.D, {
        className: o()(sL.nM, { [sL.f1]: s, [sL.CZ]: n }),
        onClick: s ? void 0 : () => l(t),
        "aria-label": ej.intl.formatToPlainString(eb.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": s,
        "aria-pressed": n,
        children: [
            (0, i.jsxs)("div", {
                className: sL.jo,
                children: [
                    n
                        ? (0, i.jsx)(sT.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: sL.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, i.jsx)(x.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: sL.G9,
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
function sD(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, s] = a.useState(() => new Set()),
        u = a.useCallback(
            (e) => {
                (s((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, i.jsx)(nK, {
        title: ej.intl.string(eb.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, i.jsx)(
                s$,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : u },
                e.id,
            ),
        ),
    });
}
var sO = n(313537),
    sq = n(125372);
let sF = {
        add_to_server: eb.default["7SD3ul"],
        remove_from_server: eb.default.ErhKil,
        change_server: eb.default["1E5/ay"],
    },
    sG = {
        add_to_server: eb.default["Wy+mGW"],
        remove_from_server: eb.default.vUWHZe,
        change_server: eb.default.MfnSEe,
    };
var sU = n(189213),
    sz = n(733791),
    sB = n(680032),
    sK = n(624048),
    sW = n(947275),
    sH = n(127062),
    sV = n(280645),
    sX = n(177953),
    sY = n(950305),
    sZ = n(152367),
    sJ = n(664121),
    sQ = n(32924);
let s0 = {
    bots: tr.RobotIcon,
    channels: e9.AppsIcon,
    test_app: sH.BeakerIcon,
    profile_widget: sV.IdCardIcon,
    overlay: tl.GameControllerIcon,
    automod: a4.ShieldIcon,
    collaboration: sX.GroupIcon,
    only_you: sY.UserIcon,
    location: sZ.MagicWandIcon,
    server: sJ.ServerIcon,
    settings: m.SettingsIcon,
};
function s1(e) {
    let { rows: t } = e;
    return (0, i.jsxs)(lN.B, {
        gap: 8,
        children: [
            (0, i.jsx)(x.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: ej.intl.string(eb.default["kG/2e8"]),
            }),
            (0, i.jsx)("div", {
                className: sQ.aP,
                children: t.map((e) => {
                    let t = s0[e.key];
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: sQ.nM,
                            children: [
                                (0, i.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: sQ.Kk,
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
function s2(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = a.useState(!1),
                [l, r] = a.useState(null);
            a.useEffect(() => (0, tm.GO)(e.id), [e.id]);
            let i = (0, sz.Bs)(e.id),
                [s, u] = a.useState(null),
                o = null == s ? i : s.target,
                c = o?.appName ?? e.name,
                d = a.useMemo(() => (0, sB.wJ)(e, o), [e, o]),
                f = a.useCallback(async () => {
                    (n(!0), r(null), u({ target: i }), (0, sK.u6)(e.id));
                    try {
                        await (0, tm.kY)(e.id);
                    } catch {
                        return ((0, sK.MX)(e.id), r(ej.intl.string(eb.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, sW.Ay)(e, "removed"));
                    let t = tg.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return ej.intl.formatToPlainString(t ? eb.default.tOu7uv : eb.default.TWYUzf, { app: c });
                }, [c, i, e]);
            return {
                appName: c,
                rows: d,
                keptChannels: null == o ? null : (0, sz.Mi)(o),
                pending: t,
                error: l,
                submit: f,
            };
        })(t),
        { appName: s, rows: u, keptChannels: o, pending: c, error: d } = r;
    return (0, i.jsx)(sU.a, {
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
                        (0, e_.s7)(),
                        (0, eT.n0)(t.id, s, { kind: "wand" }));
                },
                loading: c,
                disabled: c,
            },
        ],
        children: (0, i.jsxs)(lN.B, {
            gap: 12,
            children: [
                (0, i.jsx)(s1, { rows: u }),
                null != o ? (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: o }) : null,
            ],
        }),
    });
}
var s3 = n(691885);
function s4(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, sq.Ay)(t),
        { appName: s, moving: u, guilds: o, guild: c, rows: d, pending: f, error: m } = r,
        h = a.useMemo(
            () =>
                o.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, i.jsx)(lU.Ay, { guild: e, size: lU.Ay.Sizes.MINI, active: !0 }),
                })),
            [o],
        );
    return (0, i.jsx)(sU.a, {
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
                        (0, e_.s7)(),
                        (0, eT.n0)(t, s, { kind: "server", guildId: c.id, name: c.name }));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, i.jsxs)(lN.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, i.jsx)(s3.l, {
                          label: ej.intl.string(eb.default.Uq5hU9),
                          options: h,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, i.jsx)(s1, { rows: d }) : null,
            ],
        }),
    });
}
function s5(e) {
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
        } = ((n = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(v), [v])),
        (l = (0, sO.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === b.action ? b.guild_id : l),
        (a = (0, c.bG)([lZ.A], () => lZ.A.getGuild(t)?.name, [t]) ?? ej.intl.string(eb.default["6bhivN"])),
        (s = (0, sq.Y3)(v).length > 0),
        (u =
            (0, c.bG)(
                [rR.A],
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
                    })(rR.A.getMessages(v), b, l),
                [v, b, l],
            ) &&
            null != n &&
            ("remove_from_server" === b.action ? !r : r)),
        (o = "change_server" !== b.action || null == b.guild_id || l === b.guild_id),
        (d = null != n && ("add_to_server" === b.action ? !r : r) && o && !u),
        (m = null != n && (0, tg.PV)(n)),
        (h = "remove_from_server" !== b.action),
        (g = d && m ? { kind: b.action, label: ej.intl.string(sF[b.action]), disabled: h && !s } : null),
        (p = null),
        d && !m
            ? (p = ej.intl.string(eb.default.Kt9exT))
            : g?.disabled === !0 && (p = ej.intl.string(eb.default.NXvmoQ)),
        { project: n, action: g, done: u ? ej.intl.formatToPlainString(sG[b.action], { server: a }) : null, note: p }),
        S = b.keep_label,
        I = j && null != k,
        N = I && null != S && null != y,
        E = A ?? (j ? C : null);
    return null != E || I
        ? (0, i.jsxs)(lN.B, {
              gap: 8,
              children: [
                  I
                      ? (0, i.jsxs)(lN.B, {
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
                                                  (0, e_.qf)((t) => (0, i.jsx)(s2, { ...t, ...e })))
                                                : ((t = { projectId: v }),
                                                  (0, e_.qf)((e) => (0, i.jsx)(s4, { ...e, ...t }))));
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
var s7 = n(431527),
    s6 = n(530557),
    s8 = n(628284),
    s9 = n(290713),
    ue = n(383668),
    ut = n(782973),
    un = n(971824),
    ul = n(162052),
    ur = n(114339);
function ui(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, c.bG)([rP.A], () => rP.A.getSettings(e), [e]),
                i = rW(e, l?.request ?? null, l?.askId),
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
                u = rH(s.ask, r),
                o = (0, rM.bB)(s.transitionId ?? "", null != s.transitionId ? u.status : "open"),
                d = l?.askId,
                f = a.useCallback(() => {
                    null != d && rF(d);
                }, [d]),
                { keys: m } = s,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                g = n && m?.length === 1 && m[0] === ut.B;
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
        m = o()(ur.Nr, ul.XR, { [un.O]: l.awaiting }),
        h = o()(m, { [ur.rO]: l.entering }),
        g =
            l.tags.length > 0
                ? (0, i.jsx)(s7.C, {
                      label: d.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: s6.KeyIcon })),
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
                        className: ur.Ol,
                        children: [
                            (0, i.jsx)("span", {
                                className: ur.bG,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(s8.CircleCheckIcon, {
                                    size: "xs",
                                    color: ne.A.colors.ICON_FEEDBACK_POSITIVE,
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
                        className: ur.o1,
                        children: (0, i.jsx)(f.$, {
                            variant: "secondary",
                            size: "sm",
                            text: ej.intl.string(ej.t.bt75uw),
                            onClick: () => rX(t, l.editForm),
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
                ? (0, i.jsx)(ue.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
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
                      className: ur.o1,
                      children: (0, i.jsx)(f.$, {
                          variant: "primary",
                          size: "sm",
                          text: d.open,
                          onClick: () => rX(t, u),
                      }),
                  }),
              ],
          })
        : (0, i.jsx)(s9.A, {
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
                              className: ur.o1,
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
var ua = n(919790),
    us = n(908492),
    uu = n(165648);
function uo(e) {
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
        x = a.useMemo(() => (0, nT.Jf)(n, l), [n, l]),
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
            className: n2.pj,
            "data-live": !1,
            children: (0, i.jsx)(nq.A, {
                glyph: (0, i.jsx)(r6.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: ej.intl.string(eb.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (p ?? (h ? (x.turn?.durationMs ?? u) : void 0)),
        j = m ? ((0, nT.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = is(w.map((e) => e.taskId)),
        A = !g && (l || w.some((e) => "running" === e.task.status)),
        C = ih(w);
    return (0, i.jsxs)("ol", {
        className: n2.pj,
        "data-live": A,
        children: [
            (0, i.jsx)(nD.Ay, {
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
                let l = null != e.task.helperMark ? ia(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          ig,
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
            (0, i.jsx)(iI, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, i.jsx)("li", {
                      className: n2.YO,
                      children: (0, i.jsx)(n0, { todos: j, provisional: d, agents: C, live: r, superseded: s }),
                  })
                : null,
        ],
    });
}
function uc(e) {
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
            serverChangeCurrent: P = !1,
            onCardReply: R,
        } = e,
        T = a.useMemo(
            () => r8({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != d && d.length > 0 }),
            [n, l, r, d],
        ),
        { streamed: L, lastStreamedMessage: $, showsClosingMessage: D, closingContent: O } = T,
        q = (0, c.bG)([rP.A], () => null != rP.A.getSettings(t), [t]),
        F = (C ? S : void 0) ?? T.attachmentsHost,
        G = D && !C,
        U = null == d ? null : (0, i.jsx)(ua.A, { projectId: t, attachments: d }),
        z = null == U ? null : (0, i.jsx)("div", { className: n2.MT, children: U }),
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
        className: n2.ue,
        children: [
            L.length > 0 && !C
                ? (0, i.jsx)("ol", {
                      className: n2.dO,
                      children: L.filter((e) => "todos" !== e.type).map((e) =>
                          (0, i.jsxs)(
                              "li",
                              {
                                  className: n2.DV,
                                  children: [
                                      (0, i.jsx)("div", {
                                          className: uu.PT,
                                          children: (0, us.U)(e.content, !0, {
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
                ? (0, i.jsx)(sy, { projectId: t, proposal: r, version: s, onApprove: w })
                : G
                  ? (0, i.jsxs)("div", {
                        className: o()(n2.ky, ul.XR),
                        children: [
                            (0, i.jsx)("div", {
                                className: o()(uu.PT, n2.cW),
                                children: (0, us.U)(O, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === F ? z : null,
                            B,
                        ],
                    })
                  : null,
            null != f
                ? (0, i.jsx)(ui, {
                      projectId: t,
                      kind: "keys",
                      cardId: m ?? "",
                      request: f,
                      status: g,
                      awaiting: "open" === g ? h : void 0,
                  })
                : null,
            null != p && q ? (0, i.jsx)(ui, { projectId: t, kind: "settings", request: p, askId: v ?? "" }) : null,
            "standalone" !== F && ("closing" !== F || G) ? null : U,
            null != b ? (0, i.jsx)(sN, { projectId: t, cta: b }) : null,
            null != u && u.length > 0 ? (0, i.jsx)(sD, { ideas: u, pickedIdeaIds: y, onPick: j }) : null,
            null != I ? (0, i.jsx)(iE, { proposal: I, onRestore: N }) : null,
            null != M ? (0, i.jsx)(s5, { projectId: t, change: M, current: P, onReply: R }) : null,
            null != E ? (0, i.jsx)(sR, { projectId: t, proposal: E, current: _ }) : null,
            G ? null : B,
        ],
    });
}
var ud = n(286251),
    uf = n(146806),
    um = n(475358),
    uh = n(783977),
    ug = n(559647),
    up = n(140177),
    ux = n(339200),
    uv = n(234320),
    ub = n(191023),
    uj = n(285796),
    uy = n(922329),
    uw = n(153171);
function uk(e) {
    let { projectId: t } = e;
    return (0, i.jsx)(uy.p, {
        name: ej.intl.string(eb.default.xhFsEP),
        thumb: (0, i.jsxs)("span", {
            className: na.PA,
            "aria-hidden": !0,
            children: [
                (0, i.jsx)(ub.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, i.jsx)("span", {
                    className: na.OY,
                    children: (0, i.jsx)(lC.PencilIcon, {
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
            className: uw.o1,
            onClick: () => {
                ei(t)?.active === !1 ? ec(t) : ea(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": ej.intl.string(eb.default.N852dj),
            children: (0, i.jsx)(uj.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function uA(e) {
    let { send: t } = e;
    return (0, i.jsxs)(uy.p, {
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
            "uploading" === t.status ? (0, i.jsx)(v.y, { type: v.t.SPINNING_CIRCLE_SIMPLE, className: uw.Rk }) : null,
            "failed" === t.status
                ? (0, i.jsx)(lS.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: ej.intl.string(eb.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var uC = n(587157),
    uS = n(347111),
    uI = n(120234),
    uN = n(901173),
    uE = n(161431),
    u_ = n(695184),
    uM = n(661191),
    uP = n(502472);
function uR(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        l = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(e), [e]),
        { creator: r, collaborators: i } = (0, uP.yv)(l),
        s = (0, c.bG)([e3.default], () => e3.default.getId()),
        u = null != l && (0, eF.pL)(l) ? l.guild_id : void 0,
        o = t?.toLowerCase() ?? null;
    return (
        a.useEffect(() => {
            n && null != u && null != o && u_.A.requestMembers(u, o, 100);
        }, [n, u, o]),
        (0, c.yK)(
            [lY.Ay, lZ.A, y.default],
            () => {
                if (null == o) return [];
                let e = null != u ? lZ.A.getGuild(u) : null,
                    t = (t) => (0, uN.mO)(t, o, null != e ? lY.Ay.getNick(e.id, t.id) : null),
                    n = new Set(l?.collaborator_role_ids ?? []),
                    a = null != e && n.has(uM.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    c =
                        null == e
                            ? []
                            : lY.Ay.getMemberIds(e.id)
                                  .map((e) => y.default.getUser(e))
                                  .filter(
                                      (l) =>
                                          null != l &&
                                          t(l) &&
                                          (a ||
                                              (lY.Ay.getMember(e.id, l.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              lJ.$3({ permission: lm.xBc.MANAGE_GUILD, user: l, context: e })),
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
var uT = n(957071),
    uL = n(927659),
    u$ = n(351906),
    uD = n(407653),
    uO = n(322915);
function uq(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: a, onSelect: s } = e,
        u = (0, c.bG)([u$.A], () => u$.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        d = `${t}-files`;
    if (0 === l.length) return null;
    let f = l.map((e, t) =>
            "user" === e.kind
                ? (0, i.jsx)(
                      uL.Ay.User,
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
                      uL.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, i.jsx)(uD.A, { projectId: n, file: e.file, className: uO.Vk }),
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
    return (0, i.jsx)(uL.Ay, {
        id: t,
        className: uO.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, i.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": ej.intl.string(eb.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, i.jsx)(uF, { titleId: o, title: ej.intl.string(eb.default.Vb3sUg), children: h })
                    : null,
                g.length > 0
                    ? (0, i.jsx)(uF, { titleId: d, title: ej.intl.string(eb.default.zA5KLM), children: g })
                    : null,
            ],
        }),
    });
}
function uF(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, i.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, i.jsx)(x.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: uO.Gf, children: n }),
            l,
        ],
    });
}
var uG = n(719442),
    uU = n(355622),
    uz = n(408018),
    uB = n(186306),
    uK = n(323350),
    uW = n(35277),
    uH = n(68059),
    uV = n(267102),
    uX = n(259691);
let uY = (0, af.createChannelRecord)({ id: "1", type: lm.rbe.DM });
function uZ(e) {
    let t = ux.VW.end(e, []);
    return { anchor: t, focus: t };
}
function uJ(e) {
    return (0, uK.WO)(ux.VW.richValue(e), { mode: "raw" });
}
function uQ(e, t) {
    ((e.children = (0, uz.x7)(t)), (e.selection = uZ(e)), e.onChange());
}
function u0(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(r2.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, i.jsxs)("span", { ...t, contentEditable: !1, children: [(0, i.jsx)(uX.A, { attachmentId: r }), n] });
}
var u1 = n(366811);
function u2(e, t) {
    return e.split("/").some((e, n, l) => e === t && "conjure" === l[n - 1]);
}
function u3(e) {
    let t = u1.A.getState().path;
    return u2(window.location.pathname, e) && (null == t || u2(t, e));
}
function u4(e, t) {
    return null != t && (0, tW.vq)(e) && t.contains(e);
}
var u5 = n(497437),
    u7 = n(465410);
let u6 = "body-md/normal",
    u8 = null;
function u9(e) {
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
                frontFrom: 1e3 * (0, uf._R)(f),
                frontTo: 1e3 * (0, uf._R)(m),
                backFrom: 1e3 * (0, uf.T)(f),
                backTo: 1e3 * (0, uf.T)(m),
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
        N = (0, c.bG)([av.Ay], () => av.Ay.useReducedMotion),
        E = t === ej.intl.string(eb.default.Zc7gML),
        _ = r === t && E;
    function M(e, t, n) {
        let l = null != n;
        return (0, i.jsx)("span", {
            ref: n,
            className: o()(u5.VT, { [u5.qk]: l }),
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
            children: (0, i.jsx)(um.e, { shortcut: "tab", className: u5.xT, keyClassName: e }),
        });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ud.o, {
                text: t,
                variant: u6,
                delay: null,
                duration: 1e3,
                trailingWidth: g,
                className: o()(u5.xM, { [u5.s2]: l }),
                onStart: C,
                onComplete: () => s(t),
            }),
            M(u5.IS, n || (!N && "out" === w), u),
            (0, i.jsx)("span", {
                ref: d,
                className: u5.QI,
                "aria-hidden": !0,
                children: (0, i.jsx)(x.E, { variant: u6, tag: "span", children: t }),
            }),
            _
                ? (0, i.jsxs)("span", {
                      className: u5.rL,
                      "aria-hidden": !0,
                      children: [
                          (0, i.jsx)(x.E, { variant: u6, tag: "span", className: u5.xM, children: t }),
                          M(u5.IS, !0),
                      ],
                  })
                : null,
        ],
    });
}
let oe = a.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                aiPaused: l = !1,
                running: r,
                restoring: s = !1,
                onSend: u,
                onInterrupt: f,
                escapeScopeRef: m,
                onUploadFile: h,
                onApprove: g,
                onImport: p,
                onSendToOtherProjects: x,
                suggestion: v,
                questionOpen: b = !1,
                secretPending: j = !1,
                hasPendingContext: y = !1,
                onDraftHasTextChange: w,
                modelSettings: k,
                onModelSettingsChange: A,
                visible: C = !0,
            } = e,
            S = n && !l,
            I = (function (e) {
                let t = a.useContext(uV.Ay),
                    [n] = a.useState(() => {
                        let n = (0, uG.ie)();
                        return (
                            (n.children = (0, uz.x7)(e)),
                            (n.selection = uZ(n)),
                            (0, uH.a)({
                                editor: n,
                                chatInputType: uU.oU.GENERIC_RICH_TEXTAREA,
                                channel: uY,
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
                                    for (let [t, l] of ux.VW.nodes(e, { at: [], match: ux.l5.isText }))
                                        for (let e of t.text.matchAll(r2.$c)) {
                                            let t = e.index ?? 0;
                                            n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                        }
                                    (n.length > 0 &&
                                        uB.o.withMergedEntry(e, () =>
                                            ux.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    uW.b.textToVoid(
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
            })(r5.A.getDraft(t)),
            [N, E] = a.useState(() => uJ(I));
        (0, uI.N$)(N);
        let _ = a.useRef(N),
            [M, P] = a.useState(null),
            R = a.useCallback(() => {
                let e = uJ(I);
                (e !== _.current && ((_.current = e), (0, uS.I)(t, e), E(e)),
                    P(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !ux.ZF.isCollapsed(t)) return null;
                            let [n] = ux.VW.node(e, t.anchor.path);
                            return ux.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(I),
                    ));
            }, [I, t]),
            T = a.useCallback((e) => uQ(I, e), [I]),
            $ = "" !== N.trim();
        a.useEffect(() => w?.($), [$, w]);
        let D = a.useRef(t);
        a.useLayoutEffect(() => {
            D.current !== t && ((D.current = t), uQ(I, r5.A.getDraft(t)));
        }, [I, t]);
        let O = (0, c.bG)([av.Ay], () => av.Ay.isSubmitButtonEnabled),
            [q, F] = a.useState(!1),
            [G, U] = a.useState(!1);
        (a.useEffect(() => {
            r ? U(!1) : (q && U(!0), F(!1));
        }, [r, q]),
            a.useEffect(() => {
                if (!G) return;
                let e = setTimeout(() => U(!1), on);
                return () => clearTimeout(e);
            }, [G]));
        let {
                drafts: z,
                addFiles: K,
                pasteFiles: W,
                removeDraft: H,
                settled: V,
                takeRefs: X,
            } = (0, tZ.FM)({ projectId: t, surface: "chat", onUploadFile: h }),
            Y = el.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && Q(n);
            }),
            Z = el.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            J = a.useRef(Z);
        a.useEffect(() => {
            let e = J.current;
            ((J.current = Z), S && null != e && null != Z && Z !== e && ux.VW.focus(I));
        }, [Z, S, I]);
        let ee = "" !== N.trim() || z.length > 0 || y || Y,
            et = S && ee && V,
            [en, er] = a.useState(null);
        a.useEffect(() => {
            if (null == en) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => er(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [en]);
        let es = (0, uE.rU)(t),
            [ed, ef] = a.useState(null),
            [em, eh] = a.useState(0),
            eg = a.useMemo(() => (null != M && S ? (0, uN.OG)(M, M.length) : null), [M, S]),
            ep = eg?.start ?? null;
        a.useEffect(() => {
            null == ep ? ef(null) : (0, uE.IP)(t);
        }, [ep, t]);
        let ex = ep === ed ? null : eg,
            ev = uR(t, ex?.text ?? null),
            ew = uR(t, N.includes("@") ? "" : null, !1),
            ek = a.useMemo(() => (null == ex ? [] : (0, uN.l$)(ev, es, ex.text)), [ex, ev, es]),
            eA = ex?.text;
        a.useEffect(() => eh(0), [eA]);
        let eC = ek.length > 0,
            eS = Math.min(em, Math.max(0, ek.length - 1)),
            eI = a.useId(),
            eN = a.useCallback(
                (e) => {
                    let t = ek[e];
                    null != ex &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (uW.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                uW.b.insertText(e, `${n} `));
                        })(I, ex.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [ek, ex, I],
            ),
            eE = a.useCallback(() => {
                if (!et) return;
                let e = X(),
                    n = Y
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
                                          { nonce: i, messageKey: a } = (0, ey.Wx)(e, t, r),
                                          s = { projectId: e, nonce: i, job: null, thumbUrl: null };
                                      (n5.set(a, s),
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
                                                              l = nk(e),
                                                              r = nk(e);
                                                          if (null == l || null == r) return null;
                                                          return (
                                                              nw(r.ctx, t, e),
                                                              l.ctx.drawImage(n, 0, 0),
                                                              l.ctx.drawImage(r.canvas, 0, 0),
                                                              await l.toBlob()
                                                          );
                                                      } finally {
                                                          n.close();
                                                      }
                                                  })(e, n),
                                              upload: (t) =>
                                                  (0, tV.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                              isStaged: (t) => (0, tV.n6)(e, t.id),
                                              send: (n) => (0, ey.dv)(e, t, [...r, n], { nonce: i }),
                                              update: (e, t) => {
                                                  (null != t &&
                                                      null == s.thumbUrl &&
                                                      (s.thumbUrl = URL.createObjectURL(t)),
                                                      n6(a, {
                                                          status: e,
                                                          thumbUrl: s.thumbUrl,
                                                          retry: () => s.job?.retry(),
                                                      }),
                                                      "sent" === e &&
                                                          (n5.delete(a),
                                                          window.setTimeout(() => {
                                                              (n6(a, null),
                                                                  null != s.thumbUrl &&
                                                                      URL.revokeObjectURL(s.thumbUrl));
                                                          }, 6e4)));
                                              },
                                          })));
                                  }
                              );
                          })(t)
                        : null;
                u((0, uN.wl)(N, ew), e.length > 0 ? e : void 0, n ?? void 0);
                let l = (function (e, t, n) {
                    let l,
                        r,
                        i = n.split("\n", 1)[0] ?? "";
                    if (null == e || "" === i) return i;
                    null == u8 && (u8 = document.createElement("canvas").getContext("2d"));
                    let a = u8;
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
                })(or(e$.current), eK.current, (0, uN.Lj)(N));
                ("" !== l && er(l), T(""), ef(null));
            }, [et, Y, t, N, ew, u, X, T]),
            e_ = a.useCallback(
                (e) => {
                    (e.preventDefault(), eE());
                },
                [eE],
            ),
            eM = a.useCallback(() => {
                null != f && !q && (F(!0), f(), S && ux.VW.focus(I));
            }, [f, q, S, I]);
        !(function (e) {
            let { active: t, projectId: n, scopeRef: l, onEscape: r } = e,
                i = a.useRef(r);
            (a.useEffect(() => {
                i.current = r;
            }),
                a.useEffect(() => {
                    if (!t) return;
                    let e = u4(document.activeElement, l?.current);
                    function r(t) {
                        e = u4(t.target, l?.current);
                    }
                    function a(t) {
                        var r, a, s;
                        "Escape" === t.key &&
                            !t.isComposing &&
                            u3(n) &&
                            ei(n)?.active !== !0 &&
                            !L(n).active &&
                            ((r = t.target),
                            (a = l?.current),
                            (s = e),
                            ((0, tW.vq)(r) && r !== document.body && r !== document.documentElement
                                ? !!u4(r, a) && null == r.closest('input, textarea, [contenteditable="true"]')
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
        })({ active: r && null != f && C, projectId: t, scopeRef: m, onEscape: eM });
        let eP = (r && null != f) || G,
            eR = null == v || "" !== N || !S || s || y ? null : v,
            eT = a.useCallback(
                (e) => {
                    if (eC && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = ek.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eh((eS + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eN(eS));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), ef(ex?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && ei(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), eo(t));
                        return;
                    }
                    if ("Escape" === e.key && r && null != f && u3(t)) {
                        (e.preventDefault(), e.stopPropagation(), eM());
                        return;
                    }
                    if ("Tab" === e.key && !e.shiftKey && null != eR) {
                        (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), T(eR));
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != g && (e.preventDefault(), g());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eE());
                },
                [eE, g, r, f, eM, eR, T, eC, ek.length, eS, eN, ex, t],
            ),
            eL = a.useCallback(
                (e) => {
                    S && W(e);
                },
                [S, W],
            );
        (0, uv.Vo)({
            event: lm.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return eL(t);
            },
        });
        let e$ = a.useRef(null),
            eD = a.useCallback(() => {
                let e = _.current;
                x?.((0, uN.Lj)(e), () => {
                    _.current === e && T("");
                });
            }, [x, T]),
            [eO, eq] = a.useState(0),
            [eF, eG] = a.useState(!1);
        a.useEffect(() => {
            if (0 === N.length) return void eG(!1);
            let e = or(e$.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && eq(t);
            }
            eG(!0);
            let t = setTimeout(() => eG(!1), ot);
            return () => clearTimeout(t);
        }, [N]);
        let eU = a.useMemo(() => ({ "--custom-glow-x": `${eO}px` }), [eO]),
            ez = eF ? ` ${u5.EB}` : "",
            eB = s
                ? ej.intl.string(eb.default.qqlUiW)
                : l
                  ? ej.intl.string(eb.default.Z0hyNL)
                  : S
                    ? y
                        ? ej.intl.string(eb.default.knUjL3)
                        : Y
                          ? ej.intl.string(eb.default["6rXxwa"])
                          : j
                            ? ej.intl.string(eb.default.VxH5vv)
                            : b
                              ? ej.intl.string(eb.default.IevBEw)
                              : ej.intl.string(r ? eb.default["0BJa/0"] : eb.default.TEeU7z)
                    : ej.intl.string(eb.default.zZ9NgM),
            eK = a.useRef(0),
            eW = a.useRef(null),
            eH = a.useCallback((e) => {
                if ((eW.current?.disconnect(), null == e)) return;
                eK.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    eK.current = e.clientWidth;
                });
                (t.observe(e), (eW.current = t));
            }, []),
            eV = a.useId(),
            eX = a.useId(),
            eY = null != eR,
            eZ = en ?? eR ?? eB,
            eJ = "" === N && "" !== eZ;
        return (0, i.jsxs)("form", {
            onSubmit: e_,
            className: u5.DA,
            children: [
                eC
                    ? (0, i.jsx)(uq, {
                          id: eI,
                          projectId: t,
                          suggestions: ek,
                          selectedIndex: eS,
                          onHover: eh,
                          onSelect: eN,
                      })
                    : null,
                z.length > 0 || Y
                    ? (0, i.jsxs)("div", {
                          className: u5.lN,
                          children: [
                              z.map((e) => (0, i.jsx)(tZ.Nl, { draft: e, onRemove: H }, e.localId)),
                              Y ? (0, i.jsx)(uk, { projectId: t }) : null,
                          ],
                      })
                    : null,
                (0, i.jsx)("span", { className: `${u5.wg} ${u5.LP}${ez}`, style: eU, "aria-hidden": !0 }),
                (0, i.jsx)("span", { className: `${u5.wg} ${u5.L3}${ez}`, style: eU, "aria-hidden": !0 }),
                (0, i.jsxs)("div", {
                    className: u5.VA,
                    ref: e$,
                    children: [
                        (0, i.jsx)(uT.A, {
                            navId: "conjure-composer-attach",
                            disabled: !S,
                            buttonClassName: `${u5.Y0} ${u5.nu}`,
                            iconClassName: u5.Qu,
                            onAddFiles: K,
                            onImport: p,
                            onSendToOtherProjects: null != x ? eD : void 0,
                        }),
                        eJ
                            ? (0, i.jsx)("div", {
                                  ref: eH,
                                  className: u5.ar,
                                  "aria-hidden": "true",
                                  children: (0, i.jsx)(
                                      u9,
                                      { text: eZ, offering: eY && null == en, typed: null != en },
                                      C ? "visible" : "hidden",
                                  ),
                              })
                            : null,
                        (0, i.jsx)(nG.A, { id: eX, children: ej.intl.string(eb.default.ldNl9x) }),
                        (0, i.jsx)(r2.Fu.Provider, {
                            value: t,
                            children: (0, i.jsx)(up.A, {
                                editor: I,
                                containerClassName: o()(u5.sq, u7.dv),
                                className: u5.jp,
                                readOnly: !S,
                                canFocus: S,
                                onChange: R,
                                onBlur: () => P(null),
                                onKeyDown: eT,
                                onPaste: eL,
                                renderExtraElement: u0,
                                "aria-labelledby": eX,
                                "aria-describedby": eJ ? eV : void 0,
                                "aria-autocomplete": "list",
                                "aria-haspopup": "listbox",
                                "aria-expanded": eC,
                                "aria-controls": eC ? eI : void 0,
                                "aria-activedescendant": eC ? ((0, uL.aI)(eS) ?? void 0) : void 0,
                            }),
                        }),
                        eJ ? (0, i.jsx)(nG.A, { id: eV, children: eB }) : null,
                        (0, i.jsx)("div", {
                            className: u5.Sz,
                            onMouseDown: eP ? ol : void 0,
                            children: eP
                                ? (0, i.jsx)(d.m, {
                                      text: ej.intl.string(eb.default.wiguT0),
                                      ariaHidden: !0,
                                      children: (0, i.jsx)("button", {
                                          type: "button",
                                          className: `${u5.Y0} ${u5.$E} ${u5.PG}`,
                                          disabled: q || !r,
                                          onClick: eM,
                                          "aria-label": ej.intl.string(eb.default.wiguT0),
                                          children: (0, i.jsx)(r6.StopIcon, {
                                              size: "custom",
                                              width: 20,
                                              height: 20,
                                              color: "currentColor",
                                          }),
                                      }),
                                  })
                                : k?.tierSettings != null && null != A
                                  ? (0, i.jsx)(uC.A, {
                                        settings: k.tierSettings,
                                        tiers: k.tiers,
                                        choices: k.choices,
                                        disabled: !S,
                                        onChange: A,
                                        className: `${u5.Y0} ${u5.$E}`,
                                        icon: (0, i.jsx)(uh.FiltersHorizontalIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    })
                                  : null,
                        }),
                        O
                            ? (0, i.jsxs)("div", {
                                  className: u5.fF,
                                  children: [
                                      (0, i.jsx)("div", { className: u5.MT }),
                                      (0, i.jsx)("button", {
                                          type: "submit",
                                          className: u5.rt,
                                          disabled: !et,
                                          "aria-label": ej.intl.string(eb.default.rxW2cl),
                                          children: (0, i.jsx)(ug.SendMessageIcon, {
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
    ot = 1500,
    on = 1e3;
function ol(e) {
    e.preventDefault();
}
function or(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
var oi = n(709753),
    oa = n(540338);
function os(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, nL.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var ou = n(986109);
let oo = a.createContext(null);
function oc(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: s = !1,
            continuation: u = !1,
            onContextMenu: c,
        } = e,
        d = a.useContext(oo),
        [f, m] = a.useState(() => av.Ay.useReducedMotion || (null != l && d?.current.has(l) === !0)),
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
        className: o()(ou.xk, { [ou.g5]: f, [ou.Qo]: s, [ou.q3]: u }),
        children: n,
    });
}
function od(e) {
    return e?.state === "action_needed" && e.permissionsChanged;
}
var of = n(165963);
let om = {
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
            if (!t || n || i || a || s || od(l)) return null;
            let u = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != u && r >= u ? "card" : null;
        },
        dismissal: "forever",
    },
    oh = new Map(),
    og = "live_behind";
var op = n(722268);
function ox(e, t, n) {
    let l = a.useMemo(() => rT(t), [t]),
        { saved: r, superseded: i } = rW(e, l, n),
        s = (0, c.bG)(
            [rP.A],
            () => {
                let t = rP.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : rH({ kind: "settings", request: l, askId: n, saved: r, superseded: i }, t).status;
            },
            [l, n, e, r, i],
        );
    return a.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var ov = n(985751);
function ob(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind || "context_boundary" === e.kind;
}
function oj(e) {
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
let oy = [6e4, 9e4, 12e4];
var ow = n(292771);
function ok(e) {
    let { presentation: t, render: n } = e,
        l = (0, c.bG)([av.Ay], () => av.Ay.useReducedMotion),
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
            className: ow.wg,
            children: r.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: o()(ow.qd, e.leaving ? ow.dv : ow.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var oA = n(247171);
function oC(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: a } = e;
    return (0, i.jsxs)("div", {
        className: o()(oA.row, r),
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: o()(oA.gutter, oA[n]),
                "aria-hidden": !0,
                children: (0, i.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, i.jsx)("div", { className: oA.content, children: a }),
        ],
    });
}
var oS = n(830205);
function oI(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oC, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: oS.aK,
        children: (0, i.jsxs)("div", {
            className: oS.n8,
            children: [
                (0, i.jsx)(x.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: oS.Qq,
                    children: l,
                }),
                null != n
                    ? (0, i.jsx)("div", {
                          className: oS.X8,
                          children: (0, i.jsx)(d.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tk.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: ta.XSmallIcon,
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
function oN(e) {
    let { projectId: t } = e,
        n = a.useContext(tj.bI);
    return (0, i.jsx)(oI, {
        icon: a4.ShieldIcon,
        children: ej.intl.format(eb.default["0S9HY8"], {
            onReview: async () => {
                null != n && (await (0, tj.vL)(t, n.guildId));
            },
        }),
    });
}
var oE = n(443865),
    o_ = n(716502);
function oM(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, i.jsx)(oC, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: o_.Nr,
        children: (0, i.jsxs)("section", {
            className: o_.Qs,
            children: [
                l,
                null != n
                    ? (0, i.jsx)("div", {
                          className: o_.X8,
                          children: (0, i.jsx)(d.m, {
                              text: ej.intl.string(ej.t.WAI6xu),
                              asContainer: !0,
                              children: (0, i.jsx)(tk.K, {
                                  "aria-label": ej.intl.string(ej.t.WAI6xu),
                                  icon: ta.XSmallIcon,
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
function oP(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: o_.DD,
        children: t,
    });
}
function oR(e) {
    let { children: t } = e;
    return (0, i.jsx)(x.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: o_.rf,
        children: t,
    });
}
function oT(e) {
    let { children: t } = e;
    return (0, i.jsx)("div", { className: o_.o1, children: t });
}
let oL = {
    ...om,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, i.jsxs)(oM, {
            icon: oE.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, i.jsx)(oP, { children: ej.intl.string(eb.default.OJlbhX) }),
                (0, i.jsx)(oR, { children: ej.intl.string(eb.default["3vJBni"]) }),
                (0, i.jsx)(oT, {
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
var o$ = n(95635);
function oD(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, tE.A)(t, n);
    return (0, i.jsx)(oI, {
        icon: o$.UploadIcon,
        onDismiss: l,
        children: ej.intl.format(eb.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let oO = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            let { turn: t, publish: n } = e;
            return null != t && od(n) ? "hint" : null;
        },
        render: (e, t) => {
            let {
                context: { projectId: n },
            } = t;
            return (0, i.jsx)(oN, { projectId: n });
        },
    },
    {
        id: og,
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
                (null != n.publishCta && sC(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(og)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, i.jsx)(oD, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    oL,
];
var oq = n(817921);
function oF(e) {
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
                    ((i = (0, tj.Ay)(t)),
                    (s = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id)),
                    (o = null != (u = n.at(-1)) ? Math.max(u.created_at, u.finished_at ?? 0, u.settled_at ?? 0) : null),
                    (f = null != (d = (0, op.Jm)(t)) ? Math.max(o ?? 0, d) : null),
                    (m = Math.max((0, ov.r)(o, oy), (0, ov.r)(f, oy))),
                    (h = null != (0, rw.pL)(t)),
                    (g = (0, op.$p)(t)),
                    (p = (0, c.bG)(
                        [tI.A],
                        () => tI.A.isProjectPublishing(t) || tI.A.getPublishStatus(t)?.publishing === !0,
                        [t],
                    )),
                    (x = (0, c.bG)(
                        [tI.A],
                        () => {
                            let e = tI.A.getPublishStatus(t)?.publishState;
                            return null != e && (0, t_.l)(e);
                        },
                        [t],
                    )),
                    (v = a.useMemo(
                        () =>
                            (function (e) {
                                let t = new Set(),
                                    n = new Set();
                                for (let l of e) {
                                    if ("assistant" !== l.role || ob(l) || "side_reply" === l.kind) continue;
                                    let e = l.turn_id ?? l.id;
                                    null != l.proposal || null != l.clarification || null != l.intake
                                        ? n.add(e)
                                        : (0, nL.BL)(l) && t.add(e);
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
                                    if (!ob(n)) {
                                        if ("user" === n.role) return null;
                                        if ((0, nL.BL)(n)) return n;
                                        if (!(0, nL.B0)(e, t)) break;
                                    }
                                }
                                return null;
                            })(n)) || oj(b)
                            ? null
                            : b),
                    (k = ox(t, (w = u?.projectEvent?.type === "remixed" ? u.projectEvent : null), u?.id)),
                    (A = w?.settings_keys?.length ?? 0),
                    (C = (0, c.bG)([rP.A], () => A > 0 && null == rP.A.getSettings(t), [A, t])),
                    (S = (0, oi.WT)(t)),
                    {
                        projectId: t,
                        turn: j,
                        publish: i,
                        draftHasText: l,
                        agentIdle:
                            (null == (I = (0, nL.Ji)(n)) || !!(0, nL.B0)(n, n.lastIndexOf(I))) &&
                            (null == b || !oj(b)) &&
                            null == os(n) &&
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
                            let l = oh.get(`${t}:${e}`);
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
                        isDismissed: (e) => (0, of.VS)(e, t),
                        onAskForIdeas: r,
                    });
            ((0, of.$p)(),
                (N = a.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                a.useEffect(() => {
                    N && (0, of.qv)(om, t);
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
                P = [_, M].filter((e) => null != e);
            return (
                a.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of P)
                        0 !== E.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                oh.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                P.map((e) => ({
                    ...e,
                    options: { context: E, dismiss: null != e.tip.dismissal ? () => (0, of.qv)(e.tip, t) : void 0 },
                }))
            );
        })(oO, t, n, l, r);
    return 0 === s.length
        ? null
        : (0, i.jsx)(oc, {
              role: "assistant",
              continuation: !0,
              children: (0, i.jsx)("div", {
                  className: oq.X,
                  children: s.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, i.jsx)(ok, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
var oG = n(52133),
    oU = n(732159),
    oz = n(888366),
    oB = n(862026),
    oK = n(291192);
function oW(e) {
    let { projectId: t, contextSwitch: n } = e,
        l = a.useId(),
        r = (0, oB.L)(t, n);
    if (null == r) return null;
    let { action: s } = r;
    return (0, i.jsxs)("div", {
        className: oK.Ac,
        role: "group",
        "aria-labelledby": l,
        children: [
            (0, i.jsxs)("div", {
                className: oK.Sp,
                children: [
                    (0, i.jsx)("span", { className: oK.q3 }),
                    (0, i.jsxs)("span", {
                        className: oK.g8,
                        children: [
                            (0, i.jsx)(oz.ChatPlusIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, i.jsx)(x.E, {
                                id: l,
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                children: r.label,
                            }),
                        ],
                    }),
                    (0, i.jsx)("span", { className: oK.q3 }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: oK.nM,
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
                                          (0, i.jsx)(lS.Q, {
                                              text: s.text,
                                              textVariant: "body-sm/medium",
                                              disabled: s.disabled,
                                              onClick: () => {
                                                  var e;
                                                  return s.confirm
                                                      ? ((e = s.onPress),
                                                        void (0, e_.mM)(() =>
                                                            Promise.resolve((t) =>
                                                                (0, i.jsx)(oU.u, {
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
var oH = n(345942),
    oV = n(727419),
    oX = n(576705);
function oY(e) {
    let { guildId: t, update: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            " ",
            ej.intl.format(n ? eb.default.esEGL5 : eb.default["XrN+Bg"], {
                onOpen: () => oV.A.open(t, lm.BEX.GUILD_AUTOMOD),
            }),
        ],
    });
}
var oZ = n(976860);
function oJ(e) {
    return (0, c.bG)([tg.Ay, ao.A], () => {
        let t = tg.Ay.getProject(e);
        return null == t ? "" : (ao.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var oQ = n(951465),
    o0 = n(369455);
function o1(e) {
    var t, n, l;
    let r,
        a,
        { projectId: s, notice: u } = e,
        o = oJ(s),
        d =
            null ==
            (a = (0, c.bG)([tg.Ay, lZ.A], () => {
                let e = tg.Ay.getProject(s);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (lZ.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: a.id, name: a.name },
        f = (0, c.cf)([tg.Ay, tI.A, lZ.A, oX.A], () => {
            let e = tg.Ay.getProject(s);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eF.q7.AUTOMOD) === !0 ||
                    tI.A.getPublishStatus(s)?.surface === "automod",
                n = lZ.A.getGuild(e.guild_id),
                l = null != n && oX.A.can(lm.xBc.MANAGE_GUILD, n);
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
                        null != d && (0, oH.u)(d.guildId);
                    },
                },
            ),
            null != f.guildId
                ? (0, i.jsx)(oY, { guildId: f.guildId, update: u.update })
                : !f.automod && u.update && null != u.published_revision
                  ? (0, i.jsx)(o2, { projectId: s, notice: u })
                  : null,
        ],
    });
}
function o2(e) {
    let { projectId: t, notice: n } = e,
        l = (function (e, t) {
            let n = s.useContext(tj.bI)?.guildId ?? null,
                l = t.published_revision ?? null,
                { sent: r, canOffer: i } = (0, c.cf)(
                    [tI.A, tg.Ay],
                    () => {
                        let r = tI.A.getPublishStatus(e),
                            i = tg.Ay.getProject(e);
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
                                (0, tg.jf)(i),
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
                                        className: o0.Z,
                                        onClick: () =>
                                            (function (e) {
                                                let { guildId: t, channelId: n, messageId: l } = e;
                                                (0, oZ.pX)(lm.BVt.CHANNEL(t, n, l));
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
                                        r = tg.Ay.getProject(e),
                                        i = null == r ? null : (0, tj.KL)(r, l);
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
                                null != e && (0, oQ.A)(e);
                            },
                        }),
              ],
          });
}
var o3 = n(73153),
    o4 = n(505527),
    o5 = n(367790),
    o7 = n(354777),
    o6 = n(491182),
    o8 = n(74096),
    o9 = n(549587),
    ce = n(448368),
    ct = n(21299),
    cn = n(538355),
    cl = n(715628),
    cr = n(752636),
    ci = n(9842),
    ca = n(589022),
    cs = n(967198),
    cu = n(531685),
    co = n(503275);
let cc = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]);
function cd(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function cf(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function cm(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = cf(e, t),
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
    if (cd(r) && cd(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && cd(cf(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function ch(e, t) {
    let { streaming: n } = t,
        l = (0, c.bG)([av.Ay], () => av.Ay.useReducedMotion),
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
                      for (; i > 0 && cm(t, i);) i--;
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
                                    for (; l > t + 1 && n - l < 12 && cc.has(e.charAt(l - 1));) l--;
                                    return cc.has(e.charAt(l - 1)) ? n : l;
                                })(t, r, Math.min(t.length, r + a));
                                let u = s;
                                for (; u < t.length && u - s < 32 && cm(t, u);) u++;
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
var cg = n(624479),
    cp = n(890377),
    cx = n(92446),
    cv = n(957565),
    cb = n(180227);
function cj(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: o()(cb.QE, { [cb.Rn]: t }),
              children: (0, i.jsx)(aK.Ay, {
                  children: n.map((e) =>
                      (0, i.jsx)(
                          aK.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function cy(e) {
    return cv.p5 && 0 !== e.length
        ? [{ id: "copy-text", label: ej.intl.string(ej.t.JrGD7E), icon: cg.CopyIcon, onClick: () => (0, cv.C)(e) }]
        : [];
}
function cw(e) {
    let { content: t, groupStart: n, onQueuedAction: l } = e,
        r =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: ej.intl.string(eb.default.CXtLD2),
                          tooltip: ej.intl.string(eb.default.DOb1HM),
                          icon: cp.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: ej.intl.string(eb.default.urZwpN),
                          icon: ta.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, i.jsx)(cj, { groupStart: n, actions: [...r, ...cy(t)] });
}
function ck(e) {
    let { content: t, groupStart: n, onRestoreVersion: l, onViewTrace: r } = e,
        a =
            null == l
                ? []
                : [{ id: "restore-version", label: ej.intl.string(eb.default.H8Jfhu), icon: t7.UndoIcon, onClick: l }],
        s = null == r ? [] : [{ id: "view-trace", label: "View Trace", icon: cx.BugIcon, onClick: r }];
    return (0, i.jsx)(cj, { groupStart: n, actions: [...a, ...cy(t), ...s] });
}
var cA = n(767059);
let cC = (0, af.createChannelRecord)({ id: "conjure-builder", type: lm.rbe.DM }),
    cS = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    };
function cI(e, t) {
    return null == e ? e : (0, i.jsx)("div", { className: o()(cb.Yq, { [cb.x1]: t }), children: e });
}
function cN(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let cE = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function c_(e, t, n) {
    let { content: l } = (0, cn.A)(e, cE),
        r = a.useMemo(() => ((0, r2.aW)(e.content) ? (0, o7.z2)(us.U, e, cE).content : null), [e]) ?? l,
        s = a.useMemo(() => ({ message: e, channel: cC, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, i.jsx)(o8.Ay, { className: n, message: e, content: r, compact: !1 })
          : (0, cl.A)(s, r);
}
function cM(e) {
    let [t, n] = a.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = a.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = a.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        s = (0, ct.m)(e, cC, t.usernameProfile, l),
        u = (0, ct.Jo)(t.avatarProfile, l),
        o = (0, c.bG)([cs.A], () => cs.A.getGuildId()),
        d = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        f = a.useCallback(
            (t) => {
                let n = y.default.getUser(e.author.id) ?? e.author;
                return null == d ? null : (0, i.jsx)(ca.A, { ...t, user: n, currentUser: d, guildId: o ?? void 0 });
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
let cP = { formatInline: !0, allowGameMentions: !0 };
function cR(e) {
    let { baseMessage: t, referenced: n, selected: l, onJumpToReplied: r } = e,
        { content: s } = (0, cn.A)(n, cP),
        u = a.useMemo(() => {
            let e = "" === n.content ? null : (0, r2.aW)(n.content) ? (0, o7.z2)(us.U, n, cP).content : s;
            return null == l
                ? e
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("span", {
                              className: cb.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cb.Rj,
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
            [lc.A],
            () => ({
                isReplyAuthorBlocked: lc.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: lc.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        f = (0, az.X4)(n),
        m = (0, az.X4)(t),
        h = cM(n);
    return (0, i.jsx)(ce.A, {
        repliedAuthor: f,
        baseAuthor: m,
        baseMessage: t,
        channel: cC,
        referencedMessage: { state: ci.a.LOADED, message: n },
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
function cT(e) {
    let { message: t, author: n } = e,
        l = cM(t);
    return (0, i.jsx)(o9.Ay, {
        message: t,
        channel: cC,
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
function cL(e) {
    let { content: t, createdAt: n, userId: l, accessories: r, groupStart: s, onQueuedAction: u } = e,
        o = (0, co.vm)(l),
        c = a.useMemo(() => (0, az.FT)(o, null), [o]),
        d = a.useMemo(() => M(t), [t]),
        f = d?.body ?? t,
        m = (0, uN.Qu)(f),
        h = a.useMemo(() => {
            if (null == o) return null;
            let e = (0, ad.Ay)({ channelId: cC.id, content: f, author: o });
            return (0, ac.rh)({ ...e, timestamp: cN(n, e.timestamp), state: lm.cmJ.SENT });
        }, [f, o, n]);
    return null == h
        ? null
        : (0, i.jsx)(
              c$,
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
function c$(e) {
    let { message: t, author: n, content: l, selected: r, accessories: a, groupStart: s = !0, onQueuedAction: u } = e,
        o = c_(t, l);
    return (0, i.jsx)(o6.A, {
        className: cb.yE,
        author: n,
        childrenHeader: s ? (0, i.jsx)(cT, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? o
                : (0, i.jsxs)("div", {
                      className: cb.zq,
                      children: [
                          (0, i.jsxs)("span", {
                              className: cb.GV,
                              children: [
                                  (0, i.jsx)(g.ExperimentalDirectSelectIcon, {
                                      className: cb.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, i.jsx)("span", { className: cb.WO, children: o }),
                      ],
                  }),
        childrenAccessories: cI(a, "" !== l),
        childrenButtons: (0, i.jsx)(cw, { content: l, groupStart: s, onQueuedAction: u }),
    });
}
function cD(e) {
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
        { text: f, revealing: m } = ch(t, { streaming: (0, c.bG)([cu.A], () => o && cu.A.isFocused(), [o]) }),
        h = a.useMemo(() => (0, az.FT)(null, null), []),
        g = a.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        p = r?.userId,
        x = (0, co.vm)(p),
        v = a.useMemo(() => (null == r ? null : M(r.content)), [r]),
        b = a.useMemo(() => {
            if (null == r || null == x) return null;
            let e = (0, ad.Ay)({ channelId: cC.id, content: v?.body ?? r.content, author: x });
            return (0, ac.rh)({ ...e, id: r.id, timestamp: cN(r.createdAt, e.timestamp), state: lm.cmJ.SENT });
        }, [r, v, x]),
        j = a.useMemo(() => (null == r ? void 0 : { channel_id: cC.id, message_id: r.id }), [r]),
        [y] = a.useState(() => (0, ad.Ay)({ channelId: cC.id, content: "", author: cS })),
        w = a.useMemo(
            () =>
                (0, ac.rh)({
                    ...y,
                    timestamp: cN(n, y.timestamp),
                    state: lm.cmJ.SENT,
                    ...(null != j ? { type: lm.lAJ.REPLY, message_reference: j } : {}),
                }),
            [y, n, j],
        ),
        k = a.useMemo(() => w.set("content", f), [w, f]),
        A = a.useMemo(
            () => (0, cr.A)({ message: w, channel: cC, author: g, guildId: void 0, isGroupStart: u }),
            [w, g, u],
        ),
        C = c_(k, f, cb.OS);
    return (0, i.jsxs)("div", {
        className: cb.$4,
        "data-replying": null != b ? "true" : void 0,
        "data-conjure-revealing": m ? "true" : void 0,
        children: [
            (0, i.jsx)(o6.A, {
                className: cb.yE,
                author: g,
                childrenRepliedMessage:
                    null == b
                        ? null
                        : (0, i.jsx)(cR, { baseMessage: w, referenced: b, selected: v?.label, onJumpToReplied: s }),
                childrenHeader: A,
                childrenMessageContent: C,
                childrenAccessories: cI(l, "" !== f),
                disableInteraction: !0,
            }),
            d,
            u ? (0, i.jsx)("img", { className: cb.st, src: cA, alt: "" }) : null,
        ],
    });
}
var cO = n(981879);
function cq(e) {
    let { messageId: t, reaction: n } = e,
        l = a.useMemo(
            () =>
                (0, ac.rh)(
                    { ...(0, ad.Ay)({ channelId: cC.id, content: "" }), id: `conjure:${t}`, state: lm.cmJ.SENT },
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
                (o3.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: cC.id,
                    messageId: l.id,
                    users: [cS],
                    emoji: e,
                    reactionType: o4.v6.NORMAL,
                }),
                    o3.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: cC.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: o4.v6.NORMAL,
                    }));
            }
            return (
                t(),
                o3.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    o3.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, i.jsx)("div", {
            className: cO.H,
            children: (0, i.jsx)(o5.A, {
                message: l,
                channel: cC,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var cF = n(990779),
    cG = n(155899);
function cU(e) {
    let { onSelect: t, onClose: n = tT.Z_, onRestoreVersion: l, onViewTrace: r } = e;
    return (0, i.jsx)(tP.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onSelect: t,
        children: (0, i.jsxs)(tR.rX, {
            children: [
                null != l
                    ? (0, i.jsx)(tR.Dr, {
                          id: "restore-version",
                          label: ej.intl.string(eb.default.H8Jfhu),
                          icon: t7.UndoIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, i.jsx)(tR.Dr, { id: "view-trace", label: "View Trace", icon: cx.BugIcon, action: r })
                    : null,
            ],
        }),
    });
}
function cz(e) {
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
        b = null != v && null != g ? () => cB(v, g) : void 0,
        j =
            ((t =
                (0, eC.BQ)() && "assistant" === x.role && (0, nL.BL)(x)
                    ? (x.turn_id ?? x.steps.find((e) => null != e.turn_id)?.turn_id ?? x.id.replace(/^turn:/, ""))
                    : null),
            (0, c.bG)(
                [cF.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : cF.A.getTimingTraces(l).findLast((e) => {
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
                          for (let n of ((ek = { projectId: e, traceId: t }), [...ew])) n(e);
                      })(l, j)
                : void 0,
        w = x.in_reply_to,
        k = x.restoreProposal;
    return (0, i.jsx)(oc, {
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
                          void (0, tT.jA)(t, (e) => (0, i.jsx)(cU, { ...e, onRestoreVersion: n, onViewTrace: l }))
                      );
                  }
                : void 0,
        children: (0, i.jsx)(cD, {
            groupStart: n.groupStart,
            buttons: (0, i.jsx)(ck, {
                groupStart: n.groupStart,
                content: n.content,
                onRestoreVersion: b,
                onViewTrace: y,
            }),
            content: n.content,
            createdAt: x.created_at,
            replyTo: r,
            onJumpToReplied: null != w && null != a ? () => a(w) : void 0,
            accessories: (0, i.jsx)(uc, {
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
                              cB(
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
function cB(e, t) {
    (0, cG.F)({ onConfirm: () => t(e) });
}
var cK = n(288539),
    cW = n(677683),
    cH = n(677690),
    cV = n(159711);
function cX(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: a } =
            ((t = (0, c.bG)([cW.A], () => cW.A.getOutcome(l))),
            (n = (0, c.bG)(
                [lo.A, y.default, lc.A],
                () => {
                    let e = t?.status === "pinned" ? lo.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, lu.m1)(e, y.default, lc.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        s = ej.intl.string(eb.default.UGAfl9);
    return null != r
        ? (0, i.jsx)(nK, {
              title: s,
              children: (0, i.jsx)(x.E, {
                  className: cV.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? ej.intl.formatToPlainString(eb.default.gKe6Lw, { channelName: a ?? "" })
                          : ej.intl.string(eb.default["+kpQ3v"]),
              }),
          })
        : (0, i.jsx)(nK, { title: s, children: (0, i.jsx)(cY, { projectId: l }) });
}
function cY(e) {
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
            let n = (0, c.bG)([tg.Ay], () => tg.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, c.yK)(
                        [lX.A, oX.A],
                        () =>
                            null == t
                                ? []
                                : lX.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === lm.rbe.GUILD_VOICE && oX.A.can(lm.xBc.MANAGE_CHANNELS, e),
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
                    let t = await (0, cH.pk)(f.id, m);
                    (u(!1), t ? (0, cH.tg)(e, { status: "pinned", channelId: f.id }) : d(!0));
                }, [m, e, f]),
                g = a.useCallback(() => (0, cH.tg)(e, { status: "skipped" }), [e]);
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
        h = (0, lz.A)(n, "voice"),
        g = a.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (h ?? []).filter((t) => e.has(t.value));
        }, [l, h]);
    return (0, i.jsx)("div", {
        className: cV.r,
        children: (0, i.jsxs)(lN.B, {
            gap: 12,
            children: [
                (0, i.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: ej.intl.string(eb.default["1vVBAw"]),
                }),
                g.length > 0
                    ? (0, i.jsx)(ll.Z, {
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
                    className: cV.o,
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
function cZ(e, t, n) {
    return (0, i.jsx)(cK.A, { userId: e, content: `@${t}` }, n);
}
function cJ(e) {
    let { projectId: t, askId: n, event: l } = e,
        r = (function (e, t, n) {
            let l = t.actor_user_id;
            a.useEffect(() => {
                (0, co.Y_)(l);
            }, [l]);
            let r = (0, c.bG)([y.default], () => (null == l ? null : y.default.getUser(l)), [l]),
                i = (0, ah.tx)(r),
                s = oJ(e),
                u =
                    (0, c.bG)([lZ.A], () => (null == t.guild_id ? null : lZ.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    ej.intl.string(eb.default.R1tPlP),
                o = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                d = (0, c.bG)([lZ.A], () => (null == o ? null : lZ.A.getGuild(o)?.name), [o]),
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
        })(t, l, cZ),
        s = ox(t, l, n);
    if ("voice_channel_pin" === l.type) return (0, i.jsx)(cX, { projectId: t });
    let u = (0, i.jsx)(x.E, { variant: "body-md/normal", color: "text-default", children: r });
    return null == s
        ? u
        : (0, i.jsxs)(lN.B, {
              gap: 8,
              children: [u, (0, i.jsx)(ui, { projectId: t, kind: "settings", request: s.request, askId: n })],
          });
}
let cQ = a.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, currentUserId: a, ...s } = e,
                u = n.message,
                o =
                    ((t = "user" === n.kind ? u.id : null),
                    n7.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, r2.DW)(u.attachments, u.content),
                        t = null != e && e.length > 0 ? e : null;
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: u.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cL, {
                            groupStart: n.groupStart,
                            content: u.content,
                            createdAt: u.created_at,
                            userId: u.user_id,
                            accessories:
                                null != t || null != o || null != u.agentReaction
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              null != t ? (0, i.jsx)(ua.A, { projectId: l, attachments: t }) : null,
                                              null != o ? (0, i.jsx)(uA, { send: o }) : null,
                                              null != u.agentReaction
                                                  ? (0, i.jsx)(cq, { messageId: u.id, reaction: u.agentReaction })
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
                                    return (n) => (0, r3.tp)(e, t.id, n);
                            })(l, u, a),
                        }),
                    });
                }
                case "prose":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cD, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            createdAt: u.created_at,
                            accessories:
                                n.hostsAttachments && null != u.attachments
                                    ? (0, i.jsx)(ua.A, { projectId: l, attachments: u.attachments })
                                    : void 0,
                        }),
                    });
                case "activity":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uo, {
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
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cD, {
                            groupStart: n.groupStart,
                            content: null == u.publishNotice ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.publishNotice
                                    ? void 0
                                    : (0, i.jsx)(o1, { projectId: l, notice: u.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, i.jsx)(cD, {
                            groupStart: n.groupStart,
                            content: null == u.projectEvent ? u.content : "",
                            createdAt: u.created_at,
                            accessories:
                                null == u.projectEvent
                                    ? void 0
                                    : (0, i.jsx)(cJ, { projectId: l, askId: u.id, event: u.projectEvent }),
                        }),
                    });
                case "contextBoundary":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        children:
                            null == u.contextSwitch
                                ? null
                                : (0, i.jsx)(oW, { projectId: l, contextSwitch: u.contextSwitch }),
                    });
                case "interrupted":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uo, { projectId: l, interrupted: !0, steps: u.steps }),
                    });
                case "legacyTodos":
                    return (0, i.jsx)(oc, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, i.jsx)(uo, {
                            projectId: l,
                            steps: c0,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: u.todos,
                            provisionalTodo: u.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, i.jsx)(cz, { row: n, projectId: l, ...s });
            }
        },
        function (e, t) {
            return (
                (0, oG.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, oG.A)(e.row, t.row, ["message"]) &&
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
                (0, oG.A)(e.replyTo, t.replyTo) &&
                (0, oG.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    c0 = [],
    c1 = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    c2 = new WeakMap();
function c3(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function c4(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let c5 = ["wheel", "touchstart", "pointerdown", "keydown"];
function c7(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]");
    return t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
}
let c6 = a.memo(function (e) {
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
        P = (0, c.bG)([tI.A], () => tI.A.getPublishStatus(t)),
        R = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id),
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
                                        let t = (0, nT.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = c2.get(r);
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
                                (0, nL.ST)(e) ||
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
                        let i = !(0, nL.BL)(e),
                            a = r8({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, nT.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, nT.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && c1.test(n.prose.content)) f = !0;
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
                                        turnActive: n$(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = c1.test(e.content ?? "");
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
                    (c2.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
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
                        if (null != l) return sA(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, P)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = sS.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), sS.set(t, n)), n);
                      })),
                f,
            );
        }, [n, P, f]),
        L = a.useMemo(() => T.map((e) => e.key), [T]),
        [$, D] = a.useState(null),
        O = (function (e, t, n) {
            if (null == t) return c3(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : c4(e, t.endKey, t.end - 1) + 1,
                i = c4(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), c3(e, i, r));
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
                t = W.current ? c7(A.current) : null;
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
        for (let n of c5) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of c5) e.removeEventListener(n, t);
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
                    return ((n = Math.min(e.length, t.end + 30)), c3(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), c3(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? c3(e, a, t.end) : null;
            })(F.current, q.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: p.current,
            });
            "older" === n ? (0, ey.P6)(t) : null != n && D(n);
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
                    (0, ey.P6)(t) && (Y.current = e);
                    return;
                }
                (j(),
                    (z.current = () => {
                        (A.current?.querySelector(`[data-conjure-message="${e}"]`)?.scrollIntoView({ block: "center" }),
                            M(e));
                    }),
                    D(((n = F.current), c3(n, (l = Math.max(0, i - 30)), l + 60))));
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
                if (r && p.current && null != c7(l)) (j(), D(q.current), (W.current = !0), H());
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
    let Q = a.useMemo(() => os(n), [n]),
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
                : (0, nL.BL)(el)
                  ? el.awaitingUser
                  : null) ?? void 0,
        ei = (0, c.bG)([rP.A], () => rP.A.getSettings(t)?.secrets, [t]),
        ea = (0, oi.WT)(t),
        es = a.useMemo(() => (0, rM.Mv)(n, ei), [n, ei]);
    if (!(0, nL.i_)(n)) {
        if ("loading" === l)
            return (0, i.jsx)("ol", {
                className: o()(ou.x7, ou.jH),
                "aria-busy": !0,
                children: (0, i.jsx)("li", { className: ou.Ub, children: (0, i.jsx)(v.y, {}) }),
            });
        let e = "unavailable" === l ? eb.default.Td4Sf4 : eb.default.V1QiNz;
        return (0, i.jsx)("ol", {
            className: ou.x7,
            children: (0, i.jsx)(oc, { role: "assistant", children: (0, i.jsx)(cD, { content: ej.intl.string(e) }) }),
        });
    }
    return (0, i.jsx)(oo.Provider, {
        value: B,
        children: (0, i.jsxs)("ol", {
            ref: I,
            className: ou.x7,
            children: [
                T.slice(O.start, O.end).map((e) => {
                    let n = e.message;
                    if ("closing" !== e.kind)
                        return (0, i.jsx)(
                            cQ,
                            {
                                row: e,
                                projectId: t,
                                highlighted: "user" === e.kind && N === n.id,
                                currentUserId: "user" === e.kind ? R : void 0,
                            },
                            e.key,
                        );
                    let l = n === el;
                    return (0, i.jsx)(
                        cQ,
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
                              oc,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, i.jsx)(cD, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, i.jsx)(oa.K, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != er && J
                    ? (0, i.jsx)(oc, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, i.jsx)(cD, {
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
                J ? (0, i.jsx)(oF, { projectId: t, messages: n, draftHasText: !0 === u, onAskForIdeas: s }) : null,
            ],
        }),
    });
});
var c8 = n(731084),
    c9 = n(336288),
    de = n(187447);
function dt(e) {
    let { activity: t, id: n } = e,
        l = (0, nR.j)(),
        { text: r, revealing: s } = ch(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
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
            className: de.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, i.jsx)(n_.Ch, {
                ref: u,
                onScroll: f,
                className: de.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, i.jsx)("div", {
                    className: o()(uu.PT, de.bb),
                    "data-conjure-revealing": s ? "true" : void 0,
                    children: ak.A.parse(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var dn = n(53659);
function dl(e) {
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
        j = (0, c8.xu)({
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
        w = j === c8.kx["0"],
        [k, A] = a.useState(m ?? y),
        C = (0, nR.j)();
    (l || (0, c8.E4)(y, k) || (!C && !w)) && k !== y && A(y);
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
        ((E.current = w), !w && (0, c8.E8)(N.current) && A(S.current));
    }, [w]),
        a.useEffect(() => {
            if (!C) return;
            let e = 0,
                t = 0;
            function n() {
                E.current
                    ? ((_.current = (0, c8.E8)(N.current) ? _.current + 1 : 0), A((0, c8.Ov)(_.current)))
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
    return (0, i.jsx)(tq.Y, {
        targetElementRef: g,
        position: "top",
        align: "left",
        shouldShow: R,
        onRequestClose: L,
        renderPopout: () => (0, i.jsx)(dt, { id: p, activity: t }),
        children: () =>
            (0, i.jsxs)(ti.D, {
                innerRef: g,
                className: o()(dn.hF, M && dn.Xd),
                "aria-label": ej.intl.string(
                    r
                        ? eb.default.qqlUiW
                        : j === eb.default.j8tmjK
                          ? eb.default.j8tmjK
                          : w
                            ? c8.kx["0"]
                            : eb.default["Uuj/gh"],
                ),
                "aria-expanded": R,
                "aria-describedby": R ? p : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": ej.intl.string(j),
                onClick: T,
                children: [
                    (0, i.jsx)("span", {
                        className: dn.bl,
                        children: (0, i.jsx)(c9.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, i.jsx)("span", {
                        className: dn.xu,
                        "aria-hidden": !!c || !!w || void 0,
                        children: C
                            ? (0, i.jsx)(ud.o, {
                                  ref: I,
                                  text: k,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  duration: 1e3,
                                  delay: null,
                                  className: dn.yE,
                              })
                            : (0, i.jsx)(x.E, {
                                  tag: "span",
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  className: dn.yE,
                                  children: k,
                              }),
                    }),
                ],
            }),
    });
}
let dr = { second: 1e3, minute: 6e4 };
function di(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = a.useState(() => Date.now());
    return (
        a.useEffect(() => {
            let n;
            if (null == e) return;
            let r = dr[t];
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
var da = n(719374);
function ds(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = di(t);
    return (0, i.jsx)(x.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: da.$,
        "data-conjure-turn-timer": !0,
        children: (0, iu.C7)(l),
    });
}
function du(e) {
    let { startedAt: t } = e,
        n = di(t, "minute");
    return (0, i.jsx)(nG.A, { role: "timer", children: (0, iu.Us)(n) });
}
var dc = n(885574),
    dd = n(242779),
    df = n(436804);
function dm(e) {
    return e.toLocaleString();
}
function dh(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, i.jsxs)("div", {
        className: df.Q$,
        children: [
            (0, i.jsxs)("div", {
                className: df.mf,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, i.jsxs)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [dm((0, dd.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, i.jsxs)(x.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    dm(n.input_tokens),
                    " in \xb7 ",
                    dm(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${dm(n.cache_creation_input_tokens)} cache write \xb7 ${dm(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function dg(e) {
    let { project: t } = e,
        n = (0, dd.wU)(t.compaction),
        l = (0, dd.wU)(t.classifier),
        r = (0, dd.wU)(t.image),
        a = (0, dd.wV)(t.orchestrator, t.codegen),
        s = (0, dd.wV)(a, n);
    return (0, i.jsxs)("div", {
        className: df.si,
        role: "dialog",
        "aria-label": ej.intl.string(eb.default.p5EGzq),
        children: [
            (0, i.jsx)("div", {
                className: df.Q$,
                children: (0, i.jsxs)("div", {
                    className: df.mf,
                    children: [
                        (0, i.jsxs)(x.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: [dm((0, dd.a7)(t.cost_usd)), " runes"],
                        }),
                        (0, i.jsxs)(x.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(dh, { label: ej.intl.string(eb.default["9Sj3SX"]), usage: a }),
            (0, i.jsx)(dh, { label: ej.intl.string(eb.default.ANCEo3), usage: n }),
            (0, i.jsx)(dh, { label: ej.intl.string(eb.default.ugL6D4), usage: l, cached: !1 }),
            (0, i.jsx)(dh, { label: ej.intl.string(eb.default.DHr5On), usage: r, cached: !1 }),
            (0, i.jsxs)("div", {
                className: df.mf,
                children: [
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: ej.intl.string(eb.default["8OUg09"]),
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, dd.sj)(s) ? "\u2014" : `${Math.round(100 * (0, dd.CA)(s))}%`,
                    }),
                ],
            }),
        ],
    });
}
function dp(e) {
    let { project: t } = e,
        n = a.useRef(null);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dg, { project: t }),
        children: (e) =>
            (0, i.jsx)(ti.D, {
                innerRef: n,
                className: df.Y$,
                "aria-label": ej.intl.string(eb.default.Z96gxQ),
                ...e,
                children: (0, i.jsx)(dc.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var dx = n(990250);
function dv(e) {
    let { queued: t } = e,
        n = ej.intl.string(eb.default.hzgPbZ);
    return (0, i.jsxs)("div", {
        className: dx.nd,
        role: "dialog",
        "aria-label": n,
        "data-testid": "conjure-queued-card",
        children: [
            (0, i.jsxs)("div", {
                className: dx.wx,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-md/semibold", color: "text-default", children: n }),
                    (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: t.length }),
                ],
            }),
            (0, i.jsx)(n_.Ch, {
                className: dx.XG,
                children: (0, i.jsx)("ul", {
                    className: dx.p_,
                    children: t.map((e) => (0, i.jsx)(db, { content: e.content }, e.render_id)),
                }),
            }),
        ],
    });
}
function db(e) {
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
              className: dx.AS,
              children: (0, i.jsx)(x.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default["07XimM"]),
              }),
          })
        : (0, i.jsxs)("li", {
              className: dx.AS,
              children: [
                  (0, i.jsx)(x.E, {
                      ref: n,
                      variant: "body-sm/normal",
                      color: "text-default",
                      lineClamp: l ? void 0 : 3,
                      className: dx.Qs,
                      children: t,
                  }),
                  s
                      ? (0, i.jsx)(lS.Q, {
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
function dj(e) {
    let { queued: t, className: n } = e,
        l = a.useRef(null);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: l,
        position: "top",
        align: "right",
        renderPopout: () => (0, i.jsx)(dv, { queued: t }),
        children: (e) =>
            (0, i.jsx)(ti.D, {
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
var dy = n(997421);
function dw(e) {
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
        v = (0, eS.Zv)(t),
        b = (0, c.bG)([tI.A], () => tI.A.getPublishStatus(t)?.publishing === !0, [t]),
        [j, y] = a.useState(null),
        w = a.useCallback(
            (e) =>
                y(
                    (0, c8.E8)(e) || e === ej.intl.string(eb.default.mKK6wB) || e === ej.intl.string(eb.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        k = null == h ? null : (0, c8.uc)(h),
        A = null != s,
        C = s ?? (n ? l : void 0),
        S = n || r || A || !0 === m;
    return (0, i.jsxs)("div", {
        className: dy.jf,
        children: [
            (0, i.jsxs)("div", {
                className: dy.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || u || v || b
                        ? (0, i.jsx)(dl, {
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
                    null != C ? (0, i.jsx)(ds, { startedAt: C }) : null,
                ],
            }),
            null != C ? (0, i.jsx)(du, { startedAt: C }) : null,
            0 === p.length ? null : (0, i.jsx)(dj, { queued: p, className: o()(dy.BP, dy.A1) }),
            null == h || null == k
                ? null
                : (0, i.jsxs)("span", {
                      className: dy.BP,
                      children: [
                          (0, i.jsx)(x.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": k.aria,
                              children: k.text,
                          }),
                          (0, i.jsx)(dp, { project: h }),
                      ],
                  }),
            "open" === g
                ? null
                : (0, i.jsx)(x.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === g ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": ej.intl.formatToPlainString(eb.default["tCo+ZM"], { status: (0, c8.Db)(g) }),
                      "data-conjure-conn": !0,
                      "data-state": g,
                      className: dy.XF,
                      children: (0, c8.Db)(g),
                  }),
        ],
    });
}
var dk = n(698638),
    dA = n(608711);
let dC = [ej.intl.string(eb.default["9w+Chc"]), ej.intl.string(eb.default.WAvmdq), ej.intl.string(eb.default.SKsrzl)];
function dS(e) {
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
        h = (0, c.bG)([rR.A], () => rR.A.getMessages(l), [l]),
        g = (0, c.bG)([ey.Ay], () => ey.Ay.getConnState(l), [l]),
        p = (0, c.bG)([rR.A], () => rR.A.getProjectUsage(l), [l]),
        v = (0, c.bG)([rR.A], () => rR.A.getThinkingActivity(l), [l]),
        b = (0, c.bG)([rR.A], () => rR.A.isCompacting(l), [l]),
        j = (0, c.bG)([rR.A], () => rR.A.isSaving(l), [l]),
        y = (0, c.bG)([rj.A], () => rj.A.getModelSettings(l), [l]),
        w = a.useRef(null),
        k = a.useRef(null),
        A = a.useRef(null),
        S = a.useRef(null),
        {
            stickToBottomRef: I,
            pinned: E,
            atBottom: _,
            unpin: M,
            releasePinHold: P,
            showsLatest: R,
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
                    for (let e of c5) t.addEventListener(e, o, { passive: !0 });
                    return () => {
                        for (let e of c5) t.removeEventListener(e, o);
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
            (P(), T.current ? e() : A.current?.showLatest(e));
        }, [P, T]),
        O = a.useCallback(() => {
            ($(), A.current?.handleScroll());
            let e = S.current;
            null != e && (e.position = I.current ? null : (A.current?.snapshot() ?? null));
        }, [$, I]),
        F = a.useContext(eL.A) === l;
    a.useLayoutEffect(() => {
        if (!F) return;
        let e = { position: eD.A.getProjectView(l).chatScroll };
        return ((S.current = e), () => (0, e$.g7)(l, { chatScroll: e.position }));
    }, [F, l]);
    let G = a.useRef(!F);
    (a.useLayoutEffect(() => {
        if (G.current || !(0, nL.i_)(h)) return;
        G.current = !0;
        let e = eD.A.getProjectView(l).chatScroll;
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
            (0, ey.ensureConnection)(l);
        }, [l]),
        (0, r4.E1)(l, (0, nR.j)()));
    let U = z(l),
        B = (function (e) {
            let t = (0, tj.Ay)(e),
                n = t?.guildId ?? null,
                l = (0, c.bG)([lZ.A], () => (null == n ? null : (lZ.A.getGuild(n)?.name ?? null))),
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
            let t = (0, c.bG)([rQ.A], () => rQ.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : r0.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = rJ.A.getSubmitRequestURL();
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
            ((t = (0, c.bG)([rE.A], () => rE.A.getFailure(l))),
            (n = a.useCallback(() => (0, r_.CM)(l), [l])),
            null == t
                ? null
                : {
                      message: ej.intl.format(eb.default.Up6Ssw, { reason: t }),
                      retry: { text: ej.intl.string(eb.default["ywA+ET"]), onClick: n },
                  }),
        H = (0, c.bG)([rE.A], () => rE.A.getSetupStartedAt(l), [l]),
        V = a.useCallback(
            (e, t) => {
                (0, ey.dv)(l, e, t);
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
                for (let [n, l] of n5)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, ey.re)(e, l.nonce),
                        (function (e) {
                            let t = n5.get(e);
                            (n5.delete(e), n6(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(l) ||
                rR.A.isThinking(l)) &&
                (0, ey.fu)(l);
        }, [l]),
        Z = a.useCallback((e) => (0, n9.RQ)(l, e.implementation_prompt), [l]),
        J = a.useCallback((e) => (0, n9.RQ)(l, e), [l]),
        [Q, ee] = (function (e) {
            let [t, n] = a.useState(() => r7(e)),
                [l, r] = a.useState(e),
                i = l !== e,
                s = i ? r7(e) : t;
            return (i && (r(e), n(s)), [s, n]);
        })(l),
        et = a.useCallback(() => V(ej.intl.string(eb.default["t5CN3+"])), [V]),
        en = a.useCallback((e, t, n) => (0, n9.RQ)(l, e, { clarificationAnswers: t, attachments: n }), [l]),
        el = a.useCallback((e) => (0, ry.X)(l, e), [l]),
        er = a.useCallback((e) => (0, tV.vX)(l, e), [l]),
        ei = a.useCallback((e) => (0, tZ.gn)(l, "chat", Array.from(e), er), [l, er]),
        ea = a.useCallback(() => (0, n9.RQ)(l, ej.intl.string(eb.default.Zc7gML)), [l]),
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
        ew = (function (e) {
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
        ek = eo?.appBuildRequest != null && (0, nL.BL)(eo) && eo.appBuildRequest.id !== ex ? eo.appBuildRequest : null,
        eA = ew.request ?? (null == eh ? ek : null),
        eC = null == ew.request ? eh : null,
        eS = null != eA && eA === ew.request,
        { close: eI, sent: eN } = ew,
        eE = ew.request?.id,
        e_ = a.useCallback(() => {
            eS ? eI() : null != eA && ev(eA.id);
        }, [eA, eS, eI]),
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
        eP = (function (e, t) {
            let n = (0, c.bG)([rP.A], () => rP.A.getSettings(e), [e]),
                l = rG(),
                r = a.useMemo(
                    () =>
                        (function (e, t) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rV;
                            for (let l = e.length - 1; l >= 0; l--) {
                                let r = e[l];
                                if (null == r || "assistant" !== r.role) continue;
                                let i = (function (e, t, n, l) {
                                    let r = (0, nL.BL)(e) ? e.secretRequest : void 0;
                                    if (null != r && r.fields.length > 0)
                                        return {
                                            kind: "keys",
                                            request: r,
                                            status: (0, rM.Mv)(t, n?.secrets).get(e.render_id) ?? "open",
                                        };
                                    let i = rU(e);
                                    return null == i
                                        ? null
                                        : {
                                              kind: "settings",
                                              request: i,
                                              askId: e.id,
                                              saved: rB(e.id, t, l),
                                              superseded: rz(t).has(e.id),
                                          };
                                })(r, e, t, n);
                                if (null == i) continue;
                                let { needed: a, form: s } = rH(i, t);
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
        [eR, eT] = a.useState(null),
        eO = eC?.id ?? eA?.id,
        eq = null != eh || null != eA;
    a.useLayoutEffect(() => {
        let e = k.current?.getScrollerNode(),
            t = eR?.firstElementChild;
        if (null == eR || null == e || !(0, tW.vq)(t, HTMLElement) || null == eO) return;
        function n() {
            I.current && k.current?.scrollToBottom();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - eR.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [eR, eO, k, I]);
    let eF = (function (e) {
            let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
            return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
        })({
            historyLoaded: (0, c.bG)([rR.A], () => rR.A.hasLoadedHistory(l), [l]),
            historyUnavailable: (0, c.bG)([rR.A], () => rR.A.isHistoryUnavailable(l), [l]),
            connState: g,
        }),
        eG = !(0, nL.i_)(h),
        eU = "loading" === eF && eG,
        ez = a.useMemo(() => {
            let e = 0;
            for (let t = 0; t < l.length; t++) e = (31 * e + l.charCodeAt(t)) % 0x7fffffff;
            return dC[e % dC.length];
        }, [l]),
        eB = ec ? ej.intl.string(eb.default.Zc7gML) : "greeting" === eF && eG ? ez : null,
        eK = a.useMemo(() => {
            for (let e = h.length - 1; e >= 0; e--) {
                let t = h[e];
                if ("assistant" === t.role && !(0, nL.BL)(t)) return t;
            }
        }, [h]),
        eW = null != eK,
        eH = (0, rw.XY)(l, m, eW, Q),
        eV = a.useMemo(() => h.filter((e) => "user" === e.role && "queued" === e.disposition), [h]),
        eX = null != eK ? (0, r1.S)(eK) : void 0,
        eY = ec && eu ? ea : void 0,
        eZ = a.useCallback(() => (0, n9.RQ)(l, ej.intl.string(eb.default.EMgIuY)), [l]),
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
        }, [eW, eK?.steps, R]));
    let e2 = R ? eJ : "bottom",
        e3 = a.useMemo(() => (null != eK ? (0, nD.b9)(eK.steps) : ""), [eK]),
        e4 = a.useMemo(() => (null != eK ? ((0, nT.lt)(eK.steps) ?? eK.todos) : void 0), [eK]),
        e5 = eK?.provisionalTodo,
        e7 = null != eK && n$(eK),
        e6 = a.useMemo(() => {
            var e;
            return null != eK ? ((e = eK.steps), ih((0, nT.Jf)(e, !0).tasks)) : void 0;
        }, [eK]);
    return (0, i.jsxs)("section", {
        ref: w,
        "data-conjure-chat": !0,
        className: dA.TE,
        children: [
            eu
                ? (0, i.jsx)(nP.A, {
                      title: ej.intl.string(eb.default.gy7byi),
                      description: ej.intl.string(eb.default["dkv/WO"]),
                      icons: dk.ir,
                      onDrop: ei,
                  })
                : null,
            (0, i.jsx)(n4, {
                onJumpToActivity: D,
                line: e3,
                placement: eW && "top" === e2 ? "top" : null,
                todos: e4,
                todosLive: e7,
                provisionalTodo: e5,
                agents: e6,
            }),
            (0, i.jsxs)("div", {
                className: dA.JX,
                children: [
                    (0, i.jsx)(n_.Ch, {
                        ref: k,
                        onScroll: O,
                        scrollbarGutter: eU ? "both-edges" : "stable",
                        className: _ ? dA.N$ : `${dA.N$} ${dA.hB}`,
                        children: (0, i.jsx)(r2.Fu.Provider, {
                            value: l,
                            children: (0, i.jsx)(c6, {
                                projectId: l,
                                messages: h,
                                emptyState: eF,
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
                        className: dA.NJ,
                        children: (0, i.jsx)(dw, {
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
                              className: dA.B5,
                              children: (0, i.jsx)(
                                  rb,
                                  { projectId: l, clarification: eC, onSubmit: eu ? en : void 0, onDismiss: eg },
                                  eC.id,
                              ),
                          }),
                    null == eA
                        ? null
                        : (0, i.jsx)("div", {
                              ref: eT,
                              className: dA.B5,
                              children: (0, i.jsx)(
                                  ls,
                                  { projectId: l, request: eA, canSend: eu, onDismiss: e_, onSent: eS ? eM : void 0 },
                                  eA.id,
                              ),
                          }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: dA.Jx,
                children: [
                    (0, i.jsx)(n4, {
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
                              className: dA.g0,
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
                    null == eH ? null : (0, i.jsx)(rN, { pending: eH }, eH.publishTurnId),
                    null == W
                        ? null
                        : (0, i.jsx)("div", {
                              className: dA.qB,
                              children: (0, i.jsx)(nM.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: W.message,
                                  action: W.retry,
                              }),
                          }),
                    null == B
                        ? null
                        : (0, i.jsxs)("div", {
                              className: dA.Db,
                              children: [
                                  (0, i.jsx)(nM.w, { type: "warning", role: "status", message: B.message }),
                                  (0, i.jsx)("div", {
                                      className: dA.jU,
                                      children: (0, i.jsx)(d.m, {
                                          text: ej.intl.string(ej.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, i.jsx)(tk.K, {
                                              "aria-label": ej.intl.string(ej.t.WAI6xu),
                                              icon: ta.XSmallIcon,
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
                              className: dA.qB,
                              children: (0, i.jsx)(nM.w, {
                                  type: K.blocked ? "critical" : "warning",
                                  role: K.blocked ? "alert" : "status",
                                  message: K.message,
                              }),
                          }),
                    null == eP.ask ? null : (0, i.jsx)(rZ, { projectId: l, ask: eP.ask, onDismiss: eP.dismiss }),
                    (0, i.jsx)(oe, {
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
                        onSendToOtherProjects: eq ? void 0 : ew.open,
                        onApprove: eY,
                        suggestion: eB,
                        questionOpen: eq,
                        secretPending: eP.ask?.form.kind === "keys",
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
var dI = n(761508),
    dN = n(209695),
    dE = n(207438),
    d_ = n(683438),
    dM = n(564218),
    dP = n(488412),
    dR = n(667931);
function dT(e, t) {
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
var dL = n(36986),
    d$ = n(311540),
    dD = n(747653),
    dO = n(234096);
function dq(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var dF = n(296032),
    dG = n(872892);
let dU = { running: dG.Vf, ok: dG.mo, error: dG.Sr };
function dz(e) {
    let { status: t } = e;
    return (0, i.jsx)("span", { className: `${dG.Om} ${dU[t]}`, role: "img", "aria-label": dP.Pv[t] });
}
function dB(e, t) {
    (0, e_.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, i.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function dK(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, i.jsxs)(ti.D, {
        className: dG.nM,
        onClick: n,
        children: [
            (0, i.jsxs)("div", {
                className: dG.sU,
                children: [
                    (0, i.jsx)(dz, { status: (0, dR.lQ)(t) }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: dG._k,
                        children: t.name,
                    }),
                    (0, i.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, dP.LK)(t),
                    }),
                ],
            }),
            (0, i.jsx)(x.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, dP.Tl)(t),
            }),
            null == l
                ? null
                : (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function dW(e) {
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
            (0, dM.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: tq.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tP.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": "Trace actions",
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tR.rX, {
                    children: (0, i.jsx)(tR.Dr, {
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
            return (0, i.jsx)(tk.K, {
                ...e,
                buttonRef: l,
                icon: aG.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function dH(e) {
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
            ((t = (0, c.yK)([cF.A], () => cF.A.getTimingTraces(m), [m])),
            (l = (0, c.yK)(
                [tg.Ay],
                () => {
                    let e = tg.Ay.getProject(m);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [m],
            )),
            (r = (0, c.bG)([dD.A], () => dD.A.getRecords())),
            (s = a.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, dO.x)(e) })),
                [l, r],
            )),
            (u = a.useMemo(() => dT(t, h), [t, h])),
            (o = a.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        dT(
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
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(dq(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(dq(e));
                        return i;
                    })(u, o),
                [u, o],
            )),
            (f = a.useMemo(() => (0, d$.J)(dL.S, u), [u])),
            { entries: d, workerTraces: u, workerStats: f, isEmpty: 0 === t.length && 0 === s.length });
    return p.isEmpty
        ? (0, i.jsxs)("div", {
              className: dG.Ie,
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
              className: dG.nd,
              children: [
                  (0, i.jsxs)("div", {
                      className: dG.Ko,
                      children: [
                          (0, i.jsx)("div", {
                              className: dG.fH,
                              children: (0, i.jsx)(d_.I, {
                                  query: h,
                                  onChange: g,
                                  onClear: () => g(""),
                                  size: "sm",
                                  placeholder: "Search traces",
                                  "aria-label": "Search traces",
                              }),
                          }),
                          (0, i.jsx)(dW, { projectId: m, traces: p.workerTraces }),
                      ],
                  }),
                  (0, i.jsxs)(n_.Ch, {
                      className: dG.XG,
                      children: [
                          (0, i.jsx)(dF.A, { stats: p.workerStats }),
                          0 === p.entries.length
                              ? (0, i.jsx)(x.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: "No traces match this search.",
                                })
                              : (0, i.jsx)("ul", {
                                    className: dG.p_,
                                    "aria-label": "Traces",
                                    children: p.entries.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            {
                                                children: (0, i.jsx)(dK, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, e_.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, i.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            dB(e, t.trace.id);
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
function dV(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function dX(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function dY(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function dZ(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function dJ(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function dQ(e) {
    return ej.intl.string("preview" === e ? eb.default["2yLYlG"] : eb.default.eiAi57);
}
let d0 = ["all", "preview", "stable", "web"];
function d1(e) {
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
function d2(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : ej.intl.formatToPlainString(eb.default["XO/bN4"], {
              p50: dV(e.memory_p50_bytes ?? 0),
              p999: dV(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let d3 = {
    db: () => eb.default["7l+DFG"],
    db_preview: () => eb.default.FAuffi,
    runtime: () => eb.default["Gkl+ab"],
    runtime_preview: () => eb.default.ynpJzv,
    bot: () => eb.default["5/i0cj"],
    bot_preview: () => eb.default.m2jsnw,
};
var d4 = n(911608),
    d5 = n(177427);
function d7(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: d5.KE,
        children: [
            (0, i.jsx)("div", {
                className: d5.IQ,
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
                                  children: ej.intl.formatToPlainString(eb.default.INVO50, { time: dZ(t) }),
                              })
                            : null,
            }),
            (0, i.jsx)(f.$, { variant: "secondary", size: "sm", text: ej.intl.string(eb.default.oKEgiu), onClick: l }),
        ],
    });
}
function d6(e) {
    let { title: t, children: n } = e;
    return (0, i.jsxs)("section", {
        className: d5.uW,
        "aria-label": t,
        children: [
            (0, i.jsx)(x.E, { variant: "body-xs/semibold", color: "text-muted", className: d5.Gf, children: t }),
            n,
        ],
    });
}
function d8(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: a, state: s } = e;
    return (0, i.jsxs)("div", {
        className: d5.N8,
        children: [
            (0, i.jsxs)("div", {
                className: d5.x7,
                children: [
                    (0, i.jsxs)("span", {
                        className: d5.kS,
                        children: [a, (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, i.jsxs)("span", {
                        className: d5.kS,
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
function d9(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        a = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        s = a >= 0.9;
    return (0, i.jsxs)("div", {
        className: d5.N8,
        children: [
            (0, i.jsxs)("div", {
                className: d5.x7,
                children: [
                    (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: s ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, i.jsx)(d4.z, {
                value: 100 * a,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: s ? d5.dh : void 0,
            }),
        ],
    });
}
function fe(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, i.jsx)(d8, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: ej.intl.string(eb.default.E5hKVi),
            hint: d1(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, i.jsx)(d8, {
            label: ej.intl.string(eb.default.SXP7pD),
            value: "\u2014",
            hint: ej.intl.string(eb.default.AGvoMJ),
        });
    let l = d2(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(d8, { label: ej.intl.string(eb.default["H/X+FI"]), value: dX(n.cpu_ms) }),
            null != l && (0, i.jsx)(d8, { label: ej.intl.string(eb.default.lmFmMO), value: l }),
        ],
    });
}
function ft(e) {
    let { analytics: t } = e,
        n = ej.intl.string(eb.default.LoZwWn);
    if ("ok" !== t.status)
        return (0, i.jsx)(d6, {
            title: n,
            children: (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: d1(t) }),
        });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? d3[t] : null) ? ej.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, i.jsx)(d6, {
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
                          d8,
                          {
                              label: n,
                              value: ej.intl.formatToPlainString(eb.default["w/2voO"], { cpu: dX(t.cpu_ms) }),
                              hint: d2(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
var fn = n(678708),
    fl = n(414499),
    fr = n(714800),
    fi = n(81466),
    fa = n(424383),
    fs = n(816943),
    fu = n(268791),
    fo = n(514042),
    fc = n(738188),
    fd = n(872351),
    ff = n(708988),
    fm = n(150934),
    fh = n(417270);
let fg = "Restart Agent",
    fp = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function fx(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function fv(e, t) {
    return { label: e, value: null != t && "" !== t ? dZ(t) : "Unknown", icon: "calendar" };
}
function fb(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function fj(e, t, n, l) {
    let [r, i] = fp[n.status];
    return { label: e, value: `${fb(n.bytes)} of ${fb(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function fy(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = dZ(e.at);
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
let fw = { main: "Main vs Remote", wip: "WIP vs Remote" };
function fk(e) {
    let t = `container ${fx(e.local)} \xb7 remote ${fx(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: fw[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${dY(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${dY(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${dY(n)} Ahead, ${dY(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let fA = ["main", "wip"];
var fC = n(400154);
let fS = {
        checkout: fn.FolderIcon,
        edit: lC.PencilIcon,
        remote: fl.CloudIcon,
        commits: fr.ListNumberedIcon,
        calendar: fi.CalendarIcon,
        save: fa.SaveIcon,
        objects: sJ.ServerIcon,
        download: fs.CloudDownloadIcon,
        size: fu.SpeedometerIcon,
        file: fo.FileIcon,
    },
    fI = {
        ok: [s8.CircleCheckIcon, ne.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [fc.WarningIcon, ne.A.colors.ICON_FEEDBACK_WARNING],
        error: [uj.CircleXIcon, ne.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [fd.ArrowSmallUpIcon, ne.A.colors.ICON_MUTED],
        behind: [ff.ArrowSmallDownIcon, ne.A.colors.ICON_MUTED],
    };
function fN(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, c.bG)([cF.A], () => cF.A.getGitInfoState(t), [t]),
            load: a.useCallback(() => (0, dE.DK)(t), [t]),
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
                    `Updated ${dZ(r)}`,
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
                className: fC.Lj,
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
                    if (!e.running || null != e.localError) return [fy(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            fy(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : dY(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = fA.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(fk))
                        : l.push(
                              { label: "Main", value: fx(e.heads.main), icon: "remote" },
                              { label: "WIP", value: fx(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? dY(e.commits) : "Unknown", icon: "commits" },
                            fv("Oldest Commit", e.oldest),
                            fv("Newest Commit", e.newest),
                            fy(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${dY(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${dY(t.loose)} loose (${dV(t.looseBytes)}) \xb7 ${dY(t.packed)} packed in ${n} (${dV(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${dY(t.garbage)} garbage files` : void 0,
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
                                      value: `Yes \xb7 ${dY(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                fj(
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
                                  fj("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: a } = e,
                        s = fS[r],
                        [u, o] = null != a ? fI[a] : [null, void 0];
                    return (0, i.jsx)(
                        d8,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === a,
                            icon: (0, i.jsx)(s, { size: "xs", color: ne.A.colors.ICON_MUTED }),
                            state: null != u ? (0, i.jsx)(u, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function fE(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: s,
            confirmCopy: u,
            restart: o,
        } = (function (e) {
            let t = (0, c.bG)([cF.A], () => cF.A.getRestartAgentState(e), [e]),
                [n, l] = a.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                s = a.useRef(i);
            (a.useEffect(() => {
                null != i && i !== s.current && ((s.current = i), (0, dE.DK)(e));
            }, [e, i]),
                a.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = cF.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, dE.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                o3.h.dispatch({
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
            let u = a.useCallback(() => (0, dE.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: fg,
                },
                restart: u,
            };
        })(t),
        d = a.useCallback(() => {
            (0, eg.A)({ title: u.title, subtitle: u.body, confirmText: u.confirm, variant: "critical", onConfirm: o });
        }, [u, o]);
    return (0, i.jsxs)("div", {
        className: fC.Lj,
        children: [
            (0, i.jsxs)("div", {
                className: fC.nM,
                children: [
                    (0, i.jsx)(fm.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: s,
                        disabled: l,
                    }),
                    (0, i.jsx)(f.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: fh.RetryIcon,
                        text: fg,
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
                            return `Restarted \xb7 new instance since ${dZ(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${dZ(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function f_(e, t) {
    return (0, i.jsx)(d8, {
        label: e,
        value: ej.intl.formatToPlainString(eb.default.yHJxuP, { count: dY((0, dd.aM)(t)) }),
        hint: `${dY(t.input_tokens)} in \xb7 ${dY(t.output_tokens)} out \xb7 ${dY(t.cache_read_input_tokens)} cache read`,
    });
}
function fM(e) {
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
            contextCeiling: P,
        } = ((t = (0, c.bG)([cF.A], () => cF.A.getLastTurnUsage(g), [g])),
        (n = (0, c.bG)([cF.A], () => cF.A.getLastCompaction(g), [g])),
        (l = (0, c.bG)([cF.A], () => cF.A.getLastCompactionDecline(g), [g])),
        (r = (0, c.bG)([cF.A], () => cF.A.getForceCompactionState(g), [g])),
        (s = (0, c.bG)([cF.A], () => cF.A.getSandboxRestartState(g), [g])),
        (u = (0, c.bG)([rR.A], () => rR.A.isThinking(g), [g])),
        (o = a.useCallback(() => (0, dE.Lj)(g), [g])),
        (d = a.useCallback(() => (0, dE.Lj)(g, !0), [g])),
        (m = a.useCallback(() => (0, dE.bq)(g), [g])),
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
        className: fC.Mf,
        children: [
            (0, i.jsx)(d7, { generatedAt: p?.generated_at ?? null, fetchState: v, onRefresh: b }),
            (0, i.jsx)(d6, {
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
                                  (0, i.jsx)(d8, {
                                      label: ej.intl.string(eb.default["9nqym2"]),
                                      value: dY((0, dd.a7)(E.cost_usd)),
                                      hint: ej.intl.formatToPlainString(eb.default.NCdUIh, { count: dY(E.turns) }),
                                  }),
                                  f_(ej.intl.string(eb.default.xtxP0e), E.orchestrator),
                                  f_(ej.intl.string(eb.default["9Sj3SX"]), E.codegen),
                                  f_(ej.intl.string(eb.default.ANCEo3), (0, dd.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, i.jsx)(d8, {
                                          label: ej.intl.string(eb.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${dY(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, i.jsx)(d6, {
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
                                  f_(ej.intl.string(eb.default["7X3i9d"]), j.total),
                                  (0, i.jsx)(d8, {
                                      label: ej.intl.string(eb.default["8OUg09"]),
                                      value: `${Math.round((j.cache_hit_rate ?? (0, dd.CA)(j.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, i.jsxs)(d6, {
                title: ej.intl.string(eb.default.NbRk9a),
                children: [
                    null != y && null != P
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(d9, {
                                      label: ej.intl.string(eb.default.Kw5wiQ),
                                      used: y.tokensAfter,
                                      max: P,
                                      formatValue: dY,
                                  }),
                                  (0, i.jsx)(d8, {
                                      label: ej.intl.string(eb.default.mRbSns),
                                      value: `${dY(y.tokensBefore)} \u{2192} ${dY(y.tokensAfter)}`,
                                      hint: ej.intl.formatToPlainString(eb.default.Vq3skS, {
                                          count: dY(y.retainedMessages),
                                          time: dZ(y.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(x.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? ej.intl.formatToPlainString(eb.default.GMLCNv, { ceiling: dY(P) })
                                      : ej.intl.string(eb.default.s0U5Fv),
                          }),
                    null != w &&
                        (0, i.jsx)(d8, {
                            label: ej.intl.string(eb.default["4BX5KK"]),
                            value: `${dY(w.projected)} / ${dY(w.threshold)}`,
                            critical: !0,
                            hint: ej.intl.formatToPlainString(eb.default["6ngCax"], { time: dZ(w.observedAt) }),
                        }),
                    (0, i.jsxs)("div", {
                        className: fC.Lj,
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
                                    let t = dZ(e.observedAt);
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
                        className: fC.Lj,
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
                                    let t = dZ(e.observedAt);
                                    return ej.intl.formatToPlainString(
                                        "restarted" === e.outcome ? eb.default["76mfqO"] : eb.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(A),
                            }),
                        ],
                    }),
                    (0, i.jsx)(fE, { projectId: g }),
                ],
            }),
            (0, i.jsx)(fN, { projectId: g }),
            (null != M || p?.analytics != null) &&
                (0, i.jsxs)(d6, {
                    title: ej.intl.string(eb.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(d8, {
                                        label: ej.intl.string(eb.default.CLXHAs),
                                        value: dZ(M.instance_since),
                                        hint: ej.intl.string(eb.default.UCwUEX),
                                    }),
                                    (0, i.jsx)(d8, {
                                        label: ej.intl.string(eb.default["8V8e1Z"]),
                                        value: dY(M.sockets),
                                    }),
                                    (0, i.jsx)(d8, {
                                        label: ej.intl.string(eb.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? ej.intl.string(eb.default.Wv025I)
                                            : ej.intl.string(eb.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, i.jsx)(d8, {
                                            label: ej.intl.string(eb.default["3oUYnv"]),
                                            value: dY(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, i.jsx)(fe, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, i.jsxs)(d6, {
                    title: ej.intl.string(eb.default["LEIhp/"]),
                    children: [
                        (0, i.jsx)(d8, {
                            label: ej.intl.string(eb.default.IlDBN3),
                            value: dY(_.max_subagent_iterations),
                        }),
                        (0, i.jsx)(d8, {
                            label: ej.intl.string(eb.default["ZdzKR+"]),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: dY(_.context_window_tokens),
                            }),
                        }),
                        (0, i.jsx)(d8, {
                            label: ej.intl.string(eb.default.cIhN2W),
                            value: ej.intl.formatToPlainString(eb.default.yHJxuP, {
                                count: dY(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, i.jsx)(d8, {
                            label: ej.intl.string(eb.default["+fOn/q"]),
                            value: dY(_.max_user_message_chars),
                        }),
                        (0, i.jsx)(d8, { label: ej.intl.string(eb.default.kIHga0), value: dY(_.max_build_attempts) }),
                        (0, i.jsx)(d8, { label: ej.intl.string(eb.default.Iw03yW), value: dY(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var fP = n(237528),
    fR = n(629584),
    fT = n(697361),
    fL = n(531893);
function f$(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, i.jsx)("div", {
              className: fL.ut,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: ej.intl.string(eb.default.h1SE6R),
              }),
          });
}
function fD(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, i.jsxs)("div", {
              className: fL.qf,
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
              className: fL.qf,
              children: [
                  (0, i.jsx)(x.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, i.jsx)(x.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function fO(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, i.jsx)("div", {
              className: fL.ps,
              children: (0, i.jsx)(x.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: ej.intl.string(eb.default.V7Ri8H),
              }),
          })
        : null;
}
var fq = n(109079);
let fF = a.memo(function (e) {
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
        className: fq.vK,
        children: [
            (0, i.jsx)(x.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: fq.Mt,
                selectable: !0,
                children: (0, fT.R)(n.ts) ?? n.ts,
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
                className: fq.dm,
                children: n.level,
            }),
            (0, i.jsxs)("div", {
                className: fq.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, i.jsx)("span", { className: fq.Cq, children: (0, i.jsx)(fP.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, i.jsx)("span", {
                            className: fq.Cq,
                            title: n.build ?? void 0,
                            children: (0, i.jsx)(fP.v, {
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
                                  (0, i.jsxs)(ti.D, {
                                      className: fq.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": u,
                                      "aria-label": ej.intl.string(eb.default["9CTzyV"]),
                                      onClick: () => s((e) => !e),
                                      children: [
                                          r
                                              ? (0, i.jsx)(nU.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, i.jsx)(nz.ChevronSmallRightIcon, {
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
                                          className: fq.dF,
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
function fG(e) {
    let { projectId: t } = e,
        n = (0, c.bG)([dN.A], () => dN.A.getLogs(t), [t]),
        l = (0, c.bG)([dN.A], () => dN.A.getHistoryState(t, "logs")),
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
                d0.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return dQ(e);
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
        className: fq.$F,
        children: [
            (0, i.jsxs)("div", {
                className: fq.y4,
                children: [
                    (0, i.jsx)(fR.I, {
                        look: "pill",
                        "aria-label": ej.intl.string(eb.default.MhvyUU),
                        options: g,
                        value: r,
                        onChange: (e) => s(e.value),
                    }),
                    (0, i.jsx)("div", {
                        className: fq.KT,
                        children: (0, i.jsx)(d_.I, {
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
            n.length > 0 && (0, i.jsx)(f$, { state: l }),
            (0, i.jsxs)(n_.Ch, {
                ref: f,
                onScroll: h,
                overflow: "auto",
                className: fq.sx,
                children: [
                    (0, i.jsx)(fO, { state: l }),
                    0 === n.length
                        ? (0, i.jsx)(fD, {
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
                          : d.map((e) => (0, i.jsx)(fF, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
function fU(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        s = [];
    return (
        null != n && s.push((0, i.jsx)(a.Fragment, { children: r("preview", n) }, "preview")),
        null != l && s.push((0, i.jsx)(a.Fragment, { children: r("stable", l) }, "stable")),
        (0, i.jsx)(d6, {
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
function fz(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(d8, {
                      label: ej.intl.formatToPlainString(eb.default["01ZMS4"], { env: dQ(n) }),
                      value: ((t = l.connected), ej.intl.string(t ? eb.default.Wv025I : eb.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, i.jsx)(d8, {
                      label: ej.intl.string(eb.default["z1dh+F"]),
                      value: dY(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${dZ(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, i.jsx)(d8, { label: ej.intl.string(eb.default.Iz5GnJ), value: dY(l.guild_count) }),
                  (0, i.jsx)(d8, {
                      label: ej.intl.string(eb.default["7UqtNv"]),
                      value: dY(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? ej.intl.formatToPlainString(eb.default.MasSly, {
                                    code: l.last_close_code,
                                    time: dZ(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0 &&
                      (0, i.jsx)(d8, {
                          label: ej.intl.string(eb.default["x3+JXJ"]),
                          value: dY(l.dispatch_errors),
                          critical: !0,
                      }),
              ],
          })
        : (0, i.jsx)(d8, { label: dQ(n), value: ej.intl.string(eb.default.lTHQss) });
}
function fB(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, i.jsx)(d8, {
        label: dQ(t),
        value: ej.intl.formatToPlainString(eb.default["Xq+wHT"], {
            requests: dY(n.requests),
            failures: dY(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? ej.intl.formatToPlainString(eb.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: dZ(n.last_failure.at),
                  })
                : ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: dZ(n.since) }),
    });
}
function fK(e) {
    let { env: t, runtime: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(d8, {
                label: ej.intl.formatToPlainString(eb.default["92gVTm"], { env: dQ(t) }),
                value: dY(n.connections),
            }),
            n.schedules.map((e) =>
                (0, i.jsx)(
                    d8,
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
                                  ? ej.intl.formatToPlainString(eb.default.wxAWNv, { time: dZ(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function fW(e) {
    let { env: t, metrics: n } = e;
    return (0, i.jsx)(d8, {
        label: dQ(t),
        value: ej.intl.formatToPlainString(eb.default.suAOj9, { calls: dY(n.calls), errors: dY(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function fH(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, i.jsx)(d6, {
            title: t,
            children: (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: ej.intl.string(eb.default["Noami/"]),
            }),
        });
    let r = n.cpu_ms_total / n.requests,
        a = n.cpu_ms_total > 0;
    return (0, i.jsxs)(d6, {
        title: t,
        children: [
            (0, i.jsx)(d8, {
                label: ej.intl.string(eb.default.xtD4Zp),
                value: dY(n.requests),
                hint: ej.intl.formatToPlainString(eb.default["7KlGT6"], { time: dZ(n.since) }),
            }),
            (0, i.jsx)(d8, { label: ej.intl.string(eb.default.gfRhR3), value: dY(n.errors), critical: n.errors > 0 }),
            a
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(d9, {
                              label: ej.intl.string(eb.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: dX,
                          }),
                          (0, i.jsx)(d8, {
                              label: ej.intl.string(eb.default.mSKImM),
                              value: dX(r),
                              hint: ej.intl.formatToPlainString(eb.default.JqMU05, {
                                  total: dX(n.cpu_ms_total),
                                  wall: dX(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, i.jsx)(d8, {
                      label: ej.intl.string(eb.default.LEJ5r3),
                      value: ej.intl.string(eb.default["2Ekb2b"]),
                      hint: ej.intl.string(eb.default.G0aq7i),
                  }),
            !a &&
                n.wall_ms_total > 0 &&
                (0, i.jsx)(d8, { label: ej.intl.string(eb.default.xvmL1D), value: dX(n.wall_ms_total) }),
            n.exceeded_cpu > 0 &&
                (0, i.jsx)(d8, {
                    label: ej.intl.string(eb.default["4sQYwH"]),
                    value: dY(n.exceeded_cpu),
                    critical: !0,
                }),
            (0, i.jsx)(d8, {
                label: ej.intl.string(eb.default.bQenOy),
                value: dY(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: ej.intl.formatToPlainString(eb.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build && (0, i.jsx)(d8, { label: ej.intl.string(eb.default.xgpn4Y), value: dJ(n.build) }),
        ],
    });
}
function fV(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        s = t.worker.limits,
        u = r
            ? [{ key: "shared", label: ej.intl.string(eb.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: ej.intl.string(eb.default["2yLYlG"]), metrics: l },
                  { key: "stable", label: ej.intl.string(eb.default.eiAi57), metrics: n },
              ];
    return (0, i.jsx)(d6, {
        title: ej.intl.string(eb.default.mRt7MW),
        children: u.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, i.jsx)(d8, { label: n, value: "\u2014" }, t)
                : (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)(d8, {
                                  label: ej.intl.formatToPlainString(eb.default.u7kJJ4, { env: n }),
                                  value: dV(l.r2_bytes),
                                  hint: ej.intl.formatToPlainString(
                                      l.r2_truncated ? eb.default.lH0oQw : eb.default.m9h02S,
                                      { count: dY(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes &&
                                  (0, i.jsx)(d9, {
                                      label: ej.intl.formatToPlainString(eb.default.mnbPqt, { env: n }),
                                      used: l.db_bytes,
                                      max: s.db_bytes,
                                      formatValue: dV,
                                  }),
                          ],
                      },
                      t,
                  );
        }),
    });
}
function fX(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, i.jsxs)("div", {
        className: fC.Mf,
        children: [
            (0, i.jsx)(d7, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(fH, {
                            title: ej.intl.string(eb.default.o5xzvl),
                            metrics: t.worker.preview,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(fH, {
                            title: ej.intl.string(eb.default.n2X3ZK),
                            metrics: t.worker.stable,
                            limits: t.worker.limits,
                        }),
                        (0, i.jsx)(fV, { status: t }),
                        null != t.bot &&
                            (0, i.jsx)(fU, {
                                title: ej.intl.string(eb.default["7mahem"]),
                                preview: t.bot.preview,
                                stable: t.bot.stable,
                                renderEnv: (e, t) => (0, i.jsx)(fz, { env: e, bot: t }),
                            }),
                        null != t.outbound &&
                            (0, i.jsx)(fU, {
                                title: ej.intl.string(eb.default.THneIO),
                                preview: t.outbound.preview,
                                stable: t.outbound.stable,
                                renderEnv: (e, t) => (0, i.jsx)(fB, { env: e, metrics: t }),
                            }),
                        null != t.runtime &&
                            (0, i.jsx)(fU, {
                                title: ej.intl.string(eb.default.vboq04),
                                preview: t.runtime.preview,
                                stable: t.runtime.stable,
                                renderEnv: (e, t) => (0, i.jsx)(fK, { env: e, runtime: t }),
                            }),
                        null != t.ai &&
                            (0, i.jsx)(fU, {
                                title: ej.intl.string(eb.default.UzhuEq),
                                preview: t.ai.preview,
                                stable: t.ai.stable,
                                renderEnv: (e, t) => (0, i.jsx)(fW, { env: e, metrics: t }),
                            }),
                        null != t.analytics && (0, i.jsx)(ft, { analytics: t.analytics }),
                        (0, i.jsxs)(d6, {
                            title: ej.intl.string(eb.default.fQMpFp),
                            children: [
                                (0, i.jsx)(d8, {
                                    label: ej.intl.string(eb.default["2yLYlG"]),
                                    value:
                                        null != t.deployments.preview_build
                                            ? dJ(t.deployments.preview_build)
                                            : "\u2014",
                                }),
                                (0, i.jsx)(d8, {
                                    label: ej.intl.string(eb.default.eiAi57),
                                    value:
                                        null != t.deployments.stable_build ? dJ(t.deployments.stable_build) : "\u2014",
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var fY = n(592465);
function fZ(e) {
    let { projectId: t, onClose: n } = e,
        l = (0, eC.BQ)(),
        [r, s] = a.useState(() => (l && ek?.projectId === t ? "trace" : "logs")),
        u = (0, c.bG)([cF.A], () => cF.A.getStatus(t), [t]),
        o = (0, c.bG)([cF.A], () => cF.A.getFetchState(t), [t]),
        d = a.useCallback(() => {
            ((0, dE.R7)(t), (0, dE.DK)(t));
        }, [t]);
    (a.useEffect(() => d(), [d]), a.useEffect(() => (0, ey.Rw)(t), [t]));
    let f = a.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ek || ek.projectId !== e) return null;
            let { traceId: t } = ek;
            return ((ek = null), t);
        })(t);
        return null != e && (dB(t, e), !0);
    }, [t, l]);
    (a.useEffect(() => {
        f();
    }, [f]),
        eA(t, () => {
            f() && s("trace");
        }));
    let m = a.useCallback(() => {
            (0, cv.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: cF.A.getStatus(t),
                        last_turn_usage: cF.A.getLastTurnUsage(t),
                        last_compaction: cF.A.getLastCompaction(t),
                        last_compaction_decline: cF.A.getLastCompactionDecline(t),
                        timing_traces: cF.A.getTimingTraces(t),
                        logs: dN.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, ep.P0)({ text: ej.intl.string(eb.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        h = ej.intl.string(eb.default["Q4FN+H"]);
    return (0, i.jsxs)("section", {
        className: fY.nd,
        "aria-label": h,
        children: [
            (0, i.jsxs)(tz.Ay, {
                "aria-label": h,
                toolbar: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tz.Ay.Icon, {
                            icon: cg.CopyIcon,
                            tooltip: ej.intl.string(eb.default.TkHqy2),
                            onClick: m,
                        }),
                        (0, i.jsx)(tz.Ay.Icon, {
                            icon: ta.XSmallIcon,
                            tooltip: ej.intl.string(ej.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, i.jsx)(tz.Ay.ChannelIcon, { icon: cx.BugIcon, "aria-hidden": !0 }),
                    (0, i.jsx)(tz.Ay.Title, { children: h }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: fY.rf,
                children: [
                    (0, i.jsxs)(dI.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => s(e),
                        "aria-label": ej.intl.string(eb.default.RvvWIh),
                        className: fY.vR,
                        children: [
                            (0, i.jsx)(dI.V.Item, { id: "logs", children: ej.intl.string(eb.default["+VRYCm"]) }),
                            (0, i.jsx)(dI.V.Item, { id: "worker", children: ej.intl.string(eb.default["50D0FZ"]) }),
                            (0, i.jsx)(dI.V.Item, { id: "agent", children: ej.intl.string(eb.default.UkbTK1) }),
                            l ? (0, i.jsx)(dI.V.Item, { id: "trace", children: "Trace" }) : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, i.jsx)(fG, { projectId: t })
                        : "worker" === r
                          ? (0, i.jsx)(fX, { status: u, fetchState: o, onRefresh: d })
                          : "trace" === r && l
                            ? (0, i.jsx)(dH, { projectId: t })
                            : (0, i.jsx)(fM, { projectId: t, status: u, fetchState: o, onRefresh: d }),
                ],
            }),
        ],
    });
}
var fJ = n(365912),
    fQ = n(873715);
function f0(e) {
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
let f1 = Object.freeze({ x: -1, y: -1 });
function f2(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = f0(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var f3 = n(192888);
function f4(e, t) {
    return (0, f3.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(f2, () => ({ status: "failed" }));
}
var f5 = n(108308);
let f7 = { x: 25, y: 21 };
function f6(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function f8(e, t, n, l) {
    let r = f6(e, n, l);
    return { x: r.left + r.width * t.x, y: r.top + r.height * t.y };
}
function f9(e, t) {
    return {
        left: Math.min(Math.max(e.x - 12, t.left), t.left + t.width - 24),
        top: Math.min(Math.max(e.y - 12, t.top), t.top + t.height - 24),
    };
}
function me(e) {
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
function mt(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: s } = e,
        u = null != n && n === l ? t : null,
        { active: o, annotations: d } = z(u),
        m = (0, eS.Zv)(u),
        h = (0, e_.Rv)(),
        g = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
        p = g?.id ?? null,
        [v, b] = a.useState(null),
        [j, w] = a.useState(!1),
        [k, M] = a.useState(!1),
        [P, R] = a.useState(null),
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
        if (null != ea) return () => (0, n9.xJ)(ea, "design");
    }, [ea]);
    let es = t2(r, er);
    a.useEffect(() => {
        if (!er || null == u) return;
        let e = !0,
            t = r();
        if (null == t) return void M(!0);
        (w(!0), M(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, fQ.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    w(!1);
                    let n = "completed" === t.status ? me(t.response) : null;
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
        if (t1(eu.current, es)) return;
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
                    (0, fQ.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                        steps: l.length > 0 ? l : [{ action: "snapshot" }],
                        snapshot: 0 === n && l.length > 0,
                        timeoutMs: 8e3,
                        passive: !0,
                    }).then((e) => {
                        let n;
                        if ("completed" !== e.status || !em.current) return;
                        let l = me(e.response);
                        null != l && (b(l), F(u, { url: l.url, title: l.title, viewport: l.viewport }));
                        let r = new Map();
                        (e.response.results.forEach((e, n) => {
                            let l = t[n];
                            if (null == l || "locate" !== e.action || !e.ok) return;
                            let i = f0(e.element);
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
                    (R(null), Y(null), el(null), b(null));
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
                    f4(n, t).then((t) => {
                        if (((ef.current = !1), em.current)) {
                            if ("picked" !== t.status || ms(t.target, ew.current.rect, ew.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? R(null)
                                    : "unsupported" === t.status && V(!0);
                            else {
                                let e = S(t.target);
                                (W((t) => (ma(t, e) ? t : e)),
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
            let e = setTimeout(() => J(null), mr);
            return () => clearTimeout(e);
        }, [Z]));
    let ep = null == v || null == es || v.viewport.width < 1 ? 1 : es.width / v.viewport.width,
        ex = null != v || k,
        ev = a.useMemo(() => v?.elements ?? [], [v]),
        ew = a.useRef({ rect: null, scale: 1 });
    a.useLayoutEffect(() => {
        ew.current = { rect: es, scale: ep };
    }, [es, ep]);
    let ek = a.useCallback(
            (e, t, n) => {
                null != u &&
                    ((0, n9.xJ)(u, "design"),
                    el(null),
                    (Q.current = !1),
                    Y({ projectId: u, target: e, anchor: t, draft: "", at: n, label: S(e) }));
            },
            [u],
        ),
        eA = a.useCallback((e, t) => ({ x: (e.clientX - t.left) / ep, y: (e.clientY - t.top) / ep }), [ep]),
        eC = a.useCallback(() => {
            let e = B.current;
            if (null == e) return;
            let t = O.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = U.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    a.useLayoutEffect(eC);
    let eI = a.useCallback(
            (e) => {
                if (null == es || null != en) return;
                if (((B.current = { x: e.clientX, y: e.clientY }), eC(), D(!0), null != X)) {
                    (Math.abs(e.clientX - X.at.x) > mi || Math.abs(e.clientY - X.at.y) > mi) && (Q.current = !0);
                    return;
                }
                if (!ex) return void R(null);
                let t = eA(e, es);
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
                        n = null != e && ms(e, es, ep) ? null : e;
                    if (null != n) {
                        let e = S(n);
                        W((t) => (ma(t, e) ? t : e));
                    }
                    R((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = ed.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((ed.current = n), (ec.current = n), eh());
            },
            [es, ep, ex, eA, H, ev, X, en, eC, eh],
        ),
        eN = null == en ? null : d.find((e) => e.id === en.id),
        eE = er && (T || X?.target.marker != null || eN?.target.marker != null);
    a.useEffect(() => {
        if (eE)
            return () => {
                let e = r();
                null != e && f4(e, f1);
            };
    }, [eE, r]);
    let eM = a.useCallback(() => {
        (D(!1), R(null), (ed.current = null), (ec.current = null));
    }, []);
    a.useEffect(() => {
        if (!er || !T || !ex || H || null != X || null != en) return;
        let e = B.current,
            { rect: t, scale: n } = ew.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((ed.current = l), (ec.current = l), eh());
    }, [er, T, ex, H, X, en, eh]);
    let eP = a.useCallback(
            (e) => {
                if (null != X || null != en) {
                    (eg(), el(null));
                    return;
                }
                if (null == P || null == es) return;
                let t = eA(e, es);
                ek(
                    P,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? A
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(P, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [P, es, eA, X, en, ek, eg],
        ),
        eR = a.useCallback(() => {
            null != u && (R(null), ei(u)?.active === !0 ? eo(u) : q(u));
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
                tH.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        tH.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), eL.current());
        }
        function t(e) {
            let t = e.target;
            !(0, tW.vq)(t) ||
                eO.current?.contains(t) === !0 ||
                s?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, fJ.J$)(e), !0);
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
                    let n = null == P ? -1 : ev.findIndex((e) => e.ref === P.ref);
                    R(ev[(n + (t ? 1 : -1) + ev.length) % ev.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != P &&
                    (e.preventDefault(),
                    ek(P, A, { x: (es?.left ?? 0) + P.rect.x * ep, y: (es?.top ?? 0) + P.rect.y * ep }));
            },
            [u, X, en, ev, P, ek, eT, es, ep],
        ),
        eF = a.useCallback(
            (e) => {
                null == u ||
                    null == X ||
                    ((C(X.draft) || (e?.length ?? 0) !== 0) &&
                        ((0, ey.dv)(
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
                        R(null)));
            },
            [u, X, eg],
        ),
        eG = a.useCallback((e) => (null == u ? Promise.reject(Error("no project")) : (0, tV.vX)(u, e)), [u]),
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
        eH = X?.target ?? eN?.target ?? null,
        eV = X ?? Z,
        eX = X ?? (Z?.instant === !0 ? null : Z),
        eY =
            null != eN && null != es
                ? (function (e, t) {
                      let { left: n, top: l } = f9(e, t);
                      return { x: n + 12, y: l + 12 };
                  })(f8(eN.target, eN.anchor, es, ep), es)
                : null;
    return (
        a.useEffect(() => {
            let e = r();
            if (eN?.target.marker == null || null == e) return;
            let { target: t, anchor: n } = eN;
            f4(e, { x: Math.round(t.rect.x + t.rect.width * n.x), y: Math.round(t.rect.y + t.rect.height * n.y) });
        }, [eN, r]),
        (0, tK.createPortal)(
            (0, i.jsxs)("div", {
                ref: eO,
                className: f5.Li,
                children: [
                    (0, i.jsx)(nG.A, {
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
                                      className: f5.MT,
                                      style: { left: es.left, top: es.top, width: es.width, height: es.height },
                                      "data-plain-cursor": eW ? void 0 : "",
                                      "data-testid": "conjure-design-surface",
                                      role: "application",
                                      "aria-label": ej.intl.string(eb.default["speb/9"]),
                                      tabIndex: 0,
                                      onMouseMove: eI,
                                      onMouseLeave: eM,
                                      onClick: eP,
                                      onKeyDown: eq,
                                  }),
                                  null != P && null == P.marker && null == X && null == en
                                      ? (0, i.jsx)(mu, { box: f6(P, es, ep) })
                                      : null,
                                  (0, i.jsx)("div", {
                                      ref: O,
                                      className: f5.aZ,
                                      children: (0, i.jsx)("div", {
                                          className: f5.xz,
                                          "data-shown": null != P && null == en && null == X ? "" : void 0,
                                          "data-instant": ee ? "" : void 0,
                                          children: (0, i.jsxs)(x.E, {
                                              variant: "body-xs/medium",
                                              className: f5.Ux,
                                              children: [
                                                  null == K
                                                      ? null
                                                      : (0, i.jsx)("span", { className: f5.Tl, children: K.kind }),
                                                  null == K || "" === K.name
                                                      ? null
                                                      : (0, i.jsxs)("span", {
                                                            className: f5.kh,
                                                            children: [" ", K.name],
                                                        }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  (0, i.jsx)("div", {
                                      ref: U,
                                      className: f5.Y,
                                      children: eW ? (0, i.jsx)("div", { className: f5.u }) : null,
                                  }),
                                  null == eX
                                      ? null
                                      : (0, i.jsx)("div", {
                                            className: f5.aZ,
                                            style: {
                                                transform: `translate3d(${eX.at.x + 20}px, ${eX.at.y + 20}px, 0)`,
                                            },
                                            children: (0, i.jsx)("div", {
                                                className: f5.xz,
                                                "data-shown": "",
                                                "data-locked": "",
                                                "data-closing": null == X ? "" : void 0,
                                                children: (0, i.jsxs)(x.E, {
                                                    variant: "body-xs/medium",
                                                    className: f5.Ux,
                                                    children: [
                                                        (0, i.jsx)("span", {
                                                            className: f5.Tl,
                                                            children: eX.label.kind,
                                                        }),
                                                        "" === eX.label.name
                                                            ? null
                                                            : (0, i.jsxs)("span", {
                                                                  className: f5.kh,
                                                                  children: [" ", eX.label.name],
                                                              }),
                                                    ],
                                                }),
                                            }),
                                        }),
                                  null != eH && null == eH.marker
                                      ? (0, i.jsx)("div", {
                                            className: f5.D0,
                                            style: f6(eH, es, ep),
                                            "aria-hidden": !0,
                                        })
                                      : null,
                                  d.map((e, t) => {
                                      let n = f8(e.target, e.anchor, es, ep),
                                          l = { id: e.id, editing: !1, draft: e.comment, confirmingRemove: !1 };
                                      return (0, i.jsx)(
                                          "button",
                                          {
                                              type: "button",
                                              className: f5.xL,
                                              style: { ...f9(n, es), width: 24, height: 24 },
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
                                              children: (0, i.jsx)(mn, { authorId: e.authorId }),
                                          },
                                          e.id,
                                      );
                                  }),
                                  null == eV || null == u
                                      ? null
                                      : (0, i.jsx)(tQ, {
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
                                  null != eN && null != en && null != eY
                                      ? (0, i.jsxs)(ml, {
                                            point: eY,
                                            frame: es,
                                            authorId: eN.authorId,
                                            title: I(eN.target),
                                            testId: "conjure-design-popout",
                                            onDismiss: () => {
                                                en.confirmingRemove ? el({ ...en, confirmingRemove: !1 }) : el(null);
                                            },
                                            onMouseLeave: () => {
                                                en.editing || en.confirmingRemove || el(null);
                                            },
                                            children: [
                                                en.editing
                                                    ? (0, i.jsx)(lr.f, {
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
                                                          className: f5.aC,
                                                          children: eN.comment,
                                                      }),
                                                G(eN, p)
                                                    ? (0, i.jsx)("div", {
                                                          className: f5.eB,
                                                          children: en.confirmingRemove
                                                              ? (0, i.jsxs)(i.Fragment, {
                                                                    children: [
                                                                        (0, i.jsx)(x.E, {
                                                                            variant: "body-xs/normal",
                                                                            color: "text-muted",
                                                                            className: f5.nv,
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
                                                                                          draft: eN.comment,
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
function mn(e) {
    let { authorId: t } = e,
        n = (0, c.bG)([y.default], () => y.default.getUser(t), [t]);
    return (0, i.jsx)(aj.eu, {
        src: null == n ? null : aw.Ay.getUserAvatarURL(n),
        size: ay._3.SIZE_16,
        "aria-hidden": !0,
    });
}
function ml(e) {
    let t,
        n,
        l,
        r,
        s,
        u,
        { point: o, frame: c, authorId: d, title: f, testId: m, onDismiss: h, onMouseLeave: g, children: p } = e,
        v = a.useRef(null),
        b = a.useRef(null),
        [j, y] = a.useState(f7);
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
        className: f5.Nr,
        style: S,
        "data-testid": m,
        onMouseLeave: g,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), h());
        },
        children: [
            (0, i.jsxs)("div", {
                className: f5.MY,
                children: [
                    (0, i.jsx)("span", { ref: b, className: f5.ip, children: (0, i.jsx)(mn, { authorId: d }) }),
                    (0, i.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        className: f5.Qc,
                        children: f,
                    }),
                ],
            }),
            (0, i.jsx)("div", { className: f5.zI, children: p }),
        ],
    });
}
let mr = 300,
    mi = 2;
function ma(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function ms(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function mu(e) {
    let { box: t } = e;
    return (0, i.jsx)("div", { className: f5.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var mo = n(318774),
    mc = n(91242),
    md = n(253932),
    mf = n(697744),
    mm = n(130324);
function mh(e) {
    let t = (0, mf.c)(),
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
    let r = (0, nR.j)();
    return (
        a.useEffect(() => {
            if (!r) return;
            let t = setInterval(n.onMouseEnter, e);
            return () => clearInterval(t);
        }, [n, e, r]),
        t
    );
}
function mg(e) {
    let { className: t } = e,
        { Component: n, events: l } = mh(3e4);
    return (0, i.jsxs)("div", {
        className: o()(t, mm.Ve),
        onMouseEnter: l.onMouseEnter,
        onMouseLeave: l.onMouseLeave,
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-muted)" }),
            (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: mm.ol,
                children: ej.intl.string(eb.default.AyiQEp),
            }),
        ],
    });
}
var mp = n(251363),
    mx = n(944142),
    mv = n(532247),
    mb = n(501628);
function mj(e) {
    let { progress: t } = e,
        { Component: n } = mh(1500),
        l = md.Q_.useSetting();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, i.jsx)("div", {
                className: mb.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, i.jsx)(
                        "span",
                        {
                            className: mb.PM,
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
function my(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        s = null != t && null != n && n === l,
        u = (0, c.bG)([mx.A], () => (s ? mx.A.getLiveReload(t) : null), [s, t]),
        o = (0, tx.A)(n, r)?.id ?? null,
        d = u?.phase ?? null,
        f = u?.background === !0,
        m = (function (e, t, n) {
            let l = (0, mv.dv)(e),
                [r, i] = a.useState(null),
                [s, u] = a.useState(l),
                [o, d] = a.useState(t);
            s !== l && (u(l), d(t), i(null != l || o ? null : (0, mv.QP)(e, s)));
            let f = (0, c.bG)(
                    [mc.A],
                    () => {
                        let e = mc.A.getFrame(n);
                        return (0, tb.x1)(e) && e.data.proxyTicketRefreshing;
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
                        null != t.target && t.target === (0, mp.ow)(null, n) && e();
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
        h = f ? null : (0, mv.h_)(d, u?.step ?? null, m);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nG.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, i.jsx)("div", {
                      className: mb.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, i.jsx)(mj, { progress: h }),
                  })
                : null,
        ],
    });
}
let mw = 0;
var mk = n(782134),
    mA = n(878014),
    mC = n(357858),
    mS = n(343030),
    mI = n(759829),
    mN = n(11411),
    mE = n(206600),
    m_ = n(240666);
function mM() {
    return (0, i.jsx)(nG.A, {
        tag: "div",
        role: "status",
        "data-conjure-preview-loading": !0,
        children: ej.intl.string(ej.t.ZTNur7),
    });
}
let mP = { width: 1 / 0, height: 1 / 0 };
function mR(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mP;
    return { width: Math.min(e ? 844 : 390, t.width), height: Math.min(e ? 390 : 844, t.height) };
}
var mT = n(685364),
    mL = n(944100);
function m$(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let mD = { opacity: "", visibility: "", clipPath: "" };
var mO = n(178630),
    mq = n(924464);
function mF(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: s = !1 } = e,
        { mobile: u, landscape: d } = (0, c.cf)([tv.A], () => ({
            mobile: tv.A.isBuilderPreviewMobile(),
            landscape: tv.A.isBuilderPreviewLandscape(),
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
            r = mD;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, mD), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = mL.A.getFrameEntry(n)?.container ?? null,
                        u = mL.A.getWinningTarget(n),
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
                                        null != l && ((n *= m$(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                d = Math.max(0, m$(n.borderTopLeftRadius, 0) - e.clientLeft);
                                            return `inset(${c} round ${d}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = mL.A.subscribe(s);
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
                    s || (p.current = (0, mT.Tr)()),
                    () => {
                        e.classList.contains(mO.I0) || (0, mT.jp)(e);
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
            null != e && null != t && null != x && ((p.current = null), (0, mT.JR)(e, t, !1));
        }, [b, x]));
    let k = null != x && x.width > 0 ? x : null,
        A = b.mobile
            ? mR(
                  b.landscape,
                  null == k ? void 0 : { width: k.width - k.borderWidth, height: k.height - k.borderHeight },
              )
            : null,
        C = null == A ? void 0 : { width: A.width + (k?.borderWidth ?? 0), height: A.height + (k?.borderHeight ?? 0) };
    return (0, i.jsx)("div", {
        ref: f,
        className: mq.dw,
        children: (0, i.jsx)("div", {
            ref: m,
            className: o()(mq.hq, { [mO.Gt]: l, [mO.kH]: !s, [mO.iz]: s, [mO.I0]: r, [mO.Zy]: w }),
            style: C,
            children: (0, i.jsx)("div", { ref: g, className: o()(mq.R9, mO.hv), children: t }),
        }),
    });
}
var mG = n(347927);
function mU(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, i.jsxs)("div", {
        className: o()(mG.Bf, l && mG.Qx),
        children: [
            (0, i.jsxs)("div", {
                className: mG.Ux,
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
var mz = n(332383),
    mB = n(957272);
let mK = o()(mB.qs, mO.Gt);
function mW(e) {
    let [t, n] = a.useState(0);
    function l() {
        n((e) => e + 1);
    }
    return !0 === e.screenExpected ? (0, i.jsx)(mH, { ...e, onRetry: l }, t) : (0, i.jsx)(mV, { ...e, onRetry: l }, t);
}
function mH(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, onRetry: s } = e,
        u = (0, tb.VA)(t, n),
        o = null != (0, mI.A)(u),
        { data: c, isLoading: d } = (0, e0.YY)(t),
        f = null != c && !(0, mA.D)(c),
        m = f || (null == c && d),
        [h, g] = a.useState(!1),
        [p, x] = a.useState(!1),
        v = a.useCallback(async () => {
            x(!0);
            try {
                await (0, tm.$N)(t);
            } catch {}
            x(!1);
        }, [t]),
        b = a.useRef({ surface: n, launch: l });
    return (a.useLayoutEffect(() => {
        b.current = { surface: n, launch: l };
    }),
    a.useEffect(() => {
        if (m || null != mc.A.getFrame(u)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tp.A.launchFrame({ applicationId: t, ...b.current, showErrorModal: !1 });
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
        ? (0, i.jsx)(mV, { ...e })
        : f
          ? (0, i.jsx)(mY, { state: mE.n.Error, framed: r, onRetry: v, retrying: p })
          : (0, i.jsx)(mY, { state: h ? mE.n.Error : mE.n.Loading, framed: r, onRetry: s });
}
function mV(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: s = !0,
            screenExpected: u = !1,
            onRetry: o,
        } = e,
        { frame: c, state: d } = (0, mE.A)({ applicationId: t, surface: n, launch: l }),
        [f, m] = a.useState(!1),
        h = a.useCallback(async () => {
            m(!0);
            try {
                await (0, tm.$N)(t);
            } catch {}
            m(!1);
        }, [t]);
    if (((0, m_.A)(t, n), d === mE.n.Launched)) {
        let e = (0, i.jsx)(mN.A, { frameId: c.id, level: mS.A.WithinAppContent, className: mB.Z7, overlay: r });
        return (0, e5.Q5)(n) ? (0, i.jsx)(mX, { frame: c, framed: s, children: e }) : e;
    }
    return u && d === mE.n.DoesNotSupportSurface
        ? (0, i.jsx)(mY, { state: mE.n.Error, framed: s, onRetry: h, retrying: f })
        : (0, i.jsx)(mY, { state: d, framed: s, onRetry: o });
}
function mX(e) {
    let { frame: t, framed: n, children: l } = e,
        { loaded: r, waitingOnUser: a, nativeView: s } = (0, mz.X7)(t),
        u = r || a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            u ? null : (0, i.jsx)(mM, {}),
            (0, i.jsx)(mF, { frameId: t.id, framed: n, hidden: !u, instant: s, children: l }),
        ],
    });
}
function mY(e) {
    let { state: t, framed: n, onRetry: l, retrying: r = !1 } = e,
        a = n ? mK : mB.qs;
    switch (t) {
        case mE.n.RenderingElsewhere:
            return (0, i.jsx)("div", {
                className: a,
                children: (0, i.jsx)(mU, {
                    title: ej.intl.string(eb.default["9kpdo7"]),
                    body: ej.intl.string(eb.default.iIA8Nj),
                }),
            });
        case mE.n.NoApplication:
            return (0, i.jsx)(mg, { className: n ? mB.Fw : mB.qs });
        case mE.n.DoesNotSupportSurface:
            return (0, i.jsx)("div", {
                className: a,
                children: (0, i.jsx)(mU, {
                    title: ej.intl.string(eb.default["7k4GyN"]),
                    body: ej.intl.string(eb.default.zdIy3R),
                }),
            });
        case mE.n.Error:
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
                        className: mB.tj,
                        children: ej.intl.string(eb.default.e6GiAZ),
                    }),
                    (0, i.jsx)("div", {
                        className: mB.pb,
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
        case mE.n.AwaitingLaunch:
        case mE.n.Loading:
            return n ? (0, i.jsx)(mM, {}) : (0, i.jsx)("div", { className: a, children: (0, i.jsx)(v.y, {}) });
    }
}
var mZ = n(308528),
    mJ = n(334738),
    mQ = n(5206),
    m0 = n(365971),
    m1 = n(703462);
function m2(e) {
    let { message: t } = e;
    return (0, i.jsxs)("div", {
        className: o()(m1.fB, mO.Gt),
        children: [
            (0, i.jsx)(e9.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, i.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function m3(e) {
    let { channel: t } = e,
        n = a.useRef(null);
    return (
        (0, mT.Ay)(n),
        (0, i.jsx)("div", {
            ref: n,
            className: o()(m1.gK, mO.Gt, mO.kH),
            children: (0, i.jsx)("div", {
                className: o()(m1.$w, mO.hv),
                children: (0, i.jsx)(mQ.A, { channel: t, guild: null, chatInputType: uU.oU.SIDEBAR }, t.id),
            }),
        })
    );
}
function m4(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        [s, u] = a.useState(null),
        o = s?.previewApplicationId === r ? s.channelId : null,
        d = (0, c.bG)([lo.A], () => (null != o ? lo.A.getChannel(o) : null), [o]);
    ((t = d?.id ?? null),
        a.useEffect(() => {
            null != t && mZ.A.preload(lm.ME, t);
        }, [t]),
        (n = (0, c.bG)([cu.A], () => cu.A.isFocused())),
        a.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, m0.Xg)();
            return (
                (0, mJ.yl)(t, e),
                () => {
                    (0, mJ.dm)(t, e);
                }
            );
        }, [t, n]));
    let [f, m] = a.useState(null),
        h = f === r;
    return (a.useEffect(() => {
        if (null != d || h) return;
        let e = !1;
        return (
            (0, eO.CN)(l).then(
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
        ? (0, i.jsx)(m2, { message: ej.intl.string(eb.default["VP/O8s"]) })
        : null == d
          ? (0, i.jsx)(mM, {})
          : (0, i.jsx)(m3, { channel: d });
}
var m5 = n(765671),
    m7 = n(596977),
    m6 = n(921853),
    m8 = n(582063);
function m9(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        a = null != l ? n.indexOf(l) : n.length;
    function s(e) {
        let n = r[(a + e + r.length) % r.length];
        (0, eO.vX)(t, n?.id ?? null);
    }
    let u = ej.intl.string(eb.default.Gl3XtE),
        o = ej.intl.string(eb.default["3FvcrY"]);
    return (0, i.jsxs)("div", {
        className: m8.aF,
        children: [
            (0, i.jsx)(d.m, {
                text: u,
                position: "top",
                children: (0, i.jsx)(tk.K, {
                    icon: m6.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": u,
                    onClick: () => s(-1),
                }),
            }),
            (0, i.jsx)("div", {
                className: m8.Dn,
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
                children: (0, i.jsx)(tk.K, {
                    icon: nz.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => s(1),
                }),
            }),
        ],
    });
}
var he = n(666476);
let ht = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function hn() {
    (0, ep.P0)({ text: ej.intl.string(eb.default.jj3abP), variant: "critical" });
}
function hl(e) {
    let { projectId: t } = e,
        n = a.useRef(null),
        l = a.useRef(null),
        r = ej.intl.string(eb.default["xd/1IW"]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tq.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, i.jsx)(hr, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)("div", {
                        ref: n,
                        className: m8.m2,
                        children: (0, i.jsx)(d.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, i.jsx)(tk.K, {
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
                accept: ht.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (ht.includes(n.type)
                                ? n.size > he.aI
                                    ? (0, ep.P0)({ text: ej.intl.string(eb.default.T8Spiu), variant: "critical" })
                                    : (0, i$.M$)(t, n).catch(hn)
                                : (0, ep.P0)({ text: ej.intl.string(eb.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function hr(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, c.bG)([iL.A], () => iL.A.getBackground(t)),
        a = r?.blur !== !1,
        s = r?.imageEtag ?? null;
    return (0, i.jsxs)(tP.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": ej.intl.string(eb.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, i.jsxs)(tR.rX, {
                children: [
                    (0, i.jsx)(tR.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: ej.intl.string(eb.default.uQpDky),
                        icon: rl.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, i.jsx)(tR.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: ej.intl.string(eb.default.AiAz8J),
                        icon: fh.RetryIcon,
                        disabled: null == s,
                        action: () => {
                            (n(), (0, i$.Og)(t).catch(hn));
                        },
                    }),
                ],
            }),
            (0, i.jsx)(tR.rX, {
                children: (0, i.jsx)(tR.fP, {
                    id: "conjure-overlay-background-blur",
                    label: ej.intl.string(eb.default["hyN+kc"]),
                    checked: a,
                    action: () => {
                        (0, i$.Y1)(t, !a) || hn();
                    },
                }),
            }),
        ],
    });
}
function hi(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: s, width: u, height: c } = (0, m5.Ay)(),
        { captures: d, selected: f } = iT(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: ez({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = ez({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: u, height: c }, f, l);
    return (
        a.useEffect(() => (0, m7.L0)(), []),
        (0, i.jsxs)("div", {
            className: o()(m8.JH, mO.Gt),
            children: [
                (0, i.jsx)(iO, { projectId: n, gameCaptures: !0 }),
                (0, i.jsx)("div", {
                    ref: s,
                    className: m8.dw,
                    children: (0, i.jsx)("div", {
                        className: m8.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, i.jsx)(mW, { applicationId: t, surface: e5.p$, frameOverlay: r, framed: !1 }),
                    }),
                }),
                null != n ? (0, i.jsx)(hl, { projectId: n }) : null,
                null != n && d.length > 0 ? (0, i.jsx)(m9, { projectId: n, captures: d, selected: f }) : null,
            ],
        })
    );
}
var ha = n(869146),
    hs = n(187645);
let hu = [],
    ho = o()(hs.t, hs.L);
function hc(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = hu } = e;
    !(function (e, t, n) {
        let l = (0, c.yK)([mc.A], () => (0, e5.Mm)(e, mc.A.getAllFrames()), [e]),
            r = (0, mz.Fh)(l, t),
            i = (0, c.bG)([ha.A], () => ha.A.getWindowOpen(lm.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tb.VA)(e, t);
                          return (
                              !s.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            o = null == u ? null : (0, tb.VA)(e, u),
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
                        await tp.A.launchFrame({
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
        [mc.A],
        () =>
            (0, e5.Mm)(t, mc.A.getAllFrames())
                .filter((e) => (0, tb.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, tK.createPortal)(
        (0, i.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, i.jsx)(mN.A, { frameId: e, level: mS.A.Backstage, className: ho }, e)),
        }),
        document.body,
    );
}
function hd(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, i.jsx)(mU, {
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
var hf = n(187097),
    hm = n(388664),
    hh = n(384739);
function hg(e) {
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
                        await (0, tm.qQ)(e);
                    } catch {
                        s.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, hm.A)(await (0, hh.i)(t)), s.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: u };
        })(t, n);
    return (0, i.jsxs)(mU, {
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
var hp = n(652227);
let hx = o()(hp.qs, mO.Gt);
function hv(e) {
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
            overlayWidgetSize: g = eG,
            projectId: p,
            renderFrameOverlay: b,
            paused: j = !1,
            onResume: y,
        } = e,
        w = (0, c.bG)([rE.A], () => null != p && null != rE.A.getSetupStartedAt(p), [p]),
        k = (0, c.bG)([rE.A], () => null != p && rE.A.isStarting(p), [p]),
        A = (function (e, t, n) {
            let { data: l, error: r } = (0, e0.YY)(n ? t : null),
                i = null != l && (0, mA.D)(l),
                s = n && null != t && (null != l ? !i : null == r);
            return (
                a.useEffect(() => {
                    i && null != e && o3.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                a.useEffect(() => {
                    if (s && null != t)
                        return (
                            o3.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => o3.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tm.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [s, e, t]),
                s
            );
        })(p, t, (w || k) && "frame" === m && f.modes.includes("frame")),
        C = (0, sK.ss)(p),
        S = "settling" === C;
    if (d?.type === "checking") return (0, i.jsx)(mM, {});
    if (d?.type === "bot_install" && !S)
        return (0, i.jsx)("div", {
            className: hx,
            children: (0, i.jsx)(hd, { onAddBot: d.onAddBot, loading: d.loading }),
        });
    if (!u) return w ? (0, i.jsx)(mM, {}) : (0, i.jsx)(mg, { className: hp.qs });
    if (null == t) return null;
    if (S)
        return (0, i.jsxs)("div", {
            className: o()(hx, hp.Lk),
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
    if (A && !j) return (0, i.jsx)(mM, {});
    let I = (0, eW.yf)(f, m);
    return (0, i.jsxs)("div", {
        "data-conjure-entrance": !0,
        className: hp.RG,
        children: [
            (0, e5.Q5)(l) && !j
                ? (0, i.jsx)(hc, {
                      applicationId: t,
                      shownFrameId: I ? (0, tb.VA)(t, l) : null,
                      backgroundPreviewSurfaces: s,
                  })
                : null,
            I
                ? j
                    ? (0, i.jsx)(hb, { projectId: p, onResume: y })
                    : (0, i.jsx)(mW, {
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
                          className: hx,
                          children: (0, i.jsx)(mU, {
                              wide: !0,
                              title: ej.intl.string(eb.default["08U+YO"]),
                              body: ej.intl.string(eb.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === f.profileState && null != p
                      ? (0, i.jsx)("div", {
                            className: hp.qs,
                            children: (0, i.jsx)(hg, { projectId: p, applicationId: h }),
                        })
                      : (0, i.jsx)(hf.A, { applicationId: h })
                : null,
            "overlay" === m && f.modes.includes("overlay")
                ? (0, i.jsx)(hi, { applicationId: t, projectId: p, size: g, frameOverlay: b?.(tb.ZN) })
                : null,
            "bot" === m && null != n && null != p ? (0, i.jsx)(m4, { projectId: p, previewApplicationId: n }) : null,
        ],
    });
}
function hb(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, mC.Pu)(t),
        (0, i.jsx)("div", {
            className: hx,
            children: (0, i.jsx)(mU, {
                wide: !0,
                title: ej.intl.string(eb.default.MMWEH2),
                body: ej.intl.string(eb.default.iKSu55),
                children:
                    null != n
                        ? (0, i.jsx)(f.$, {
                              size: "sm",
                              variant: "primary",
                              icon: mk.PlayIcon,
                              text: ej.intl.string(eb.default.ZKd2Cw),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
var hj = n(175841),
    hy = n(156548),
    hw = n(750506),
    hk = n(867193),
    hA = n(539197),
    hC = n(977020);
function hS(e) {
    let { projectId: t } = e,
        n = (0, hA.X2)(t),
        l = (function (e) {
            let [t, n] = a.useState(null);
            return (
                a.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, hA.Ie)(e);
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
        className: hC.$Q,
        style: { left: r, top: s, width: u, height: c, "--custom-conjure-cursor-scale": d },
        "aria-hidden": !0,
        [hA.t$]: "",
        children: [
            n.presses > 0
                ? (0, i.jsxs)(
                      a.Fragment,
                      {
                          children: [
                              (0, i.jsx)("div", { className: o()(hC.hN, hC.vW), style: f(n.pressX, n.pressY) }),
                              (0, i.jsx)("div", { className: o()(hC.hN, hC.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, i.jsx)("svg", {
                className: o()(hC.UE, { [hC.SP]: n.shown, [hC.Vq]: n.pressed, [hC.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, i.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var hI = n(417760);
function hN(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: s } = (function (e) {
            let t = (0, c.bG)([rR.A], () => null != e && rR.A.isThinking(e)),
                [n, l] = a.useState(!1),
                [r, i] = a.useState(t);
            (t !== r && (i(t), t || l(!1)),
                a.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let s = a.useCallback(() => {
                null != e && (l(!0), (0, ey.fu)(e));
            }, [e]);
            return { stop: t ? s : null, stopping: n };
        })(n),
        u = (0, eS.CU)(n),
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
              className: o()(hI.M0, hI.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  d
                      ? (0, i.jsx)(c9.i, { size: 12, color: "currentColor" })
                      : (0, i.jsx)(hj.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, i.jsx)(x.E, { variant: "body-sm/semibold", color: "none", className: hI.ID, children: m }),
                  d ? (0, i.jsx)(nG.A, { children: ej.intl.string(eb.default.fg1sor) }) : null,
                  d ? (0, i.jsx)("div", { className: hI.lC, children: h }) : null,
              ],
          })
        : (0, i.jsxs)("div", {
              className: hI.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, i.jsxs)("div", {
                      className: hI.sp,
                      children: [
                          (0, i.jsx)(hj.SparklesIcon, { size: "sm", color: "currentColor" }),
                          d ? (0, i.jsx)(c9.i, { size: 12, color: "currentColor" }) : null,
                          (0, i.jsxs)("div", {
                              className: hI.f4,
                              children: [
                                  (0, i.jsx)(x.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: hI.w9,
                                      children: m,
                                  }),
                                  d
                                      ? (0, i.jsx)(x.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: hI.Rb,
                                            children: ej.intl.string(eb.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  d ? (0, i.jsx)("div", { className: hI.lC, children: h }) : null,
              ],
          });
}
function hE(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: s } = e,
        u = (0, eS.Zv)(null != n && n === l ? t : null),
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
        c = (0, e_.Rv)(),
        d = (0, hy.cR)(s);
    a.useEffect(() => {
        u && d && null != s && (0, hy.BL)(s);
    }, [u, d, s]);
    let [f, m] = a.useState(null),
        [h, g] = a.useState(null),
        [p, x] = a.useState(null),
        v = "idle" !== o;
    a.useEffect(() => {
        if (!v) return;
        function e() {
            let e = t0(r());
            m((t) => (t1(t, e) ? t : e));
            let t = null == h ? null : t0(h);
            (x((e) => (t1(e, t) ? e : t)), null != h && (0, hk.C)(h.getBoundingClientRect().height));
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
                    null != h && (0, hk.C)(0));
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
            let [e] = a.useContext(hw.uY),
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
                      className: hI.D,
                      "data-phase": o,
                      children: (0, i.jsx)("div", {
                          className: hI.QF,
                          children: (0, i.jsx)(hN, { phase: o, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, tK.createPortal)(
                (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(nG.A, {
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
                ? (0, tK.createPortal)(
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  className: hI.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)("div", {
                                  className: hI.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)(hS, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var h_ = n(621884),
    hM = n(853555),
    hP = n(327152);
let hR = { width: 1280, height: 720 },
    hT = new Map(),
    hL = !1;
function h$() {
    let e = new Map();
    for (let t of new Set([...rR.A.getActivityOrderedProjectIds(), ...(0, eS.T7)()])) {
        if (!(rR.A.isThinking(t) || (0, eS.wK)(t)) || eq.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = tg.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e5.Rc)(t), (0, e5.Th)(t)].find(tb.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...hT]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            hT.delete(t),
            n.unregisterLookup(),
            mL.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove(),
            (0, hP.Pn)(n.frameId, null));
    }
    for (let [t, n] of e)
        hT.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = hs.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    hD(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (hT.set(e, l),
                    (l.unregisterLookup = (0, hM.Ng)(e, () => (0, mp.n5)(n, t))),
                    mL.A.registerFrameTarget(t, n, mS.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of hT) hD(t.element, e, t.frameId);
}
function hD(e, t, n) {
    if (mc.A.getFrame(n)?.surface.type === eH.U.OVERLAY) {
        let l = eB(tg.Ay.getProject(t));
        (e.classList.remove(hs.L),
            (e.style.width = `${l.width}px`),
            (e.style.height = `${l.height}px`),
            (0, hP.Pn)(n, l));
        return;
    }
    let l = tv.A.isBuilderPreviewMobile();
    e.classList.toggle(hs.L, !l);
    let r = l ? mR(tv.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""),
        (e.style.height = null != r ? `${r.height}px` : ""),
        (0, hP.Pn)(n, r ?? hR));
}
var hO = n(873727),
    hq = n(47671),
    hF = n(418842),
    hG = n(413599);
let hU = 0;
var hz = n(487887);
let hB = null;
var hK = n(780338),
    hW = n(782603),
    hH = n(189714);
function hV(e) {
    let { projectId: t } = e,
        n = (0, hH.iI)(t),
        l = a.useRef(null),
        r = ej.intl.string(ej.t.h850Ss);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: l,
        animation: tq.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(tP.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, i.jsx)(tR.rX, {
                    children: (0, i.jsx)(tR.Dr, {
                        id: n ? "unmute" : "mute",
                        label: ej.intl.string(n ? eb.default.s9rCuH : eb.default["a+i/As"]),
                        action: () => (0, hH.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: s } = t;
            return (0, i.jsx)(tz.Ay.Icon, {
                ref: l,
                onClick: a,
                tooltip: s ? null : r,
                icon: n ? hK.BellSlashIcon : hW.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
            });
        },
    });
}
var hX = n(541940);
function hY(e) {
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
        w = (0, tx.A)(l, s),
        k = w?.id ?? null;
    (!(function (e, t) {
        let n = (0, c.bG)([hG.A], () => (0, hO.x4)(hG.A.theme)),
            l = (0, c.bG)([hq.A], () => hq.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: s,
                forcedColors: u,
                underlineLinks: o,
            } = (0, c.cf)([av.Ay], () => ({
                reducedMotion: av.Ay.useReducedMotion,
                fontScale: (0, hO.U0)(),
                highContrast: av.Ay.isHighContrastModeEnabled,
                forcedColors: av.Ay.useForcedColors,
                underlineLinks: av.Ay.alwaysShowLinkDecorations,
            })),
            d = md.hH.useSetting(),
            f = (0, c.bG)([u$.A], () => u$.A.hidePersonalInformation),
            m = (0, hF.C)(),
            h = (0, c.bG)(
                [mc.A, tv.A],
                () =>
                    tv.A.isBuilderPreviewMobile() &&
                    mc.A.getFrame(t)?.applicationId === tv.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop",
                [t],
            ),
            g = a.useRef(!1),
            p = a.useRef(!1),
            x = a.useRef(null),
            v = a.useCallback(() => {
                let l = (0, mp.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let a = {
                    revision: ++hU,
                    baseTheme: n,
                    customTheme: (0, hO.Lq)(),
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
                (0, f3.W)(l, "set-env", a, {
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
                let n = (0, mp.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            a.useEffect(() => {
                function n(n) {
                    n.target === (0, mp.n5)(e, t) && ((x.current = null), j());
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
            if (null != t) return (0, hM.Ng)(t, () => (0, mp.n5)(j, k));
        }, [t, j, k]));
    let A = a.useCallback(() => (0, mp.ow)(j, k), [j, k]),
        C = a.useCallback(() => (x ? (0, mp.ow)(j, k) : j), [x, j, k]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: o()(hX.Mh, u),
                children: [
                    d,
                    (0, i.jsxs)("div", {
                        className: hX.Ji,
                        children: [
                            (0, i.jsx)("div", { className: hX.qj }),
                            (0, i.jsx)("div", { className: hX.W3 }),
                            (0, i.jsx)("div", { className: hX.p0, children: (0, i.jsx)("div", { className: hX.RB }) }),
                            f,
                            b,
                            (0, i.jsxs)("div", {
                                className: hX.jN,
                                children: [
                                    v
                                        ? null
                                        : (0, i.jsx)(hE, {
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
                                        className: hX.fm,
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
                          (0, i.jsx)(mt, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: A,
                              toggleRef: n,
                          }),
                          (0, i.jsx)(nI, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: A }),
                      ],
                  }),
        ],
    });
}
function hZ(e) {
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
            widgetApplicationId: P,
            overlayWidgetSize: R,
            previewPaused: T = !1,
            onResumePreview: L,
        } = e;
    (0, h_.k)(s, P);
    let $ = m.type === eH.U.MAIN || (0, e5.Q5)(m);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, c.cf)([tv.A], () => ({
            mobile: tv.A.isBuilderPreviewMobile(),
            landscape: tv.A.isBuilderPreviewLandscape(),
        }));
        a.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? hz.aX.LANDSCAPE : hz.aX.PORTRAIT), (hB = e));
                else {
                    if (hB !== e) return;
                    ((l = hz.aX.UNHANDLED), (hB = null));
                }
                o3.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })($ ? d : null);
    let D = a.useRef(null),
        [O, q] = a.useState(0);
    a.useEffect(() => {
        if (null == s) return;
        (0, nE.T)(s);
        let e = setInterval(() => {
            "visible" === document.visibilityState && (0, nE.T)(s);
        }, 3e3);
        return () => clearInterval(e);
    }, [s]);
    let F = (0, eW.yf)(_, M),
        G = null != d && (0, e5.Q5)(m);
    ((t = G ? d : null),
        (n = G && F ? (0, tb.VA)(d, m) : null),
        (l = a.useRef(n)),
        a.useEffect(() => {
            l.current = n;
        }),
        a.useEffect(() => {
            if (null != t)
                return () => {
                    for (let e of (0, e5.Mm)(t)) e.id !== l.current && (0, e1.r)(e.id);
                };
        }, [t]),
        (r = a.useRef(0)),
        a.useLayoutEffect(() => {
            $ && ((r.current = ++mw), (0, eO.HV)(d));
        }, [d, $]),
        a.useEffect(() => {
            if (!$) return;
            let e = r.current;
            return () => {
                e === mw && (0, eO.HV)(null);
            };
        }, [d, $]),
        a.useEffect(() => {
            null != s &&
                ((0, ey.ensureConnection)(s),
                hL ||
                    ((hL = !0),
                    rR.A.addChangeListener(h$),
                    tg.Ay.addChangeListener(h$),
                    mc.A.addChangeListener(h$),
                    tv.A.addChangeListener(h$),
                    eq.A.addChangeListener(h$),
                    (0, eS.W3)(h$),
                    h$()));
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
        z = (0, tB.P)({ maxWidth: U, minWidth: 450 }),
        B = j || $;
    return (0, i.jsx)("div", {
        className: hX.cL,
        children: (0, i.jsx)("div", {
            ref: D,
            className: hX.LB,
            children: (0, i.jsx)(hY, {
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
                mainClassName: null == p ? void 0 : o()(hX.ez, { [hX.zt]: j }),
                content: (0, i.jsx)(hv, {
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
                        (0, i.jsx)(my, { projectId: s, applicationId: d, previewApplicationId: f, surface: e }),
                }),
                sidebar:
                    null != s && B
                        ? (0, i.jsx)("div", {
                              className: j ? o()(hX.v7, { [hX.z4]: z, [hX.iu]: z && null != x }) : hX.LL,
                              children: (0, i.jsx)(tU.A, {
                                  sidebarType: tU.X.CallChatSidebar,
                                  maxWidth: U,
                                  capturePointer: !0,
                                  children: (0, i.jsx)("div", {
                                      className: hX.cO,
                                      children: A
                                          ? (0, i.jsx)(fZ, { projectId: s, onClose: C ?? (() => {}) }, s)
                                          : (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(mo.Ay, { projectId: s }),
                                                    (0, i.jsx)(hJ, { projectId: s, onClose: y }),
                                                    (0, i.jsx)("div", {
                                                        className: hX.cb,
                                                        children: (0, i.jsx)(
                                                            dS,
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
function hJ(e) {
    let { projectId: t, onClose: n } = e,
        l = ej.intl.string(eb.default.vLoFRs),
        r = ej.intl.string(eb.default.JD6Oit);
    return (0, i.jsx)(tz.Ay, {
        "aria-label": l,
        toolbar: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(hV, { projectId: t }),
                (0, i.jsx)(tz.Ay.Icon, { icon: tG.PanelClosedIcon, tooltip: r, "aria-label": r, onClick: n }),
            ],
        }),
        children: (0, i.jsx)(tz.Ay.Title, { children: l }),
    });
}
var hQ = n(473935),
    h0 = n(785389),
    h1 = n(889558),
    h2 = n(860402);
let h3 = new Set();
var h4 = n(127139),
    h5 = n(256616),
    h7 = n(719588),
    h6 = n(273569);
function h8(e) {
    (0, ep.P0)({ text: e, variant: "critical" });
}
function h9(e) {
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
        g = (0, h7.A)(t, n),
        p = (0, sz.CU)(t),
        x = (0, tS.UC)(t),
        { pending: v, connect: b } = (function (e, t) {
            let [n, l] = a.useState(h3),
                r = a.useRef(h3),
                i = a.useCallback((e) => {
                    ((r.current = (0, h0.Q6)(r.current, e)), l(r.current));
                }, []);
            return {
                pending: n,
                connect: a.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (0, h0.K9)(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (0, h2.JI)(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, h1.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" === (0, h0.rq)(l.error)
                                              ? ej.intl.string(eb.default["jCQ/1B"])
                                              : ej.intl.string(eb.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, h8),
        j = (0, c.bG)([rP.A], () => rP.A.getDeclaredConnections(t), [t]),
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
        })({ canRefresh: !1, refreshPending: !1, offers: a.useMemo(() => (0, h0.Xl)(j), [j]), connectPending: v }),
        w = a.useMemo(() => new Map(j.map((e) => [e.type, e])), [j]);
    return (0, i.jsxs)(tP.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: h,
        onSelect: h,
        children: [
            null != m
                ? (0, i.jsx)(tR.rX, {
                      children: (0, i.jsx)(tR.Dr, { id: "remix", label: ej.intl.string(eb.default.SKQZHi), action: m }),
                  })
                : null,
            (0, i.jsxs)(tR.rX, {
                children: [
                    r
                        ? (0, i.jsx)(tR.Dr, {
                              id: "move",
                              label: ej.intl.string(eb.default.J9OF2X),
                              action: () => (0, h6.A)(t, l),
                          })
                        : null,
                    (0, i.jsx)(tR.Dr, { id: "export", label: ej.intl.string(eb.default.WsEEP7), action: s }),
                    (0, i.jsx)(tR.Dr, { id: "history", label: ej.intl.string(eb.default["3hIVou"]), action: u }),
                ],
            }),
            cv.p5 || null != d
                ? (0, i.jsxs)(tR.rX, {
                      children: [
                          cv.p5
                              ? (0, i.jsx)(tR.Dr, {
                                    id: "copy-link",
                                    label: ej.intl.string(ej.t.WqhZss),
                                    icon: rr.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: rr.LinkIcon },
                                    action: () => (0, h4.V)(l, t),
                                })
                              : null,
                          cv.p5
                              ? (0, i.jsx)(tR.Dr, {
                                    id: "copy-project-id",
                                    label: ej.intl.string(eb.default["nm/zuU"]),
                                    icon: hQ.IdIcon,
                                    leadingAccessory: { type: "icon", icon: hQ.IdIcon },
                                    action: () => (0, h4.o)(t),
                                })
                              : null,
                          null != d
                              ? (0, i.jsx)(tR.sL, {
                                    id: "debug",
                                    label: ej.intl.string(eb.default.Mt5k9d),
                                    leftIcon: cx.BugIcon,
                                    leadingAccessory: { type: "icon", icon: cx.BugIcon },
                                    checked: f,
                                    action: d,
                                })
                              : null,
                      ],
                  })
                : null,
            null != o || y.length > 0
                ? (0, i.jsxs)(tR.rX, {
                      children: [
                          null != o
                              ? (0, i.jsx)(tR.Dr, {
                                    id: "connect-tool",
                                    label: ej.intl.string(eb.default.yOIql5),
                                    action: o,
                                })
                              : null,
                          y.map((e) =>
                              (0, i.jsx)(
                                  tR.Dr,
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
                ? (0, i.jsxs)(tR.rX, {
                      children: [
                          p
                              ? (0, i.jsx)(tR.Dr, {
                                    id: "unpublish",
                                    label: ej.intl.string(eb.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = tg.Ay.getProject(t);
                                        null != e && (0, h5.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, i.jsx)(tR.Dr, {
                              id: "delete",
                              label: ej.intl.string(ej.t.oyYWHE),
                              color: "danger",
                              action: g,
                          }),
                      ],
                  })
                : null,
            null != x
                ? (0, i.jsx)(tR.rX, {
                      children: (0, i.jsx)(tR.Dr, {
                          id: "unpublish-from-server",
                          label: ej.intl.string(eb.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = tg.Ay.getProject(t);
                              null != e && (0, tL.A)({ project: e, target: x, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function ge(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tq.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(h9, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(j.A.Icon, {
                ref: t,
                icon: aG.MoreHorizontalIcon,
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
var gt = n(663417),
    gn = n(31300),
    gl = n(646270),
    gr = n(831453),
    gi = n(358618),
    ga = n(80291),
    gs = n(64656),
    gu = n(100663),
    go = n(152916),
    gc = n(65051),
    gd = n(113494),
    gf = n(86147),
    gm = n(729475),
    gh = n(12470),
    gg = n(811893),
    gp = n(387758),
    gx = n(715482),
    gv = n(429582),
    gb = n(475815);
function gj(e) {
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
            let n = (0, hy.cR)(e?.id ?? null),
                l = (0, eS.Zv)(t),
                r = (0, c.bG)(
                    [ha.A, mc.A],
                    () => null != e && ha.A.getWindowOpen(lm.MLl.ACTIVITY_POPOUT) && mc.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tb.x1)(e) || r || l) return null;
            let i = (0, hy.fl)(e.id);
            return null != i && (0, gb.Ub)(i) ? { active: n, toggle: () => (0, hy.U8)(e.id) } : null;
        })(s, t),
        m = n ? mk.PlayIcon : gd.PauseIcon,
        h = f?.active === !0 ? gf.FullscreenExitIcon : gm.FullscreenEnterIcon,
        g = o ? gh.WindowReturnIcon : gg.WindowLaunchIcon,
        p = ej.intl.string(eb.default.WjdaFw),
        x = (0, hM.UJ)(t),
        v = null != x ? (0, gv.FO)(x) : null;
    return (0, i.jsx)(tP.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-actions-${t}`,
        "aria-label": ej.intl.string(ej.t.ogxXGq),
        onClose: d,
        onSelect: d,
        children: (0, i.jsxs)(tR.rX, {
            children: [
                (0, i.jsx)(tR.Dr, {
                    id: "toggle-pause",
                    icon: m,
                    leadingAccessory: { type: "icon", icon: m },
                    label: ej.intl.string(n ? eb.default.ZKd2Cw : eb.default.VHxerm),
                    subtext: a ? p : void 0,
                    disabled: l || a,
                    action: r,
                }),
                null != f
                    ? (0, i.jsx)(tR.Dr, {
                          id: "toggle-fullscreen",
                          icon: h,
                          leadingAccessory: { type: "icon", icon: h },
                          label: ej.intl.string(f.active ? ej.t.Z7MyNB : ej.t.OIDkcp),
                          action: f.toggle,
                      })
                    : null,
                null != u
                    ? (0, i.jsx)(tR.Dr, {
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
                    ? (0, i.jsx)(tR.Dr, {
                          id: "open-devtools",
                          icon: gp.AngleBracketsIcon,
                          leadingAccessory: { type: "icon", icon: gp.AngleBracketsIcon },
                          label: ej.intl.string(eb.default.gQB2mY),
                          action: v,
                      })
                    : null,
            ],
        }),
    });
}
function gy(e) {
    let t = a.useRef(null),
        n = ej.intl.string(ej.t["UKOtz+"]);
    return (0, i.jsx)(tq.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: tq.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, i.jsx)(gj, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: a } = l;
            return (0, i.jsx)(tz.Ay.Icon, {
                ref: t,
                icon: gx.ChevronLargeDownIcon,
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
var gw = n(705609);
function gk(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, i.jsx)(tz.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function gA(e) {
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
            frameTarget: p,
            onCloseApp: v,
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
            previewFrame: P,
            refreshFrame: R,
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
        z = (0, gs.A)(P?.id),
        { pending: B, refresh: K } = (0, ga.A)(b),
        W = eh(f.id) && !j,
        H =
            ((t = tM(f)),
            (n = (0, sO.fL)(f)),
            (l = f?.application_id ?? null),
            (r = f?.id ?? null),
            (s = null != (a = g?.mode === "frame" && g.surface === eH.U.APP_CHANNEL ? g : null)),
            (u = a?.view?.id ?? null),
            (o = a?.appChannel ?? null),
            (d = (0, c.bG)(
                [lo.A, oX.A, y.default, lc.A, tI.A],
                () => {
                    if (!t || !s || null == n || null == l || null == r) return null;
                    let e = tI.A.getPublishStatus(r)?.views?.mounts.appChannels ?? [],
                        i = Object.values(lo.A.getMutableGuildChannelsForGuild(n))
                            .filter(
                                (e) =>
                                    e.type === lm.rbe.GUILD_APP &&
                                    e.application_id === l &&
                                    oX.A.can(lm.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != u) {
                        let t = e.filter((e) => e.view === u),
                            n = i.find((e) =>
                                t.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, lu.m1)(e, y.default, lc.A) === (0, gc.A)(l);
                                }),
                            );
                        return n?.id ?? null;
                    }
                    if (null != o) {
                        let e = (0, gc.A)(o);
                        return i.find((t) => (0, lu.m1)(t, y.default, lc.A) === e)?.id ?? null;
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
        V = U ? (0, go.A)(P) : null,
        X = null;
    "widget" === h
        ? null != b &&
          (X = (0, i.jsx)(gk, {
              icon: gt.RefreshIcon,
              label: ej.intl.string(eb.default["/nOi5n"]),
              disabled: B,
              onClick: K,
          }))
        : (0, tb.x1)(R) &&
          (X = (0, i.jsx)(gk, {
              icon: gt.RefreshIcon,
              label: ej.intl.string(eb.default.FZIHQN),
              disabled: T,
              onClick: L,
          }));
    let Y = I(D),
        Z = I(F),
        J = null != E || null != X || U;
    return (0, i.jsxs)("div", {
        className: gw.M0,
        children: [
            (0, i.jsx)(td, {
                targets: _,
                activeTarget: g,
                projectName: f.name,
                onSelect: M,
                closableTarget: z ? p : null,
                onClose: v,
                panelId: N,
            }),
            (0, i.jsxs)("div", {
                className: gw.o1,
                children: [
                    null != H
                        ? (0, i.jsx)(ti.D, {
                              className: gw.ho,
                              onClick: () =>
                                  (function (e) {
                                      if ("app_channel" === e.type)
                                          return void (0, oZ.pX)(lm.BVt.CHANNEL(e.guildId, e.channelId));
                                      let t = y.default.getCurrentUser()?.id;
                                      null != t && (0, gu.openUserProfileModal)({ userId: t, appContext: lm.BRT.APP });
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
                              className: gw.Io,
                              children: [
                                  E,
                                  U
                                      ? (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(gk, {
                                                    icon: $ ? gn.ScreenIcon : gl.MobilePhoneIcon,
                                                    label: Y,
                                                    disabled: S,
                                                    onClick: O,
                                                }),
                                                $
                                                    ? (0, i.jsx)(tz.Ay.Icon, {
                                                          icon: gr.RotateIcon,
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
                                      ? (0, i.jsx)(gk, {
                                            icon: V.muted ? gi.VoiceXIcon : te.VoiceNormalIcon,
                                            label: V.label,
                                            onClick: V.toggle,
                                        })
                                      : null,
                                  U
                                      ? (0, i.jsx)(gy, {
                                            projectId: f.id,
                                            previewPaused: j,
                                            pauseDisabled: !j && C,
                                            onTogglePreviewPaused: w,
                                            drawing: W,
                                            fullscreenFrame: j ? null : P,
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
var gC = n(845079),
    gS = n(631417);
function gI(e) {
    let { title: t, actions: n, breadcrumb: l, project: r, onOpenProjectSettings: a, draft: s = !1 } = e,
        u = ej.intl.string(eb.default.FzfmQ8);
    return (0, i.jsx)(j.A, {
        hideSearch: !0,
        toolbar: n,
        className: gS.wx,
        "aria-label": t,
        children: (0, i.jsxs)("div", {
            className: gS.QF,
            children: [
                null == r
                    ? (0, i.jsx)(sZ.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: ne.A.colors.ICON_STRONG,
                          className: gS.Kk,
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
                          children: (0, i.jsx)(ti.D, {
                              className: gS.FF,
                              onClick: a,
                              "aria-label": u,
                              children: (0, i.jsx)(gC.A, { project: r, size: "title" }),
                          }),
                      })
                    : null,
                (0, i.jsx)(j.A.Title, { className: gS.Qw, wrapperClassName: gS.DD, children: t }),
                s
                    ? (0, i.jsxs)(x.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: gS.qY,
                          children: [
                              (0, i.jsx)(lC.PencilIcon, {
                                  size: "xxs",
                                  color: ne.A.colors.ICON_SUBTLE,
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
var gN = n(606128),
    gE = n(323140);
function g_(e) {
    let t,
        l,
        r,
        { project: s, projectsLoaded: u, onBack: v, guildId: k } = e,
        A = a.useContext(eL.A),
        [C] = a.useState(() => (null != A ? eD.A.getProjectView(A) : null)),
        [S, I] = a.useState(C?.chatOpen ?? !0),
        [N, E] = a.useState(C?.debugOpen ?? !1);
    a.useEffect(() => {
        null != A && (0, e$.g7)(A, { chatOpen: S, debugOpen: N });
    }, [A, S, N]);
    let _ = a.useCallback(
            (e) => {
                null != A && (0, e$.g7)(A, { previewSelection: e });
            },
            [A],
        ),
        M = (0, eC.Qy)(),
        P = (0, eI.f)("ConjureSelectedProjectScreen"),
        R = a.useCallback(() => I(!0), []),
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
                                (0, eP.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (a &&
                                                    c() &&
                                                    (0, ep.P0)({
                                                        text: ej.intl.formatToPlainString(eb.default.Z4n6LX, {
                                                            title: (0, eM.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eR.c)(o, r);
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
        F = (0, eT.bP)(),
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
                    [tg.Ay, th.A],
                    () => (null == l ? null : (tg.Ay.getIntegrationStatus(l) ?? th.A.getIntegrationStatus(l))),
                    [l],
                ),
                u = e?.preview_application_id ?? null,
                { isLoading: o } = (0, e0.YY)(u ?? void 0),
                d = null != l && t !== l,
                f = s?.preview_ready === !0,
                m = s?.has_activity === !0,
                h = s?.bot_permissions_changed === !0,
                g = (0, eW.Qg)({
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
                            await (0, e0.TA)(e);
                        } catch {}
                    })(u);
            }, [h, d, g, u]);
            let p = a.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tm.CG)(l)?.catch(() => (0, tm.U1)(l, e.signal)) ?? (0, tm.U1)(l, e.signal));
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
            (0, c.bG)([tI.A], () => (null == O ? void 0 : tI.A.getPublishStatus(O)?.previewAppChannels), [O]) ??
            U?.preview_app_channels,
        X = (0, c.bG)([tI.A], () => (null == O ? void 0 : tI.A.getPublishStatus(O)?.views?.views), [O]),
        Y = (0, c.bG)([tI.A], () => (null == O ? null : (tI.A.getPublishStatus(O)?.publishState ?? null)), [O]),
        Z = (0, c.bG)(
            [ey.Ay],
            () => {
                if (null == O) return !1;
                let e = ey.Ay.getConnState(O);
                return "failed" === e || "closed" === e;
            },
            [O],
        ),
        J = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id),
        Q = (0, c.bG)([ey.Ay], () => null != O && ey.Ay.isAccessRefused(O, J), [O, J]),
        {
            availability: ee,
            activeMode: et,
            setMode: en,
            frameSurface: es,
            frameSurfaceOptions: eu,
            setFrameSurface: ef,
            appChannel: em,
            setAppChannel: ew,
            view: ek,
            setView: eG,
            frameLaunchParams: eU,
            widgetApplicationId: ez,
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
                    previewAppChannels: f = e7,
                    previewViews: m = e6,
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
                N = (0, c.bG)([e3.default], () => e3.default.getId()),
                { applicationWidgetConfig: E } = (0, eQ.A)(N, I ?? void 0),
                _ = E?.surfaces,
                M = (0, eW.yZ)({
                    widgetTop: _?.[eJ.m.WIDGET_TOP] != null,
                    widgetBottom: _?.[eJ.m.WIDGET_BOTTOM] != null,
                    miniProfile: _?.[eJ.m.MINI_PROFILE] != null,
                }),
                P = null != I && (o ? M.hasMainCard : M.hasAny),
                { data: R } = (0, e0.YY)(n ?? void 0),
                T = null != n && R?.bot?.id != null,
                { data: L, isLoading: $ } = (0, e0.YY)(t ?? void 0),
                D = l || (0, e2.X)(L),
                O = null != t && $ && null == L,
                q = (0, eW.P5)(r, {
                    legacy: { hasFrame: D, hasProfileWidget: P, hasBotDm: T },
                    widgetResolvable: null != I,
                    botDmResolvable: T,
                }),
                F = m.length > 0,
                G = (0, eW.Xm)({
                    installScope: i,
                    ...q,
                    hasFrame: q.hasFrame || F,
                    hasOverlay: d,
                    ownerAuthorizationRevoked: s,
                    testAppAuthorizationMissing: u,
                }),
                U = a.useMemo(() => (0, e4.ku)(r, m), [r, m]),
                {
                    frameSurface: z,
                    view: B,
                    appChannel: K,
                } = (0, e4.hv)({ frameSurface: v, appChannel: j, view: w }, U, f, m),
                W = B?.id ?? K,
                H = a.useMemo(() => (null == W ? void 0 : { customId: W }), [W]);
            return (
                a.useEffect(() => {
                    null != t && (0, e5.sY)(t, z, W);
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
                        n = U.map(e4.BR),
                        l = !F && (0 === e.length || U.includes(eH.U.MAIN));
                    for (let r of (0, e5.Mm)(t)) {
                        let t = (0, e5._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === eH.U.APP_CHANNEL ? l : !F) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e1.r)(r.id);
                    }
                }, [t, F, m, f, U]),
                {
                    availability: G,
                    isResolving: O,
                    activeMode: O ? null : (0, eW.Qs)(p, G),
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
            supportsOverlay: s?.preview_supported_surfaces?.includes(eF.q7.OVERLAY) === !0,
            previewAppChannels: V,
            previewViews: X,
            initialSelection: C?.previewSelection,
            onSelectionChange: _,
        }),
        eV = eB(s);
    ((0, eK.x)(O, (e) => {
        ee.modes.includes(e) && en(e);
    }),
        eA(O, () => {
            (I(!0), E(!0));
        }));
    let eX = ee.modes.includes("frame"),
        eY = (0, c.bG)([eq.A], () => eq.A.isPaused(O), [O]),
        eZ = (function (e) {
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
                                          surface: eH.U.APP_CHANNEL,
                                          view: { id: t.id, name: t.name },
                                      }))
                                    : "frame" === e
                                      ? t.flatMap((t) =>
                                            t === eH.U.APP_CHANNEL && n.length > 1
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
                x = (0, c.bG)([tv.A], () => tv.A.isBuilderPreviewMobile()),
                v = ej.intl.string(x ? eb.default.tKGF0Q : eb.default.peqEOY),
                b = a.useCallback(() => (0, eO.GG)(!x), [x]),
                j = (0, c.bG)([tv.A], () => tv.A.isBuilderPreviewLandscape()),
                y = ej.intl.string(j ? eb.default.tunI2l : eb.default.DoNdjA),
                w = a.useCallback(() => (0, eO.Lw)(!j), [j]),
                k = (0, e5.jS)(t),
                A = o?.customId,
                C = a.useMemo(() => (0, e5.Op)(k, r, A), [k, r, A]),
                S = a.useMemo(
                    () =>
                        g.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, e5.Op)(k, e.surface, t)];
                        }),
                    [g, k, A],
                ),
                I = (0, tx.A)(t?.preview_application_id ?? null, C),
                N = (0, tx.A)(t?.preview_application_id ?? null, tb.ZN),
                E = "overlay" === l ? N : I,
                _ = (0, tb.x1)(E) && E.data.proxyTicketRefreshing,
                M = a.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, e5.Mm)(E.applicationId))
                            (0, tb.x1)(e) && !e.data.proxyTicketRefreshing && tp.A.refreshProxyTicket(e.id);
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
            frameLaunchParams: eU,
            setMode: en,
            setFrameSurface: ef,
            setAppChannel: ew,
            setView: eG,
        }),
        { previewSurface: e8, backgroundPreviewSurfaces: e9, previewFrame: te } = eZ,
        tt = (0, b.A)(te),
        tn = eX && !eY,
        tl = eh(O),
        tr = tt.isPoppedOut ? eb.default.pmkK8i : eY ? eb.default.Yet11p : null,
        ti = null != tr;
    function ta(e) {
        return null == tr ? e : ej.intl.formatToPlainString(tr, { label: e });
    }
    let ts = a.useCallback(() => I(!1), []),
        {
            designFeedbackActive: to,
            designFeedbackToggleRef: tc,
            agentDrivingPreview: td,
            designFeedbackLabel: tk,
            handleToggleDesignFeedback: tA,
        } = (function (e, t, n) {
            let { active: l } = z(e);
            a.useEffect(() => {
                null != e && l && !t && q(e);
            }, [e, l, t]);
            let r = a.useRef(null),
                i = (0, eS.Zv)(e),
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
        })(O, tn && (!tt.isPoppedOut || tl), T),
        [t_] = a.useState(() => w.isPlatformEmbedded && (0, tf.qM)());
    a.useEffect(() => {
        null != O && tl && !tn && ec(O);
    }, [O, tl, tn]);
    let tq = a.useCallback(() => {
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
        tG = a.useCallback(() => {
            null != O && eo(O);
        }, [O]),
        tU =
            ti && !tl
                ? ta(ej.intl.string(eb.default["XWU+XF"]))
                : ej.intl.string(tl ? eb.default.tuQ5f3 : td ? eb.default.agwlrD : eb.default["XWU+XF"]),
        tz = ti ? ta(ej.intl.string(eb.default["cl/Jyl"])) : tk,
        tB = a.useCallback(() => {
            E((e) => !e && (I(!0), !0));
        }, []),
        tK = a.useCallback(() => E(!1), []),
        tW = a.useCallback(() => {
            null != O && (0, eO._j)(O);
        }, [O]),
        tH = a.useCallback(() => {
            null != O && (eY ? (0, eO._j)(O) : (0, eO.di)(O, te?.id));
        }, [O, eY, te?.id]),
        tV = a.useCallback(() => {
            var e, t;
            (null != s && ((e = s.id), (t = te?.id), (0, ey.Bn)(e), (0, e1.r)(t), (0, eO.rO)(e)), v());
        }, [s, te?.id, v]),
        tX =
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
                                  R();
                                  try {
                                      await (0, ex.Hj)(t, e, ej.intl.string(eb.default.Owerd3));
                                  } catch {
                                      (0, ep.P0)({ text: ej.intl.string(eb.default["Q+l4Hv"]), variant: "critical" });
                                  }
                              },
                          });
                },
                [s, R],
            )),
            { onExport: t, onImport: (r = (0, ex.yN)(l)).open, importInput: r.input }),
        tY = a.useCallback(async () => {
            null != O && (await (0, tj.vL)(O, k));
        }, [k, O]),
        tZ = (function (e, t) {
            let n = (0, c.bG)([ty.A], () => (null == e ? null : ty.A.getPrompt(e)), [e]),
                [l, r] = a.useState(!1),
                i = n?.id ?? null,
                s = a.useCallback(async () => {
                    if (null != e && null != i) {
                        r(!0);
                        try {
                            await (0, tj.vL)(e, t);
                        } finally {
                            r(!1);
                        }
                        (0, tw.aS)(e) && (0, tw.xy)(e, i, "added");
                    }
                }, [i, t, e]),
                u = a.useCallback(() => {
                    null != e && null != i && (0, tw.xy)(e, i, "skipped");
                }, [i, e]);
            return a.useMemo(
                () => (null == n ? null : { prompt: n, adding: l, onAddBot: s, onDismiss: u }),
                [n, l, s, u],
            );
        })(O, k),
        tJ = (tZ?.adding ?? !1) || B,
        tQ = (0, eW.aN)(et, {
            installScope: s?.install_scope ?? null,
            previewReady: W,
            integrationInstalled: U?.integration_installed ?? null,
        })
            ? { type: "bot_install", onAddBot: tZ?.onAddBot ?? tY, loading: tJ }
            : K && null == U
              ? { type: "checking" }
              : void 0,
        t0 =
            null == tZ
                ? null
                : (0, i.jsx)(tC, {
                      reason: tZ.prompt.reason,
                      loading: tJ,
                      onAddBot: tZ.onAddBot,
                      onDismiss: tZ.onDismiss,
                  }),
        t1 = (0, c.bG)([tg.Ay], () => null != O && tg.Ay.isProjectDeleting(O), [O]);
    a.useEffect(() => {
        ((null == s && u) || t1) && v();
    }, [s, u, t1, v]);
    let {
            publishOptions: t2,
            publish: t3,
            state: t4,
            variant: t5,
            text: t7,
            hint: t6,
            pendingChanges: t8,
        } = (0, t$.A)(O, k, K || B),
        t9 = (0, tE.A)(O, t3, t2),
        ne = (0, tS.UC)(O),
        nt = tM(s),
        nn = a.useCallback(() => {
            null != s && (0, tD.A)(s, k);
        }, [s, k]),
        nl = "frame" === et && !eY && (0, tb.x1)(te) && (tt.isPoppedOut || tt.canPopout),
        nr = a.useCallback(() => {
            if (null != s) {
                var e;
                ((e = {
                    projectId: s.id,
                    restoreDisabled: L?.status === "restoring",
                    onRestoreVersion: (e, t) => $(e, t, !0),
                }),
                    (0, e_.mM)(async () => {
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
    (0, eE.z)(O, nr);
    let ni = null == s || Q ? void 0 : () => (0, tO.A)(s.id, { guildId: k, isPreview: !0, publishOptions: t2 }),
        na = ee.modes.includes("widget") && "available" === ee.profileState ? ez : null,
        ns =
            null == t3 || null == s
                ? null
                : (0, i.jsx)("div", {
                      className: gE.As,
                      onMouseDown:
                          null == O || t3.disabled
                              ? void 0
                              : (e) => {
                                    0 === e.button && (0, tN.dx)(O);
                                },
                      onContextMenu:
                          null == ne
                              ? void 0
                              : (e) => {
                                    (0, tT.jA)(e, () =>
                                        (0, i.jsx)(tP.W, {
                                            "data-menu-migrated": !0,
                                            navId: `conjure-publish-actions-${s.id}`,
                                            "aria-label": ej.intl.string(ej.t.ogxXGq),
                                            onClose: tT.Z_,
                                            onSelect: tT.Z_,
                                            children: (0, i.jsx)(tR.Dr, {
                                                id: "unpublish-from-server",
                                                label: ej.intl.string(eb.default.mS61Dm),
                                                color: "danger",
                                                action: () => (0, tL.A)({ project: s, target: ne, action: "remove" }),
                                            }),
                                        }),
                                    );
                                },
                      children: (0, i.jsx)(d.m, {
                          text: t6,
                          children: (0, i.jsx)(f.$, {
                              size: "sm",
                              variant: t5,
                              icon: "publishing" === t4 ? gM : void 0,
                              text: t7,
                              onClick: () => t9("header"),
                          }),
                      }),
                  }),
        nu = ej.intl.string(eb.default.FzfmQ8),
        no = ej.intl.string(eb.default.xjJAQm),
        nc = (0, i.jsx)(gI, {
            title: s?.name ?? ej.intl.string(eb.default.G1WwgK),
            project: s,
            onOpenProjectSettings: ni,
            draft: t8,
            actions:
                null == s
                    ? null
                    : (0, i.jsxs)("div", {
                          className: gE.FO,
                          children: [
                              null != ni
                                  ? (0, i.jsx)(j.A.Icon, {
                                        icon: m.SettingsIcon,
                                        tooltip: nu,
                                        "aria-label": nu,
                                        onClick: ni,
                                    })
                                  : null,
                              (0, i.jsx)(ge, {
                                  projectId: s.id,
                                  projectName: s.name,
                                  guildId: k,
                                  isOwner: (0, tg.PV)(s),
                                  onExport: tX.onExport,
                                  onHistory: nr,
                                  onConnectTool: P ? () => (0, eN.A)(s.id) : void 0,
                                  onToggleDebug: M ? tB : void 0,
                                  debugOpen: N,
                                  onRemix: nt && (0, tg.H_)(s) ? nn : void 0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: gE.Cl,
                                  children: [(0, i.jsx)(tF, { projectId: s.id }), ns],
                              }),
                              S || Q
                                  ? null
                                  : (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("div", { className: gE.YJ, "aria-hidden": !0 }),
                                            (0, i.jsx)(j.A.Icon, {
                                                icon: h.PanelOpenIcon,
                                                tooltip: no,
                                                "aria-label": no,
                                                onClick: R,
                                            }),
                                        ],
                                    }),
                          ],
                      }),
        }),
        nd = a.useId(),
        nf = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != l
                    ? { mode: e, surface: eH.U.APP_CHANNEL, view: l }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        })(et, es, em, ek),
        nm = eX
            ? t_
                ? (0, i.jsx)(j.A.Icon, {
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tU,
                      "aria-label": tU,
                      role: "switch",
                      "aria-checked": tl,
                      selected: tl,
                      disabled: (ti || td) && !tl,
                      onClick: tl ? tG : tq,
                  })
                : (0, i.jsx)(j.A.Icon, {
                      ref: tc,
                      icon: g.ExperimentalDirectSelectIcon,
                      tooltip: tz,
                      "aria-label": tz,
                      role: "switch",
                      "aria-checked": to,
                      selected: to,
                      disabled: ti || td,
                      onClick: tA,
                  })
            : null,
        nh =
            null != s && (null == Y ? Z : "nothing_built" !== Y)
                ? (0, i.jsx)(gA, {
                      editToggle: nm,
                      project: s,
                      toolbar: eZ,
                      activeMode: et,
                      activeTarget: nf,
                      frameTarget: {
                          mode: "frame",
                          surface: es,
                          ...(null == em ? {} : { appChannel: em }),
                          ...(null == ek ? {} : { view: ek }),
                      },
                      onCloseApp: tV,
                      widgetRefreshApplicationId: na,
                      previewPaused: eY,
                      onTogglePreviewPaused: tH,
                      onTogglePopout: nl ? (tt.isPoppedOut ? tt.popIn : tt.popOut) : void 0,
                      poppedOut: tt.isPoppedOut,
                      agentDrivingPreview: td,
                      previewControlsBlocked: ti,
                      blockedPreviewControlLabel: ta,
                      previewPanelId: nd,
                  })
                : null;
    return (0, i.jsxs)("div", {
        className: o()(gE.nj, gN.T),
        children: [
            tX.importInput,
            (0, i.jsx)("main", {
                className: gE.JX,
                children: G
                    ? (0, i.jsx)("div", {
                          className: gE.j5,
                          children: (0, i.jsx)("div", {
                              className: gE.sD,
                              children: (0, i.jsx)(p.D, {
                                  variant: "heading-lg/semibold",
                                  children: ej.intl.string(eb.default.i7PaZ5),
                              }),
                          }),
                      })
                    : null == s
                      ? (0, i.jsxs)("div", {
                            className: gE.j5,
                            children: [
                                nc,
                                (0, i.jsxs)("div", {
                                    className: gE.sD,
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
                                            onClick: () => (0, tm.listProjects)(k),
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : Q
                        ? (0, i.jsxs)("div", {
                              className: gE.j5,
                              children: [
                                  nc,
                                  (0, i.jsx)("div", {
                                      className: gE.sD,
                                      children: (0, i.jsx)(p.D, {
                                          variant: "heading-lg/semibold",
                                          children: ej.intl.string(eb.default.Y2sGrh),
                                      }),
                                  }),
                              ],
                          })
                        : (0, i.jsx)(tj.bI.Provider, {
                              value: t2,
                              children: (0, i.jsx)(
                                  hZ,
                                  {
                                      projectId: s.id,
                                      designFeedbackToggleRef: tc,
                                      applicationId: s.preview_application_id,
                                      previewApplicationId: s.preview_application_id,
                                      surface: e8,
                                      frameLaunchParams: eU,
                                      backgroundPreviewSurfaces: e9,
                                      header: nc,
                                      controlBar: nh,
                                      previewPanelId: null == nh ? void 0 : nd,
                                      previewPanelLabelledBy: null == nh || null == nf ? void 0 : tu(nd, nf),
                                      chatOpen: S,
                                      onCloseChat: ts,
                                      debugOpen: M && N,
                                      onCloseDebug: tK,
                                      onRestoreVersion: $,
                                      onImportProject: (0, tg.PV)(s) ? tX.onImport : void 0,
                                      restoreState: L,
                                      previewReady: W,
                                      previewGate: tQ,
                                      previewBanner: t0,
                                      availability: ee,
                                      activeMode: et,
                                      widgetApplicationId: ez,
                                      overlayWidgetSize: eV,
                                      previewPaused: eY,
                                      onResumePreview: tW,
                                  },
                                  s.id,
                              ),
                          }),
            }),
        ],
    });
}
function gM() {
    return (0, i.jsx)(v.y, { type: v.t.SPINNING_CIRCLE_SIMPLE, className: gE.Hv, itemClassName: gE.C5 });
}
