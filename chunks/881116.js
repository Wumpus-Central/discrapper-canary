t.d(n, { A: () => c });
var i = t(477900),
    l = t(97808),
    r = t(778712),
    a = t(834730),
    o = t(427262),
    d = t(258576),
    u = t(792996);
function c(e) {
    let { creator: n, guildId: t, color: c = "none" } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(l.eu, { src: n.getAvatarURL(t, 40), size: r._3.SIZE_20, "aria-hidden": !0 }),
            (0, i.jsx)(a.E, {
                variant: "body-sm/normal",
                color: c,
                lineClamp: 1,
                children: u.intl.format(d.default["6/x9LD"], { name: (0, o.mG)(n) }),
            }),
        ],
    });
}
