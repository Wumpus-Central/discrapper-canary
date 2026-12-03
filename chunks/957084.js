var s = n(477900),
    r = n(582128),
    c = n(855986),
    i = n(834730),
    u = n(260498),
    a = n(694185),
    d = n(967828),
    o = n(76468);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { projectId: l, children: n } = e,
                t = (0, c.bG)([u.Ay], () => (null != l ? u.Ay.getProject(l)?.supported_surfaces : void 0), [l]),
                h = r.useMemo(() => (0, a.Y$)(t ?? []), [t]);
            return (0, s.jsxs)("div", {
                className: o.nM,
                children: [
                    (0, s.jsx)("div", { className: o.UU, children: n }),
                    h.length > 0
                        ? (0, s.jsx)("ul", {
                              className: o._A,
                              children: h.map((e) => {
                                  let l = d.d[e];
                                  return (0, s.jsxs)(
                                      "li",
                                      {
                                          className: o.Tc,
                                          children: [
                                              (0, s.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                                              (0, s.jsx)(i.E, {
                                                  variant: "body-xs/medium",
                                                  color: "none",
                                                  children: (0, a.T8)(e),
                                              }),
                                          ],
                                      },
                                      e,
                                  );
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
