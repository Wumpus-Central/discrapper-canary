var s = e(477900);
e(582128);
var a = e(503698),
    r = e.n(a),
    i = e(97808),
    o = e(778712),
    c = e(834730),
    t = e(939249),
    u = e(100663),
    d = e(427262),
    m = e(652215),
    x = e(258576),
    h = e(146587),
    v = e(41799);
e.d(
    n,
    {},
    {
        A: function (l) {
            let { creator: n, guildId: e, onClose: a } = l,
                p =
                    null != n
                        ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                  (0, s.jsx)(i.eu, {
                                      src: n.getAvatarURL(e, 48),
                                      size: o._3.SIZE_24,
                                      "aria-hidden": !0,
                                  }),
                                  (0, s.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: h.intl.format(x.default.ThorDA, {
                                          name: (0, s.jsx)(c.E, {
                                              tag: "span",
                                              className: v.Sq,
                                              variant: "body-sm/normal",
                                              color: "text-strong",
                                              children: (0, d.mG)(n),
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
            return (0, s.jsx)("div", {
                className: v.qr,
                children:
                    null != p && null != a
                        ? (0, s.jsx)(t.D, {
                              className: r()(v.wc, v.xL),
                              onClick: function () {
                                  null != n &&
                                      null != a &&
                                      (a(),
                                      (0, u.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: e ?? void 0,
                                          appContext: m.BRT.APP,
                                      }));
                              },
                              children: p,
                          })
                        : null != p
                          ? (0, s.jsx)("div", { className: v.wc, children: p })
                          : null,
            });
        },
    },
);
