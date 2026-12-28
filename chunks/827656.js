var t = n(477900),
    r = n(582128),
    o = n(855986),
    a = n(97808),
    i = n(778712),
    s = n(834730),
    u = n(939249),
    d = n(463930),
    c = n(609425),
    p = n(73392),
    v = n(967144),
    m = n(342296),
    g = n(696451),
    f = n(427262),
    h = n(215380),
    j = n(146587),
    x = n(41799);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { creator: l, guildId: n } = e,
                A = r.useRef(null),
                C = l?.id,
                _ = (0, o.bG)([g.Ay], () => (null != n && null != C ? g.Ay.getMember(n, C) : null), [n, C]),
                E = (0, v.gn)(n ?? void 0, C, _?.colorStrings ?? null),
                I = (0, c.A)({ userId: C, guildId: n }),
                b = (0, p.a)({ displayNameStyles: I });
            return null == l
                ? null
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(a.eu, { src: l.getAvatarURL(n, 48), size: i._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsxs)("div", {
                              className: x.Gr,
                              children: [
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: j.intl.string(h.default.RfW4Z7),
                                  }),
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, t.jsx)(m.A, {
                                          targetElementRef: A,
                                          user: l,
                                          guildId: n ?? void 0,
                                          roleId: _?.colorRoleId,
                                          clickTrap: !0,
                                          children: (e) =>
                                              (0, t.jsx)(u.D, {
                                                  ...e,
                                                  innerRef: A,
                                                  tag: "span",
                                                  className: x.Sq,
                                                  children: (0, t.jsx)(d.g, {
                                                      name: _?.nick ?? (0, f.mG)(l),
                                                      colorString: _?.colorString ?? null,
                                                      colorStrings: E,
                                                      displayNameStylesFont: b,
                                                      nameTextClassName: x.ph,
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
