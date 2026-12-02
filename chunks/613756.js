var t = l(477900);
l(582128);
var r = l(825484),
    o = l(821609),
    a = l(624479),
    s = l(152367),
    u = l(11444),
    i = l(32639),
    d = l(533835),
    c = l(95264),
    v = l(486436),
    m = l(258576),
    f = l(792996);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { applicationId: n, remixProject: l, editProject: j, guildId: g, linkRemix: x, onClose: p } = e,
                h = (0, d.A)(l),
                C = null != x ? x.project : h ? l : null;
            return null != j && null == x
                ? (0, t.jsxs)(r.e, {
                      size: "sm",
                      fullWidth: !0,
                      children: [
                          (0, t.jsx)(o.$, {
                              variant: "primary",
                              text: f.intl.string(f.t.bt75uw),
                              onClick: () => {
                                  (p(), (0, i.A)(j, n));
                              },
                          }),
                          (0, t.jsx)(o.$, {
                              variant: "secondary",
                              text: f.intl.string(f.t.RDE0Sc),
                              onClick: () => {
                                  (p(), (0, v.A)(j.id));
                              },
                          }),
                      ],
                  })
                : (0, t.jsxs)(r.e, {
                      size: "sm",
                      fullWidth: !0,
                      children: [
                          null != C
                              ? (0, t.jsx)(o.$, {
                                    variant: "primary",
                                    icon: a.CopyIcon,
                                    text: f.intl.string(m.default.XWgAfc),
                                    onClick: () => {
                                        (p(), (0, c.A)(C, g, x?.ticket ?? void 0));
                                    },
                                })
                              : null,
                          (0, t.jsx)(o.$, {
                              variant: "secondary",
                              icon: s.MagicWandIcon,
                              text: f.intl.string(m.default.ORN9V2),
                              onClick: () => {
                                  (p(), (0, u.A)(g));
                              },
                          }),
                      ],
                  });
        },
    },
);
