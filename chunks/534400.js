var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(834730),
    d = n(140735),
    c = n(939249),
    u = n(633861),
    _ = n(517905),
    E = n(287809),
    A = n(685073),
    f = n(743981),
    h = n(146587),
    I = n(484134),
    p = n(830840);
let m = r.memo(function (e) {
        let { src: t, className: n, size: a = f.Sl.SIZE_16 } = e,
            [l, o] = r.useState(!1);
        return null == t || l
            ? (0, i.jsx)("span", { className: s()(p.HH, n) })
            : (0, i.jsx)("img", {
                  src: t,
                  alt: "",
                  className: s()(p.qS, n),
                  width: a,
                  height: a,
                  onError: () => o(!0),
              });
    }),
    g = r.memo(function (e) {
        let { guildTag: t, className: n, textClassName: r, badgeClassName: a, ...l } = e;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("span", {
                    className: p.fl,
                    "aria-hidden": "true",
                    children: ["\xa0", h.intl.formatToPlainString(I.default["4cGHIl"], { tag: t }), ",\xa0"],
                }),
                (0, i.jsx)(T, {
                    guildTag: t,
                    className: s()(n, p.sM),
                    textClassName: s()(r, p.Lo),
                    badgeClassName: s()(a, p.VD),
                    ...l,
                }),
            ],
        });
    }),
    T = r.memo(function (e) {
        let {
                guildId: t,
                guildTag: n,
                guildBadge: r,
                className: a,
                textClassName: l,
                badgeClassName: u,
                onClick: _,
                onMouseDown: E,
                onMouseEnter: g,
                onKeyDown: T,
                "aria-controls": S,
                "aria-expanded": N,
                textVariant: C = "body-xs/semibold",
                textColor: O = "text-default",
                badgeSize: R = f.Sl.SIZE_14,
                inline: y = !0,
                innerRef: L,
            } = e,
            b = null != _,
            D = (0, i.jsxs)(o.E, {
                tag: "span",
                variant: C,
                lineClamp: 1,
                color: O,
                className: s()(p.Qq, l),
                children: [
                    null != r && "string" == typeof r
                        ? (0, i.jsx)(m, { src: (0, A.gC)(t, r, R), size: R, className: u }, (0, A.gC)(t, r, R) ?? t)
                        : r,
                    (0, i.jsx)(d.A, {
                        tag: "span",
                        children: h.intl.formatToPlainString(I.default["fw2p/x"], { tag: n }),
                    }),
                    (0, i.jsx)("span", { className: p.em, "aria-hidden": "true", children: n }),
                ],
            }),
            v = s()(p.nz, y && p.os, a);
        return b
            ? (0, i.jsx)(c.D, {
                  tag: "span",
                  innerRef: L,
                  onClick: _,
                  onMouseDown: E,
                  onMouseEnter: g,
                  onKeyDown: T,
                  "aria-controls": S,
                  "aria-expanded": N,
                  className: s()(v, p.vk),
                  children: D,
              })
            : (0, i.jsx)("span", { className: v, children: D });
    }),
    S = r.memo(function (e) {
        return (0, i.jsx)(N, { Component: g, ...e });
    }),
    N = r.memo(function (e) {
        let {
                primaryGuild: t,
                userId: n,
                contextGuildId: a,
                className: o,
                containerClassName: d,
                textVariant: c,
                textColor: f,
                badgeSize: h,
                disableGuildProfile: I = !1,
                inline: m = !0,
                onShowProfile: g,
                onClose: S,
                onCreateTag: N,
                Component: C = T,
            } = e,
            O = r.useRef(null),
            R = r.useRef(null),
            y = (0, l.bG)([E.default], () => E.default.getUser(n), [n]),
            L = void 0 !== t ? t : y?.primaryGuild,
            { tag: b, badge: D, guildId: v } = (0, A.Zo)(L);
        return (0, A.Wb)(n, a, L) && null != v
            ? I
                ? (0, i.jsx)(C, {
                      guildId: v,
                      guildTag: b,
                      guildBadge: D,
                      className: s()(p.Zy, o, d),
                      textVariant: c,
                      textColor: f,
                      badgeSize: h,
                      inline: m,
                  })
                : (0, i.jsx)(u.N.Provider, {
                      value: null,
                      children: (0, i.jsx)(_.A, {
                          guildId: v,
                          onRequestOpen: g,
                          onClose: S,
                          onCreateTag: N,
                          returnRef: R,
                          targetElementRef: O,
                          clickTrap: !1,
                          children: (e) =>
                              (0, i.jsx)("span", {
                                  className: d,
                                  ref: O,
                                  onClick: (e) => e.stopPropagation(),
                                  children: (0, i.jsx)(C, {
                                      guildId: v,
                                      guildTag: b,
                                      guildBadge: D,
                                      className: o,
                                      textVariant: c,
                                      textColor: f,
                                      badgeSize: h,
                                      inline: m,
                                      innerRef: R,
                                      ...e,
                                  }),
                              }),
                      }),
                  })
            : null;
    }),
    C = r.memo(function (e) {
        return (0, i.jsx)(N, { Component: T, ...e });
    });
n.d(t, {}, { Ay: C, Cw: S, Z9: m, o9: T });
