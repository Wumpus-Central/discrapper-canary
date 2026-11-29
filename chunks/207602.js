var t = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    u = n(855986),
    s = n(834730),
    c = n(237528),
    o = n(97808),
    d = n(778712),
    f = n(939249),
    g = n(463930),
    p = n(609425),
    y = n(73392),
    h = n(967144),
    m = n(342296),
    A = n(696451),
    v = n(427262),
    b = n(502472),
    j = n(104299),
    x = n(694185),
    I = n(258576),
    S = n(792996),
    _ = n(83246);
function k(l) {
    return l.getCoverImageURL(864) ?? null;
}
n.d(
    e,
    {},
    {
        HP: function (l) {
            let { project: e, guildId: n } = l,
                i = a.useRef(null),
                { creator: r } = (0, b.yv)(e),
                c = r?.id,
                j = (0, u.bG)([A.Ay], () => (null != n && null != c ? A.Ay.getMember(n, c) : null), [n, c]),
                x = (0, h.gn)(n ?? void 0, c, j?.colorStrings ?? null),
                k = (0, y.a)({ displayNameStyles: (0, p.A)({ userId: c, guildId: n }) });
            return null == r
                ? null
                : (0, t.jsxs)("div", {
                      className: _.xL,
                      children: [
                          (0, t.jsx)(o.eu, { src: r.getAvatarURL(n, 48), size: d._3.SIZE_24, "aria-hidden": !0 }),
                          (0, t.jsx)(s.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: S.intl.format(I.default.ThorDA, {
                                  name: (0, t.jsx)(m.A, {
                                      targetElementRef: i,
                                      user: r,
                                      guildId: n ?? void 0,
                                      roleId: j?.colorRoleId,
                                      clickTrap: !0,
                                      children: (l) =>
                                          (0, t.jsx)(f.D, {
                                              ...l,
                                              innerRef: i,
                                              tag: "span",
                                              className: _.Sq,
                                              children: (0, t.jsx)(g.g, {
                                                  name: j?.nick ?? (0, v.mG)(r),
                                                  colorString: j?.colorString ?? null,
                                                  colorStrings: x,
                                                  displayNameStylesFont: k,
                                                  nameTextClassName: _.ph,
                                                  displayInline: !0,
                                              }),
                                          }),
                                  }),
                              }),
                          }),
                      ],
                  });
        },
        PJ: function (l) {
            let { application: e, descriptionLineClamp: n } = l,
                a = e.getIconURL(72),
                i = e.description?.trim() ?? "";
            return (0, t.jsxs)("div", {
                className: _.D_,
                children: [
                    null != a
                        ? (0, t.jsx)("img", { alt: "", src: a, className: r()(_.Kk, _.Dp) })
                        : (0, t.jsx)(j.A, { applicationId: e.id, name: e.name, glyphSize: 20, className: _.Kk }),
                    (0, t.jsxs)("div", {
                        className: _.zH,
                        children: [
                            (0, t.jsx)(s.E, {
                                variant: "body-md/medium",
                                color: "text-strong",
                                lineClamp: 1,
                                children: e.name,
                            }),
                            i.length > 0
                                ? (0, t.jsx)(s.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      lineClamp: n,
                                      children: i,
                                  })
                                : null,
                        ],
                    }),
                ],
            });
        },
        go: function (l) {
            let { application: e, className: n } = l,
                a = k(e);
            return null == a ? null : (0, t.jsx)("img", { alt: "", src: a, className: r()(_.Iv, n) });
        },
        r8: function (l) {
            let { project: e } = l,
                n = (0, x.nX)(e.supported_surfaces ?? []);
            return 0 === n.length
                ? null
                : (0, t.jsx)("ul", {
                      className: _.XP,
                      "aria-label": S.intl.string(I.default["cF++B3"]),
                      children: n.map((l) => (0, t.jsx)("li", { children: (0, t.jsx)(c.v, { text: l }) }, l)),
                  });
        },
        zM: k,
    },
);
