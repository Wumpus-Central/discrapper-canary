e.d(n, { A: () => l });
var r = e(477900),
    t = e(97808),
    i = e(778712),
    s = e(834730),
    d = e(427262),
    m = e(215380),
    o = e(146587);
function l(a) {
    let { creator: n, guildId: e, color: l = "none", profileWidget: c = !1 } = a;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(t.eu, {
                src: n.getAvatarURL(e, (c ? 24 : 20) * 2),
                size: c ? i._3.SIZE_24 : i._3.SIZE_20,
                "aria-hidden": !0,
            }),
            (0, r.jsx)(s.E, {
                variant: "body-sm/normal",
                color: l,
                lineClamp: 1,
                children: c
                    ? o.intl.format(m.default.ThorDA, {
                          name: (0, r.jsx)(
                              s.E,
                              { tag: "span", variant: "body-sm/medium", color: l, children: (0, d.mG)(n) },
                              "name",
                          ),
                      })
                    : o.intl.format(m.default["6/x9LD"], { name: (0, d.mG)(n) }),
            }),
        ],
    });
}
