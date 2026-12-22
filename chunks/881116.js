n.d(e, { A: () => c });
var r = n(477900),
    t = n(582128),
    i = n(97808),
    s = n(778712),
    m = n(834730),
    d = n(427262),
    o = n(215380),
    l = n(146587);
let c = t.memo(function (a) {
    let { creator: e, guildId: n, color: t = "none", profileWidget: c = !1 } = a;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(i.eu, {
                src: e.getAvatarURL(n, (c ? 24 : 20) * 2),
                size: c ? s._3.SIZE_24 : s._3.SIZE_20,
                "aria-hidden": !0,
            }),
            (0, r.jsx)(m.E, {
                variant: "body-sm/normal",
                color: t,
                lineClamp: 1,
                children: c
                    ? l.intl.format(o.default.ThorDA, {
                          name: (0, r.jsx)(
                              m.E,
                              { tag: "span", variant: "body-sm/medium", color: t, children: (0, d.mG)(e) },
                              "name",
                          ),
                      })
                    : l.intl.format(o.default["6/x9LD"], { name: (0, d.mG)(e) }),
            }),
        ],
    });
});
