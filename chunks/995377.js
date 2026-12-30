var t = n(477900),
    r = n(582128),
    i = n(855986),
    a = n(463930),
    s = n(834730),
    u = n(939249),
    d = n(97808),
    o = n(778712),
    c = n(609425),
    m = n(73392),
    f = n(967144),
    x = n(342296),
    p = n(696451),
    j = n(427262),
    g = n(866040),
    h = n(215380),
    A = n(146587),
    v = n(719083);
function b(e) {
    let { user: l, guildId: n, leading: d, nameColor: o = "text-default", onClick: g, disableClick: h = !1 } = e,
        A = r.useRef(null),
        b = (0, i.bG)([p.Ay], () => (null != n ? p.Ay.getMember(n, l.id) : null), [n, l.id]),
        C = (0, f.gn)(n ?? void 0, l.id, b?.colorStrings ?? null),
        S = (0, c.A)({ userId: l.id, guildId: n }),
        y = (0, m.a)({ displayNameStyles: S }),
        E = (0, t.jsx)(a.g, {
            name: b?.nick ?? (0, j.mG)(l),
            colorString: b?.colorString ?? null,
            colorStrings: C,
            displayNameStylesFont: y,
            nameTextClassName: v.ph,
            displayInline: !0,
        }),
        I =
            null != d
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("span", { className: v.OZ, children: d }),
                          (0, t.jsx)(s.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: o,
                              className: v.Po,
                              children: E,
                          }),
                      ],
                  })
                : E;
    if (h) return null != d ? (0, t.jsx)("span", { className: v.o6, children: I }) : E;
    let _ = null != d ? v.mp : v.Sq;
    return null != g
        ? (0, t.jsx)(u.D, { tag: "span", className: _, onClick: g, children: I })
        : (0, t.jsx)(x.A, {
              targetElementRef: A,
              user: l,
              guildId: n ?? void 0,
              roleId: b?.colorRoleId,
              clickTrap: !0,
              children: (e) => (0, t.jsx)(u.D, { ...e, innerRef: A, tag: "span", className: _, children: I }),
          });
}
let C = r.memo(function (e) {
    let {
        creator: l,
        guildId: n,
        introGuildId: r = n,
        color: i = "text-subtle",
        nameColor: a = "text-default",
        onOpenCreatorProfile: u,
        disableProfileClick: c = !1,
        onBeforeOpenConjure: m,
        showFallback: f = !1,
    } = e;
    return null == l
        ? f
            ? (0, t.jsx)("div", {
                  className: v.nM,
                  children: (0, t.jsx)(s.E, {
                      variant: "body-xs/normal",
                      color: i,
                      lineClamp: 1,
                      children: (0, t.jsx)(g.A, {
                          guildId: r,
                          onBeforeOpenConjure: m,
                          children: A.intl.string(h.default.BUJbp3),
                      }),
                  }),
              })
            : null
        : (0, t.jsxs)("div", {
              className: v.nM,
              children: [
                  (0, t.jsx)(s.E, {
                      variant: "body-xs/normal",
                      color: i,
                      className: v.Pf,
                      children: (0, t.jsx)(g.A, {
                          guildId: r,
                          onBeforeOpenConjure: m,
                          children: A.intl.string(h.default.RfW4Z7),
                      }),
                  }),
                  (0, t.jsx)(b, {
                      user: l,
                      guildId: n,
                      nameColor: a,
                      leading: (0, t.jsx)(d.eu, { src: l.getAvatarURL(n, 32), size: o._3.SIZE_16, "aria-hidden": !0 }),
                      onClick: u,
                      disableClick: c,
                  }),
              ],
          });
});
n.d(
    l,
    {},
    {
        A8: b,
        Ay: C,
        hx: function (e) {
            let { originalCreator: l, guildId: n, onOpenCreatorProfile: r, disableProfileClick: i = !1 } = e;
            return (0, t.jsxs)("div", {
                className: v.Ye,
                children: [
                    (0, t.jsx)(d.eu, { src: l.getAvatarURL(n, 32), size: o._3.SIZE_16, "aria-hidden": !0 }),
                    (0, t.jsx)(s.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: A.intl.format(h.default.Lx1r08, {
                            name: (0, t.jsx)(
                                s.E,
                                {
                                    tag: "span",
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    children: (0, t.jsx)(b, { user: l, guildId: n, onClick: r, disableClick: i }),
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
