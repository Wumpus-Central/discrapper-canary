var a = s(477900);
s(582128);
var t = s(503698),
    l = s.n(t),
    c = s(633018),
    n = s(406810),
    o = s(73510),
    r = s(374248);
s.d(
    i,
    {},
    {
        A: function (e) {
            let {
                    section: i,
                    className: s,
                    width: t,
                    height: u,
                    padding: d,
                    isSelected: h,
                    selectable: p = !1,
                    ...b
                } = e,
                k = (function (e) {
                    switch (e.id) {
                        case o.Ik.BUILT_IN:
                            return c.SlashBoxIcon;
                        case o.Ik.FRECENCY:
                            return n.ClockIcon;
                        default:
                            return;
                    }
                })(i);
            return (0, a.jsx)("div", {
                className: l()(r.iE, s, { [r.rb]: p, [r.wH]: p && h }),
                style: { width: t, height: u, padding: d ?? 0 },
                children:
                    null != k
                        ? (0, a.jsx)(k, {
                              className: r.Kk,
                              color: "currentColor",
                              size: "custom",
                              width: t,
                              height: u,
                              ...b,
                          })
                        : null,
            });
        },
    },
);
