var t = n(477900),
    r = n(582128),
    o = n(855986),
    a = n(939249),
    i = n(463930),
    s = n(97808),
    u = n(778712),
    d = n(834730),
    c = n(609425),
    p = n(73392),
    v = n(967144),
    m = n(342296),
    g = n(696451),
    x = n(427262),
    f = n(215380),
    h = n(146587),
    j = n(41799);
function A(e) {
    let { user: l, guildId: n } = e,
        s = r.useRef(null),
        u = (0, o.bG)([g.Ay], () => (null != n ? g.Ay.getMember(n, l.id) : null), [n, l.id]),
        d = (0, v.gn)(n ?? void 0, l.id, u?.colorStrings ?? null),
        f = (0, c.A)({ userId: l.id, guildId: n }),
        h = (0, p.a)({ displayNameStyles: f });
    return (0, t.jsx)(m.A, {
        targetElementRef: s,
        user: l,
        guildId: n ?? void 0,
        roleId: u?.colorRoleId,
        clickTrap: !0,
        children: (e) =>
            (0, t.jsx)(a.D, {
                ...e,
                innerRef: s,
                tag: "span",
                className: j.Sq,
                children: (0, t.jsx)(i.g, {
                    name: u?.nick ?? (0, x.mG)(l),
                    colorString: u?.colorString ?? null,
                    colorStrings: d,
                    displayNameStylesFont: h,
                    nameTextClassName: j.ph,
                    displayInline: !0,
                }),
            }),
    });
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let { creator: l, isCopy: n = !1, guildId: r } = e;
            return null == l
                ? null
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(s.eu, { src: l.getAvatarURL(r, 48), size: u._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsxs)("div", {
                              className: j.Gr,
                              children: [
                                  (0, t.jsx)(d.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: h.intl.string(n ? f.default.ex1Y03 : f.default.RfW4Z7),
                                  }),
                                  (0, t.jsx)(d.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, t.jsx)(A, { user: l, guildId: r }),
                                  }),
                              ],
                          }),
                      ],
                  });
        },
        h: function (e) {
            let { originalCreator: l, guildId: n } = e;
            return (0, t.jsxs)("div", {
                className: j.Ye,
                children: [
                    (0, t.jsx)(s.eu, { src: l.getAvatarURL(n, 32), size: u._3.SIZE_16, "aria-hidden": !0 }),
                    (0, t.jsx)(d.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: h.intl.format(f.default.Lx1r08, {
                            name: (0, t.jsx)(
                                d.E,
                                {
                                    tag: "span",
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    children: (0, t.jsx)(A, { user: l, guildId: n }),
                                },
                                "name",
                            ),
                        }),
                    }),
                ],
            });
        },
    },
);
