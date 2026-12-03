var r = a(477900);
a(582128);
var i = a(503698),
    n = a.n(i),
    s = a(885619);
function c(e) {
    let {
        ref: t,
        onMouseEnter: a,
        onMouseLeave: i,
        onFocus: c,
        onBlur: d,
        onContextMenu: l,
        "aria-label": o,
        "aria-pressed": u,
        "aria-disabled": h,
        "aria-describedby": f,
        "aria-busy": b,
        children: p,
        onClick: _,
        onPointerDown: m,
        onKeyDown: x,
        size: g,
        className: A,
    } = e;
    return (0, r.jsx)("button", {
        ref: t,
        onMouseEnter: a,
        onMouseLeave: i,
        onFocus: c,
        onBlur: d,
        onContextMenu: l,
        type: "button",
        className: n()(s.button, "custom" !== g && s[g], A),
        onClick: _,
        onPointerDown: m,
        onKeyDown: x,
        "aria-label": o,
        "aria-pressed": u,
        "aria-disabled": h,
        "aria-describedby": f,
        "aria-busy": b,
        children: p,
    });
}
a.d(
    t,
    {},
    {
        f: function (e) {
            let { className: t, ...a } = e;
            return (0, r.jsx)(c, { ...a, className: n()(s.shadow, t) });
        },
        l: c,
    },
);
