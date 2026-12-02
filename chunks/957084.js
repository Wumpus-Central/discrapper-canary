var t = l(477900),
    r = l(582128),
    o = l(855986),
    a = l(834730),
    s = l(260498),
    u = l(694185),
    i = l(967828),
    d = l(76468);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { projectId: n, children: l } = e,
                c = (0, o.bG)([s.Ay], () => (null != n ? s.Ay.getProject(n)?.supported_surfaces : void 0), [n]),
                v = r.useMemo(() => (0, u.Y$)(c ?? []), [c]);
            return (0, t.jsxs)("div", {
                className: d.nM,
                children: [
                    (0, t.jsx)("div", { className: d.UU, children: l }),
                    v.length > 0
                        ? (0, t.jsx)("ul", {
                              className: d._A,
                              children: v.map((e) => {
                                  let n = i.d[e];
                                  return (0, t.jsxs)(
                                      "li",
                                      {
                                          className: d.Tc,
                                          children: [
                                              (0, t.jsx)(n, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                                              (0, t.jsx)(a.E, {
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
