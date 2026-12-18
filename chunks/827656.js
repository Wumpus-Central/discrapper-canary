var t = n(477900),
    r = n(582128),
    o = n(855986),
    i = n(97808),
    a = n(778712),
    s = n(834730),
    u = n(939249),
    d = n(463930),
    c = n(967144),
    p = n(342296),
    v = n(696451),
    m = n(427262),
    g = n(258576),
    h = n(146587),
    f = n(41799);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { creator: l, guildId: n } = e,
                A = r.useRef(null),
                x = l?.id,
                j = (0, o.bG)([v.Ay], () => (null != n && null != x ? v.Ay.getMember(n, x) : null), [n, x]),
                I = (0, c.gn)(n ?? void 0, x, j?.colorStrings ?? null);
            return null == l
                ? null
                : (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)(i.eu, { src: l.getAvatarURL(n, 48), size: a._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsxs)("div", {
                              className: f.Gr,
                              children: [
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: h.intl.string(g.default.RfW4Z7),
                                  }),
                                  (0, t.jsx)(s.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, t.jsx)(p.A, {
                                          targetElementRef: A,
                                          user: l,
                                          guildId: n ?? void 0,
                                          roleId: j?.colorRoleId,
                                          clickTrap: !0,
                                          children: (e) =>
                                              (0, t.jsx)(u.D, {
                                                  ...e,
                                                  innerRef: A,
                                                  tag: "span",
                                                  className: f.Sq,
                                                  children: (0, t.jsx)(d.g, {
                                                      name: j?.nick ?? (0, m.mG)(l),
                                                      colorString: j?.colorString ?? null,
                                                      colorStrings: I,
                                                      nameTextClassName: f.ph,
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
