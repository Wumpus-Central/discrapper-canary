e.d(t, { A: () => g, L: () => x });
var i = e(477900),
    n = e(582128),
    a = e(503698),
    r = e.n(a),
    c = e(855986),
    l = e(62617);
function d(s) {
    let { alt: t, ariaLabel: e, ariaHidden: a, role: r, width: c, height: d, className: o, style: u } = s,
        h = n.useMemo(
            () => (0, l.H)({ width: c, height: d, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [c, d, u],
        );
    return (0, i.jsx)("img", {
        style: h,
        src: "https://cdn.discordapp.com/assets/content/5324ca0a8264aa1122411939df44225b50d340cec24eb1bde824e850cb32e379.svg",
        className: (0, l.Z)(o),
        alt: t,
        "aria-label": e,
        "aria-hidden": a,
        role: r ?? "img",
    });
}
d.asset = { kind: "illustration", width: 288, height: 162 };
var o = e(43990),
    u = e(780964),
    h = e(766075),
    p = e(351906),
    b = e(146587),
    m = e(659888);
function g(s) {
    let { className: t } = s;
    return (0, i.jsxs)("div", {
        className: r()(m.IG, t),
        children: [
            (0, i.jsx)(d, { alt: "", ariaHidden: !0 }),
            (0, i.jsx)("div", {
                className: m.Ac,
                children: (0, i.jsx)(o.$, {
                    text: b.intl.string(b.t.Br1ls3),
                    onClick: function () {
                        return (0, h.openUserSettings)(u.WebUserSettings.STREAMER_MODE_CATEGORY);
                    },
                }),
            }),
        ],
    });
}
function f() {
    return (0, i.jsx)(g, { className: m.ch });
}
function x() {
    return (0, c.bG)([p.A], () => (p.A.hidePersonalInformation ? f : null));
}
