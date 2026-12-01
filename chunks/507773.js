l.d(t, { default: () => v });
var e = l(477900);
l(582128);
var i = l(165862),
    a = l(477782),
    r = l(442433),
    u = l(793574),
    s = l(688810),
    o = l(964355),
    c = l(824744),
    d = l(796774),
    p = l(458976),
    b = l(792996),
    h = l(855986),
    x = l(727419),
    A = l(931991),
    f = l(71393),
    g = l(652215);
function j(n) {
    let { guildId: t, onSelect: l, onPickerClose: u, onInteraction: j } = n,
        v = (function (n, t) {
            let l = (0, h.bG)([f.A], () => (null != n ? f.A.getGuild(n) : null)),
                { canCreateExpressions: i, canManageAllExpressions: r } = (0, A.nr)(l);
            return null != n && i && r
                ? (0, e.jsx)(a.Dr, {
                      id: b.intl.string(b.t["154/bL"]),
                      label: b.intl.string(b.t["154/bL"]),
                      action: function () {
                          null != n && (x.A.open(n, g.BEX.SOUNDBOARD), t?.());
                      },
                  })
                : null;
        })(t, u),
        w = (function () {
            let n = (0, p.wH)(),
                { analyticsLocations: t } = (0, s.Ay)(),
                l = b.intl.string(b.t.wQKOBb);
            return (0, e.jsx)(a.aK, {
                id: "user-volume",
                "aria-haspopup": !0,
                label: l,
                control: (i, a) =>
                    (0, e.jsx)(o.i, {
                        ...i,
                        ref: a,
                        value: (0, c.M)(n),
                        maxValue: 100,
                        onChange: (n) => (0, d.iy)((0, c.w)(n), t),
                        "aria-label": l,
                    }),
            });
        })();
    return (0, e.jsx)(i.W, {
        "data-menu-migrated-auto": !0,
        navId: "user-context",
        onClose: r.Z_,
        "aria-label": b.intl.string(b.t.liqwPJ),
        onSelect: l,
        onInteraction: j,
        children: (0, e.jsxs)(a.rX, { children: [w, v] }),
    });
}
function v(n) {
    let { analyticsLocations: t } = (0, s.Ay)(n.sourceAnalyticsLocations, u.A.SOUNDBOARD_CONTEXT_MENU);
    return (0, e.jsx)(s.f5, { value: t, children: (0, e.jsx)(j, { ...n }) });
}
