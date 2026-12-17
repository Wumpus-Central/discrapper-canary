var t = n(477900),
    r = n(582128),
    o = n(855986),
    i = n(97808),
    u = n(778712),
    a = n(834730),
    s = n(939249),
    d = n(463930),
    c = n(967144),
    p = n(342296),
    v = n(696451),
    m = n(427262),
    f = n(258576),
    g = n(146587),
    A = n(41799);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { creator: l, guildId: n } = e,
                h = r.useRef(null),
                j = l?.id,
                x = (0, o.bG)([v.Ay], () => (null != n && null != j ? v.Ay.getMember(n, j) : null), [n, j]),
                I = (0, c.gn)(n ?? void 0, j, x?.colorStrings ?? null);
            return null == l
                ? null
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(i.eu, { src: l.getAvatarURL(n, 48), size: u._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsxs)("div", {
                              className: A.Gr,
                              children: [
                                  (0, t.jsx)(a.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: g.intl.string(f.default.RfW4Z7),
                                  }),
                                  (0, t.jsx)(a.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, t.jsx)(p.A, {
                                          targetElementRef: h,
                                          user: l,
                                          guildId: n ?? void 0,
                                          roleId: x?.colorRoleId,
                                          clickTrap: !0,
                                          children: (e) =>
                                              (0, t.jsx)(s.D, {
                                                  ...e,
                                                  innerRef: h,
                                                  tag: "span",
                                                  className: A.Sq,
                                                  children: (0, t.jsx)(d.g, {
                                                      name: x?.nick ?? (0, m.mG)(l),
                                                      colorString: x?.colorString ?? null,
                                                      colorStrings: I,
                                                      nameTextClassName: A.ph,
                                                      displayInline: !0,
                                                  }),
                                              }),
                                      }),
                                  }),
                              ],
                          }),
                      ],
                  });
        },
    },
);
