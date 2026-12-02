var t = l(477900);
l(582128);
var r = l(939249),
    o = l(97808),
    a = l(778712),
    s = l(834730),
    u = l(100663),
    i = l(427262),
    d = l(652215),
    c = l(258576),
    v = l(792996),
    m = l(41799);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { creator: n, guildId: l, onClose: f } = e;
            return (0, t.jsx)("div", {
                className: m.qr,
                children:
                    null != n
                        ? (0, t.jsxs)(r.D, {
                              className: m.xL,
                              onClick: function () {
                                  null != n &&
                                      (f(),
                                      (0, u.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: l ?? void 0,
                                          appContext: d.BRT.APP,
                                      }));
                              },
                              children: [
                                  (0, t.jsx)(o.eu, {
                                      src: n.getAvatarURL(l, 48),
                                      size: a._3.SIZE_24,
                                      "aria-hidden": !0,
                                  }),
                                  (0, t.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: v.intl.format(c.default.ThorDA, {
                                          name: (0, t.jsx)(s.E, {
                                              tag: "span",
                                              className: m.Sq,
                                              variant: "body-sm/normal",
                                              color: "text-strong",
                                              children: (0, i.mG)(n),
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null,
            });
        },
    },
);
