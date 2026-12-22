var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(866665),
    l = n(820081),
    o = n(646514),
    d = n(705751),
    u = n(146587),
    c = n(73638);
function _(e) {
    let {
            invertColor: t = !1,
            type: n = d.nu.BOT,
            className: r,
            verified: _,
            hideIcon: E = !1,
            useRemSizes: f = !1,
            children: A = [],
        } = e,
        h = null,
        I = u.intl.string(u.t.g76OcH),
        p = t ? c.i$ : c.GD;
    switch (n) {
        case d.nu.SYSTEM_DM:
        case d.nu.OFFICIAL:
            ((_ = !0), (I = u.intl.string(u.t["7s687k"])), (h = u.intl.string(u.t.lKQ7Wt)));
            break;
        case d.nu.SERVER:
            h = u.intl.string(u.t.PuJGuM);
            break;
        case d.nu.ORIGINAL_POSTER:
            h = u.intl.string(u.t.fyE8sH);
            break;
        case d.nu.STAFF_ONLY_DM:
            h = u.intl.string(u.t.oMx98L);
            break;
        case d.nu.NOT_STAFF_WARNING:
            ((h = u.intl.string(u.t.UWhXbK)), (p = c.Zi));
            break;
        case d.nu.BOT:
        default:
            h = u.intl.string(u.t["9RNkeF"]);
    }
    let m = n === d.nu.ORIGINAL_POSTER,
        g = null;
    _ &&
        (g = (0, i.jsx)(s.m, {
            text: I,
            align: "center",
            position: "top",
            children: (0, i.jsx)(l.CheckmarkSmallBoldIcon, { className: c.go, color: o.A.colors.WHITE }),
        }));
    let T = null;
    if (_) T = I;
    else if ("string" == typeof h)
        switch (n) {
            case d.nu.BOT:
                T = u.intl.string(u.t.qwJHjo);
                break;
            case d.nu.SERVER:
                T = u.intl.string(u.t["39trQT"]);
                break;
            default:
                T = h;
        }
    function S() {
        return (0, i.jsxs)("span", {
            role: "img",
            "aria-label": T ?? void 0,
            className: a()(r, p, f ? c.D0 : c.px, { [c.rV]: m }),
            children: [E ? null : g, A, (0, i.jsx)("span", { className: c.lc, children: h })],
        });
    }
    return n === d.nu.ORIGINAL_POSTER
        ? (0, i.jsx)(s.m, { text: u.intl.string(u.t.uN6Emt), position: "top", asContainer: !0, children: S() })
        : S();
}
((_.Types = d.nu), n.d(t, {}, { A: _ }));
