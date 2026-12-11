var a = t(477900),
    e = t(582128),
    i = t(855986),
    r = t(404938),
    s = t(331322),
    d = t(834730),
    o = t(534514),
    c = t(885574),
    u = t(803306),
    m = t(627363),
    g = t(499466),
    x = t(682163),
    h = t(71393),
    p = t(287809),
    j = t(562153),
    f = t(427589),
    y = t(146587),
    v = t(258576),
    C = t(598198);
t.d(
    n,
    {},
    {
        default: function (l) {
            let { project: n, onDecide: t, ...b } = l,
                E = n.application_id,
                z = n.owner_user_id,
                A = n.guild_id ?? null,
                { data: N } = (0, m.YY)(E),
                k = (0, i.bG)([h.A], () => (null != A ? h.A.getGuild(A) : null), [A]),
                B = (0, g.m0)({ guildId: A ?? void 0, location: "ConjureServerOverlayWidgetCard" }),
                _ = (0, i.bG)([p.default], () => p.default.getUser(z), [z]);
            function w(l) {
                (t(l), b.onClose());
            }
            e.useEffect(() => {
                B &&
                    null == p.default.getUser(z) &&
                    (async function (l) {
                        try {
                            await (0, u.wz)(l);
                        } catch {}
                    })(z);
            }, [B, z]);
            let G = N?.description?.trim();
            return (0, a.jsx)(r.a, {
                ...b,
                title: y.intl.string(v.default.aJxyk5),
                actions: [
                    { text: y.intl.string(y.t["ETE/oC"]), variant: "secondary", onClick: () => w(!1) },
                    { text: y.intl.string(v.default.IHEjZ9), variant: "primary", onClick: () => w(!0) },
                ],
                children: (0, a.jsxs)(s.B, {
                    gap: 16,
                    children: [
                        null != k
                            ? (0, a.jsxs)(s.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  align: "center",
                                  children: [
                                      (0, a.jsx)(x.Ay, {
                                          guild: k,
                                          size: x.Ay.Sizes.SMALLER,
                                          className: C.bQ,
                                          "aria-hidden": !0,
                                      }),
                                      (0, a.jsx)(d.E, {
                                          variant: "body-md/normal",
                                          color: "text-default",
                                          children: y.intl.format(v.default.nfGy4j, { guildName: k.name }),
                                      }),
                                  ],
                              })
                            : null,
                        (0, a.jsxs)(s.B, {
                            gap: 12,
                            padding: 16,
                            className: C.HL,
                            children: [
                                (0, a.jsxs)(s.B, {
                                    direction: "horizontal",
                                    gap: 12,
                                    align: "center",
                                    children: [
                                        (0, a.jsx)(f.A, { project: n, size: 48, className: C.Z2 }),
                                        (0, a.jsx)(o.D, {
                                            variant: "heading-md/semibold",
                                            color: "text-strong",
                                            lineClamp: 2,
                                            children: n.name,
                                        }),
                                    ],
                                }),
                                null != G && "" !== G
                                    ? (0, a.jsx)(d.E, {
                                          variant: "body-sm/normal",
                                          color: "text-default",
                                          lineClamp: 5,
                                          children: G,
                                      })
                                    : null,
                                null != _ && B
                                    ? (0, a.jsxs)(s.B, {
                                          direction: "horizontal",
                                          gap: 8,
                                          align: "center",
                                          children: [
                                              (0, a.jsx)(d.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: y.intl.string(v.default.m7TBWa),
                                              }),
                                              (0, a.jsx)("img", {
                                                  src: _.getAvatarURL(A, 40),
                                                  alt: "",
                                                  className: C.my,
                                              }),
                                              (0, a.jsx)(d.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-strong",
                                                  lineClamp: 1,
                                                  children: j.Ay.getName(A, null, _),
                                              }),
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                        (0, a.jsxs)(s.B, {
                            direction: "horizontal",
                            gap: 8,
                            align: "start",
                            className: C.lm,
                            children: [
                                (0, a.jsx)(c.CircleInformationIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    className: C.EP,
                                    "aria-hidden": !0,
                                }),
                                (0, a.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: y.intl.string(v.default["2tnen+"]),
                                }),
                            ],
                        }),
                    ],
                }),
            });
        },
    },
);
