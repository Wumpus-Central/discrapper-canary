var r = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    e = n(821609),
    a = n(438874),
    d = n(363487),
    u = n(439156),
    c = n(689906),
    o = n(224331),
    p = n(568065),
    x = n(912510),
    h = n(792996),
    j = n(191137);
function k(t) {
    let { className: i, guildId: n, powerup: l, onClick: a } = t,
        d = (0, c.A)(n, l);
    return (0, r.jsx)("div", {
        className: s()(j.FS, i),
        children: (0, r.jsx)(e.$, {
            variant: "primary",
            fullWidth: !0,
            text: h.intl.string(x.default.g5Ds69),
            onClick: (t) => {
                (a?.(t), d?.(t));
            },
        }),
    });
}
function f(t) {
    let { className: i, guildId: n, powerup: l, onClick: a } = t,
        d = (0, o.A)(n, l);
    return (0, r.jsx)("div", {
        className: s()(j.FS, i),
        children: (0, r.jsx)(e.$, {
            variant: "primary",
            fullWidth: !0,
            text: h.intl.string(h.t["0Q61kF"]),
            onClick: (t) => {
                (a?.(t), d?.());
            },
        }),
    });
}
function g(t) {
    let { className: i, guildId: n, powerup: l } = t,
        a = (0, o.A)(n, l);
    return (0, r.jsx)("div", {
        className: s()(j.kL, i),
        children: (0, r.jsx)("div", {
            className: j.FS,
            children: (0, r.jsx)(e.$, {
                variant: "primary",
                fullWidth: !0,
                text: l.type === p.o9.LEVEL ? h.intl.string(h.t["0Q61kF"]) : h.intl.string(h.t.Xa11Ep),
                onClick: a,
            }),
        }),
    });
}
function v(t) {
    let { className: i, guildId: n, powerup: l, onError: e } = t,
        { showToggleButton: d, isPowerupActive: c, showConfigureButton: o } = (0, a.A)(n, l);
    return (0, r.jsx)("div", {
        className: s()(j.kL, i),
        children: o
            ? (0, r.jsx)(k, { guildId: n, powerup: l })
            : c
              ? (0, r.jsx)(f, { guildId: n, powerup: l })
              : d
                ? (0, r.jsx)(u.A, { guildId: n, powerup: l, onError: e, grow: !0, compact: !1 })
                : null,
    });
}
n.d(
    i,
    {},
    {
        Ay: function (t) {
            let { ...i } = t;
            return (0, d.A)(i.guildId) ? (0, r.jsx)(v, { ...i }) : (0, r.jsx)(g, { ...i });
        },
        GU: k,
    },
);
