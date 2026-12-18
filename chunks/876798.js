var i = t(477900),
    n = t(582128),
    l = t(503698),
    s = t.n(l),
    c = t(559106),
    r = t(171891),
    o = t(65406),
    d = t(70074),
    u = t(671678);
let p = { default: d.mQ, critical: d.kD, "icon-only": d.e7, overlay: d.Lw };
t.d(
    e,
    {},
    {
        k: function (a) {
            let {
                    type: e = "button",
                    size: t = "md",
                    variant: l = "default",
                    icon: d,
                    selectedIcon: b,
                    iconOpticalOffsetMargin: h = 0,
                    focusProps: f,
                    pressed: m = !1,
                    "aria-label": k,
                    buttonRef: x,
                    disabled: j,
                    className: v,
                    style: y,
                    ...N
                } = a,
                g = n.useRef(null),
                w = x ?? g,
                C = (0, i.jsx)(r.a, {
                    icon: m && null != b ? b : d,
                    iconOpticalOffsetMargin: h,
                    iconPosition: "start",
                    size: t,
                    ref: w,
                    disabled: j,
                });
            return (0, i.jsx)(c.vN, {
                ...f,
                children: (0, i.jsx)("button", {
                    "data-mana-component": "toggle-icon-button",
                    type: e,
                    "aria-pressed": m,
                    className: s()(o.button, u.x, p[l], o[t]),
                    "aria-label": k,
                    disabled: j,
                    ref: w,
                    ...N,
                    children: (0, i.jsx)("div", { className: o.buttonChildrenWrapper, children: C }),
                }),
            });
        },
    },
);
