var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(709066),
    l = n(705751),
    o = n(646810);
n.d(
    t,
    { v: () => l.nu },
    {
        A: function (e) {
            let {
                name: t,
                discriminator: n,
                invertBotTagColor: r,
                nameColor: l,
                className: d,
                botType: c,
                usernameClass: u,
                discriminatorClass: _,
                botClass: E,
                botVerified: A = !1,
                style: f,
                useRemSizes: h = !1,
                usernameIcon: I,
                guildTag: p,
            } = e;
            return (0, i.jsxs)("div", {
                className: a()(d, o.oM),
                style: f,
                children: [
                    (0, i.jsxs)("span", {
                        className: a()(o.Xh, u),
                        style: null != l ? { color: l } : void 0,
                        children: [I, t],
                    }),
                    p,
                    null != n ? (0, i.jsxs)("span", { className: _ ?? void 0, children: ["#", n] }) : null,
                    null != c
                        ? (0, i.jsx)(s.A, {
                              type: c,
                              invertColor: r,
                              className: a()(E, o.Od),
                              verified: A,
                              useRemSizes: h,
                          })
                        : null,
                ],
            });
        },
    },
);
