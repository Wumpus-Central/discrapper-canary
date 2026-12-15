var r = n(477900),
    s = n(582128),
    i = n(855986),
    t = n(97808),
    a = n(778712),
    o = n(834730),
    u = n(939249),
    d = n(463930),
    c = n(967144),
    p = n(342296),
    A = n(696451),
    v = n(427262),
    m = n(258576),
    h = n(146587),
    x = n(41799);
n.d(
    e,
    {},
    {
        A: function (l) {
            let { creator: e, guildId: n } = l,
                I = s.useRef(null),
                f = e?.id,
                j = (0, i.bG)([A.Ay], () => (null != n && null != f ? A.Ay.getMember(n, f) : null), [n, f]),
                g = (0, c.gn)(n ?? void 0, f, j?.colorStrings ?? null);
            return null == e
                ? null
                : (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(t.eu, { src: e.getAvatarURL(n, 48), size: a._3.SIZE_24, "aria-hidden": !0 }),
                          (0, r.jsxs)("div", {
                              className: x.Gr,
                              children: [
                                  (0, r.jsx)(o.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: h.intl.string(m.default.RfW4Z7),
                                  }),
                                  (0, r.jsx)(o.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, r.jsx)(p.A, {
                                          targetElementRef: I,
                                          user: e,
                                          guildId: n ?? void 0,
                                          roleId: j?.colorRoleId,
                                          clickTrap: !0,
                                          children: (l) =>
                                              (0, r.jsx)(u.D, {
                                                  ...l,
                                                  innerRef: I,
                                                  tag: "span",
                                                  className: x.Sq,
                                                  children: (0, r.jsx)(d.g, {
                                                      name: j?.nick ?? (0, v.mG)(e),
                                                      colorString: j?.colorString ?? null,
                                                      colorStrings: g,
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
