t.d(l, { A: () => v });
var n = t(477900),
    a = t(582128),
    i = t(323384),
    r = t(646514),
    s = t(834730),
    u = t(845079),
    o = t(762026),
    d = t(921853),
    c = t(320448),
    f = t(377626);
function m(e) {
    let { flow: l, play: t } = e;
    return (0, n.jsxs)("span", {
        className: f.M3,
        "aria-hidden": !0,
        children: [
            (0, n.jsx)("span", { className: f.n8 }),
            "gets" === l || "both" === l
                ? (0, n.jsx)("span", {
                      className: f.xk,
                      children: (0, n.jsx)(d.ChevronSmallLeftIcon, { size: "xxs", color: r.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === l || "both" === l
                ? (0, n.jsx)("span", {
                      className: f.WO,
                      children: (0, n.jsx)(c.ChevronSmallRightIcon, { size: "xxs", color: r.A.colors.ICON_MUTED }),
                  })
                : null,
            null != l ? (0, n.jsx)("span", { className: f.xA, "data-flow": l }, t) : null,
        ],
    });
}
var h = t(900276);
function p(e) {
    let { name: l, project: t } = e;
    return (0, n.jsxs)("div", {
        className: h.yA,
        children: [
            null != t
                ? (0, n.jsx)(u.A, { project: t, size: "header" })
                : (0, n.jsx)("div", {
                      className: h.Pz,
                      children: (0, n.jsx)(i.AppsIcon, { size: "xxs", color: r.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, n.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l }),
        ],
    });
}
function v(e) {
    let { caller: l, target: t, callerProject: i, targetProject: r, flow: s } = e,
        [u, d] = a.useState(0);
    return (0, n.jsxs)("div", {
        className: h.wx,
        role: "img",
        "aria-label": (0, o.XK)({ caller: l, target: t }, s),
        onMouseEnter: () => d((e) => e + 1),
        children: [
            (0, n.jsx)(p, { name: l, project: i }),
            (0, n.jsx)(m, { flow: s, play: u }),
            (0, n.jsx)(p, { name: t, project: r }),
        ],
    });
}
