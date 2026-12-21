var t = n(477900),
    r = n(582128),
    o = n(855986),
    a = n(97808),
    i = n(778712),
    s = n(834730),
    u = n(939249),
    d = n(463930),
    c = n(967144),
    p = n(342296),
    v = n(696451),
    m = n(427262),
    g = n(215380),
    f = n(146587),
    j = n(41799);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { creator: l, guildId: n } = e,
                x = r.useRef(null),
                h = l?.id,
                A = (0, o.bG)([v.Ay], () => (null != n && null != h ? v.Ay.getMember(n, h) : null), [n, h]),
                C = (0, c.gn)(n ?? void 0, h, A?.colorStrings ?? null);
            return null == l
                ? null
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(a.eu, { src: l.getAvatarURL(n, 48), size: i._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsxs)("div", {
                              className: j.Gr,
                              children: [
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: f.intl.string(g.default.RfW4Z7),
                                  }),
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, t.jsx)(p.A, {
                                          targetElementRef: x,
                                          user: l,
                                          guildId: n ?? void 0,
                                          roleId: A?.colorRoleId,
                                          clickTrap: !0,
                                          children: (e) =>
                                              (0, t.jsx)(u.D, {
                                                  ...e,
                                                  innerRef: x,
                                                  tag: "span",
                                                  className: j.Sq,
                                                  children: (0, t.jsx)(d.g, {
                                                      name: A?.nick ?? (0, m.mG)(l),
                                                      colorString: A?.colorString ?? null,
                                                      colorStrings: C,
                                                      nameTextClassName: j.ph,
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
