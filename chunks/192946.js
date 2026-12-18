var n = r(477900),
    a = r(331322),
    i = r(683071),
    o = r(534514),
    l = r(834730),
    s = r(34006),
    c = r(592281);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t } = e;
            return null == t || "outdated" !== (0, s.qS)(t)
                ? null
                : (0, n.jsxs)(a.B, {
                      gap: 16,
                      children: [
                          (0, n.jsx)(i.w, {
                              type: "warning",
                              role: "alert",
                              message: `Your config is v${t.version}. This build needs v8.`,
                          }),
                          (0, n.jsxs)(a.B, {
                              gap: 8,
                              children: [
                                  (0, n.jsx)(o.D, { variant: "heading-sm/semibold", children: "What's new" }),
                                  (0, n.jsx)("ul", {
                                      className: c.J,
                                      children: (0, s.T)(t.version).map((e) =>
                                          (0, n.jsx)(l.E, { tag: "li", variant: "body-sm/normal", children: e }, e),
                                      ),
                                  }),
                              ],
                          }),
                      ],
                  });
        },
    },
);
