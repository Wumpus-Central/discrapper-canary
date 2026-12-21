var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(646514),
    l = n(866665),
    o = n(403581),
    d = n(146587),
    c = n(192416);
let u = { inherit: "currentColor", strong: s.A.colors.ICON_STRONG };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { size: t, color: n, className: r, inline: _ = !1, disabled: E = !1 } = e,
                f = d.intl.string(d.t["5AFxuK"]),
                A = E ? s.A.colors.ICON_MUTED : u.inherit,
                h = null != n ? u[n] : A;
            return (0, i.jsx)(l.m, {
                text: f,
                shouldShow: !E,
                ariaHidden: !0,
                children: (0, i.jsx)(o.NitroWheelIcon, {
                    size: t,
                    color: h,
                    className: a()({ [c.m]: _ }, r),
                    "aria-label": f,
                }),
            });
        },
    },
);
