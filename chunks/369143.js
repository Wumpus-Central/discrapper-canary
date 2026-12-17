t.d(s, { A: () => f, L: () => x });
var n = t(477900),
    i = t(582128),
    a = t(503698),
    r = t.n(a),
    c = t(855986),
    l = t(62617);
function d(e) {
    let { alt: s, ariaLabel: t, ariaHidden: a, role: r, width: c, height: d, className: o, style: u } = e,
        h = i.useMemo(
            () => (0, l.H)({ width: c, height: d, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [c, d, u],
        );
    return (0, n.jsx)("img", {
        style: h,
        src: "https://cdn.discordapp.com/assets/content/5324ca0a8264aa1122411939df44225b50d340cec24eb1bde824e850cb32e379.svg",
        className: (0, l.Z)(o),
        alt: s,
        "aria-label": t,
        "aria-hidden": a,
        role: r ?? "img",
    });
}
var o = t(43990),
    u = t(780964),
    h = t(766075),
    p = t(351906),
    b = t(146587),
    m = t(659888);
function f(e) {
    let { className: s } = e;
    return (0, n.jsxs)("div", {
        className: r()(m.IG, s),
        children: [
            (0, n.jsx)(d, { alt: "", ariaHidden: !0 }),
            (0, n.jsx)("div", {
                className: m.Ac,
                children: (0, n.jsx)(o.$, {
                    text: b.intl.string(b.t.Br1ls3),
                    onClick: function () {
                        return (0, h.openUserSettings)(u.WebUserSettings.STREAMER_MODE_CATEGORY);
                    },
                }),
            }),
        ],
    });
}
function g() {
    return (0, n.jsx)(f, { className: m.ch });
}
function x() {
    return (0, c.bG)([p.A], () => (p.A.hidePersonalInformation ? g : null));
}
