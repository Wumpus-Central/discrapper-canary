var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(574381),
    l = n(116711),
    o = n(846066);
function d(e) {
    let { direction: t = "up" } = e;
    return (0, i.jsx)("svg", {
        width: "10",
        height: "10",
        xmlns: "http://www.w3.org/2000/svg",
        className: a()(o.bindArrow, o[t]),
        children: (0, i.jsx)("g", {
            fill: "#FFFFFF",
            children: (0, i.jsx)("polygon", {
                transform: "translate(5.025000, 5.000000) scale(1, -1) translate(-5.025000, -5.000000) ",
                points: "4.16666667 10 4.16666672 3.33333333 1.25 6.25 0.05 5 5.00000005 0 9.99999967 5 8.75 6.25 5.83333338 3.33333333 5.83333333 10",
            }),
        }),
    });
}
function u(e) {
    let { children: t, text: n, macText: r, label: a, macLabel: l } = e,
        d = (0, s.cX)() || (0, s.Sn)(),
        u = d && null != r ? o.systemFont : void 0,
        c = d && null != l ? l : a,
        _ = d && null != r ? r : (t ?? n);
    return (0, i.jsx)("span", {
        className: u,
        role: null != c ? "img" : void 0,
        "aria-label": c ?? void 0,
        children: _,
    });
}
n.d(
    t,
    {},
    {
        e: function (e) {
            let { shortcut: t, dim: n = !1, className: r, keyClassName: s } = e,
                { i18n: c } = (0, l.G9)(),
                _ = {
                    ctrl: () => (0, i.jsx)(u, { macText: "\u2303", text: "ctrl", label: c.KEY_CTRL_A11Y_LABEL }),
                    cmd: () => (0, i.jsx)(u, { macText: "\u2318", text: "cmd", label: c.KEY_CMD_A11Y_LABEL }),
                    mod: () =>
                        (0, i.jsx)(u, {
                            macText: "\u2318",
                            text: "ctrl",
                            label: c.KEY_CTRL_A11Y_LABEL,
                            macLabel: c.KEY_CMD_A11Y_LABEL,
                        }),
                    alt: () =>
                        (0, i.jsx)(u, {
                            macText: "\u2325",
                            text: "alt",
                            label: c.KEY_ALT_A11Y_LABEL,
                            macLabel: c.KEY_OPTION_A11Y_LABEL,
                        }),
                    shift: () => (0, i.jsx)(u, { macText: "\u21E7", text: c.KEY_SHIFT, label: c.KEY_SHIFT_A11Y_LABEL }),
                    up: () =>
                        (0, i.jsx)(u, {
                            label: c.KEY_UP_A11Y_LABEL,
                            macText: "\u25B2",
                            children: (0, i.jsx)(d, { direction: "up" }),
                        }),
                    down: () =>
                        (0, i.jsx)(u, {
                            label: c.KEY_DOWN_A11Y_LABEL,
                            macText: "\u25BC",
                            children: (0, i.jsx)(d, { direction: "down" }),
                        }),
                    left: () =>
                        (0, i.jsx)(u, {
                            label: c.KEY_LEFT_A11Y_LABEL,
                            macText: "\u25C0",
                            children: (0, i.jsx)(d, { direction: "left" }),
                        }),
                    right: () =>
                        (0, i.jsx)(u, {
                            label: c.KEY_RIGHT_A11Y_LABEL,
                            macText: "\u25B6",
                            children: (0, i.jsx)(d, { direction: "right" }),
                        }),
                    pageup: () => c.KEY_PAGEUP,
                    pagedown: () => c.KEY_PAGEDOWN,
                    "any-character": () => c.KEY_ANY,
                    plus: () => "+",
                    return: () =>
                        (0, i.jsx)(u, {
                            macText: "\u23CE",
                            text: c.KEY_ENTER,
                            label: c.KEY_ENTER_A11Y_LABEL,
                            macLabel: c.KEY_RETURN_A11Y_LABEL,
                        }),
                    enter: () =>
                        (0, i.jsx)(u, {
                            macText: "\u23CE",
                            text: c.KEY_ENTER,
                            label: c.KEY_ENTER_A11Y_LABEL,
                            macLabel: c.KEY_RETURN_A11Y_LABEL,
                        }),
                    escape: () => (0, i.jsx)(u, { text: c.KEY_ESCAPE, label: c.KEY_ESCAPE_A11Y_LABEL }),
                    esc: () => (0, i.jsx)(u, { text: c.KEY_ESCAPE, label: c.KEY_ESCAPE_A11Y_LABEL }),
                    backspace: () =>
                        (0, i.jsx)(u, {
                            macText: "\u232B",
                            text: c.KEY_BACKSPACE,
                            label: c.KEY_BACKSPACE_A11Y_LABEL,
                            macLabel: c.KEY_DELETE_A11Y_LABEL,
                        }),
                },
                E = Array.isArray(t) ? t : t.split("+");
            return (0, i.jsx)("div", {
                className: a()(o.combo, r, { [o.dim]: n }),
                children: E.map((e) => (null != _[e] ? _[e]() : e)).map((e, t) =>
                    (0, i.jsx)("span", { className: a()(o.key, s), children: e }, t),
                ),
            });
        },
    },
);
