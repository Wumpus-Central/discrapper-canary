n.d(a, { A: () => u });
var t = n(477900),
    r = n(582128),
    i = n(97808),
    d = n(778712),
    l = n(834730),
    m = n(427262),
    o = n(215380),
    s = n(146587);
let u = r.memo(function (e) {
    let { creator: a, isCopy: n = !1, guildId: r, color: u = "none", profileWidget: c = !1 } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(i.eu, {
                src: a.getAvatarURL(r, (c ? 24 : 20) * 2),
                size: c ? d._3.SIZE_24 : d._3.SIZE_20,
                "aria-hidden": !0,
            }),
            (0, t.jsx)(l.E, {
                variant: "body-sm/normal",
                color: u,
                lineClamp: 1,
                children: c
                    ? s.intl.format(n ? o.default.O3UUmm : o.default.ThorDA, {
                          name: (0, t.jsx)(
                              l.E,
                              { tag: "span", variant: "body-sm/medium", color: u, children: (0, m.mG)(a) },
                              "name",
                          ),
                      })
                    : (function (e) {
                          let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                          return s.intl.format(a ? o.default["9TfXvk"] : o.default["6/x9LD"], { name: (0, m.mG)(e) });
                      })(a, n),
            }),
        ],
    });
});
