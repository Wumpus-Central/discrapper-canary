var l,
    s = a(477900);
a(582128);
var d = a(503698),
    n = a.n(d),
    c = a(607399),
    e = a(939249),
    o = a(285796),
    t = a(789645),
    h = a(834730),
    u = a(146587),
    p = a(563744),
    m = (((l = m || {}).DEFAULT = ""), (l.BOLD = "Bold"), (l.SOLID = "Solid"), l);
function C(i) {
    let { closeAction: r, variant: a = "", keybind: l, className: d } = i;
    return (0, s.jsxs)("div", {
        className: n()(p.kL, d),
        children: [
            (0, s.jsx)(e.D, {
                className: n()(p.b, { [p.EH]: "Bold" === a, [p.O3]: "Solid" === a }),
                onClick: r,
                "aria-label": u.intl.string(u.t.cpT0Cq),
                children:
                    "Solid" === a
                        ? (0, s.jsx)(o.CircleXIcon, { size: "md", color: "currentColor", "aria-hidden": !0 })
                        : (0, s.jsx)(t.XSmallIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
            }),
            c.Fr
                ? null
                : (0, s.jsx)(h.E, { variant: "body-xs/semibold", className: p.P, "aria-hidden": !0, children: l }),
        ],
    });
}
((C.Variants = m), a.d(r, {}, { A: C }));
