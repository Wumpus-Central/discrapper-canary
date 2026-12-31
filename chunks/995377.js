var t = n(477900),
    r = n(582128),
    s = n(855986),
    a = n(463930),
    u = n(834730),
    i = n(939249),
    o = n(97808),
    d = n(778712),
    c = n(609425),
    f = n(73392),
    p = n(967144),
    m = n(342296),
    x = n(696451),
    A = n(427262),
    g = n(866040),
    j = n(215380),
    h = n(146587),
    v = n(719083);
function _(e) {
    let { user: l, guildId: n, leading: o, nameColor: d = "text-default", onClick: g, disableClick: j = !1 } = e,
        h = r.useRef(null),
        _ = (0, s.bG)([x.Ay], () => (null != n ? x.Ay.getMember(n, l.id) : null), [n, l.id]),
        C = (0, p.gn)(n ?? void 0, l.id, _?.colorStrings ?? null),
        E = (0, c.A)({ userId: l.id, guildId: n }),
        I = (0, f.a)({ displayNameStyles: E }),
        b = (0, t.jsx)(a.g, {
            name: _?.nick ?? (0, A.mG)(l),
            colorString: _?.colorString ?? null,
            colorStrings: C,
            displayNameStylesFont: I,
            nameTextClassName: v.ph,
            displayInline: !0,
        }),
        S =
            null != o
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("span", { className: v.OZ, children: o }),
                          (0, t.jsx)(u.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: d,
                              className: v.Po,
                              children: b,
                          }),
                      ],
                  })
                : b;
    if (j) return null != o ? (0, t.jsx)("span", { className: v.o6, children: S }) : b;
    let y = null != o ? v.mp : v.Sq;
    return null != g
        ? (0, t.jsx)(i.D, { tag: "span", className: y, onClick: g, children: S })
        : (0, t.jsx)(m.A, {
              targetElementRef: h,
              user: l,
              guildId: n ?? void 0,
              roleId: _?.colorRoleId,
              clickTrap: !0,
              children: (e) => (0, t.jsx)(i.D, { ...e, innerRef: h, tag: "span", className: y, children: S }),
          });
}
let C = r.memo(function (e) {
    let {
        creator: l,
        guildId: n,
        introGuildId: r = n,
        surface: s,
        color: a = "text-subtle",
        nameColor: i = "text-default",
        onOpenCreatorProfile: c,
        disableProfileClick: f = !1,
        onBeforeOpenConjure: p,
        showFallback: m = !1,
    } = e;
    return null == l
        ? m
            ? (0, t.jsx)("div", {
                  className: v.nM,
                  children: (0, t.jsx)(u.E, {
                      variant: "body-xs/normal",
                      color: a,
                      lineClamp: 1,
                      children: (0, t.jsx)(g.A, {
                          guildId: r,
                          surface: s,
                          onBeforeOpenConjure: p,
                          children: h.intl.string(j.default.BUJbp3),
                      }),
                  }),
              })
            : null
        : (0, t.jsxs)("div", {
              className: v.nM,
              children: [
                  (0, t.jsx)(u.E, {
                      variant: "body-xs/normal",
                      color: a,
                      className: v.Pf,
                      children: (0, t.jsx)(g.A, {
                          guildId: r,
                          surface: s,
                          onBeforeOpenConjure: p,
                          children: h.intl.string(j.default.RfW4Z7),
                      }),
                  }),
                  (0, t.jsx)(_, {
                      user: l,
                      guildId: n,
                      nameColor: i,
                      leading: (0, t.jsx)(o.eu, { src: l.getAvatarURL(n, 32), size: d._3.SIZE_16, "aria-hidden": !0 }),
                      onClick: c,
                      disableClick: f,
                  }),
              ],
          });
});
n.d(
    l,
    {},
    {
        A8: _,
        Ay: C,
        hx: function (e) {
            let { originalCreator: l, guildId: n, onOpenCreatorProfile: r, disableProfileClick: s = !1 } = e;
            return (0, t.jsxs)("div", {
                className: v.Ye,
                children: [
                    (0, t.jsx)(o.eu, { src: l.getAvatarURL(n, 32), size: d._3.SIZE_16, "aria-hidden": !0 }),
                    (0, t.jsx)(u.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: h.intl.format(j.default.Lx1r08, {
                            name: (0, t.jsx)(
                                u.E,
                                {
                                    tag: "span",
                                    variant: "body-xs/medium",
                                    color: "text-default",
                                    children: (0, t.jsx)(_, { user: l, guildId: n, onClick: r, disableClick: s }),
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
