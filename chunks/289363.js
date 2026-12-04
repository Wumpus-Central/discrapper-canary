e.r(a);
var l = e(477900),
    i = e(582128),
    c = e(503698),
    r = e.n(c),
    d = e(855986),
    m = e(97808),
    n = e(778712),
    t = e(303136),
    u = e(769015),
    j = e(287809),
    x = e(486020),
    N = e(519993),
    v = e(268920),
    h = e(633217);
function f() {
    return (0, l.jsx)("div", {
        className: N.Vi,
        children: (0, l.jsx)(t.A, { src: h.A, fallbackImage: v.A, className: N.LG }),
    });
}
function p(s) {
    let { size: a } = s,
        e = r()(N.pw, N.J9, N.uq);
    return (0, l.jsxs)("div", {
        "aria-hidden": !0,
        className: r()(N.Y, { [N.j$]: "lg" === a }),
        children: [
            (0, l.jsx)("div", { className: r()(N.my, N.J9, N.Js) }),
            (0, l.jsxs)("div", {
                className: N.I5,
                children: [
                    (0, l.jsx)("div", { className: e }),
                    (0, l.jsx)("div", { className: e }),
                    (0, l.jsx)("div", { className: e }),
                ],
            }),
            (0, l.jsx)("div", { className: r()(N.my, N.J9, N.zw) }),
        ],
    });
}
let g = i.memo(function (s) {
    let { application: a, isIncentivizedAccountLinking: e, isLoading: i, size: c = "md" } = s,
        t = (0, d.bG)([j.default], () => j.default.getCurrentUser());
    if (i) return (0, l.jsx)(p, { size: c });
    if (null == a || null == t) return null;
    let v = x.Ay.getUserAvatarURL(t),
        h = r()(N.pw, { [N.yi]: e });
    return (0, l.jsxs)("div", {
        className: r()(N.Y, { [N.VT]: e, [N.j$]: "lg" === c }),
        children: [
            (0, l.jsx)(u.A, {
                className: N.my,
                game: a,
                size: "lg" === c ? u.M.XLARGE : u.M.MEDIUM,
                "aria-label": a.name,
            }),
            (0, l.jsxs)("div", {
                className: r()(N.I5, { [N.BE]: e }),
                children: [
                    (0, l.jsx)("div", { className: h }),
                    e ? (0, l.jsx)(f, {}) : (0, l.jsx)("div", { className: h }),
                    (0, l.jsx)("div", { className: h }),
                ],
            }),
            (0, l.jsx)(m.eu, {
                className: N.my,
                src: v,
                size: "lg" === c ? n._3.SIZE_96 : n._3.SIZE_48,
                "aria-label": t.username,
            }),
        ],
    });
});
e.d(a, {}, { default: g });
