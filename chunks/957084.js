var s = n(477900),
    r = n(582128),
    c = n(855986),
    a = n(834730),
    i = n(260498),
    u = n(694185),
    o = n(967828),
    d = n(76468);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { projectId: l, children: n } = e,
                t = (0, c.bG)([i.Ay], () => (null != l ? i.Ay.getProject(l)?.supported_surfaces : void 0), [l]),
                h = r.useMemo(() => (0, u.Y$)(t ?? []), [t]);
            return (0, s.jsxs)("div", {
                className: d.nM,
                children: [
                    (0, s.jsx)("div", { className: d.UU, children: n }),
                    h.length > 0
                        ? (0, s.jsx)("ul", {
                              className: d._A,
                              children: h.map((e) => {
                                  let l = o.d[e];
                                  return (0, s.jsxs)(
                                      "li",
                                      {
                                          className: d.Tc,
                                          children: [
                                              (0, s.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                                              (0, s.jsx)(a.E, {
                                                  variant: "body-xs/medium",
                                                  color: "none",
                                                  children: (0, u.T8)(e),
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
