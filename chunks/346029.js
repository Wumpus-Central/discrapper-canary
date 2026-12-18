var r = n(477900),
    a = n(582128),
    o = n(683438),
    s = n(331322),
    l = n(834730),
    i = n(521191);
let u = a.createContext(null);
n.d(
    t,
    {},
    {
        RB: function () {
            let e = a.useContext(u);
            return null == e
                ? null
                : (0, r.jsx)("div", {
                      className: i.$,
                      children: (0, r.jsx)(o.I, {
                          size: "md",
                          "aria-label": e.label ?? "Search Cap settings",
                          query: e.query,
                          onChange: e.setQuery,
                          onClear: () => e.setQuery(""),
                      }),
                  });
        },
        e4: function () {
            let e = a.useContext(u);
            return (0, r.jsxs)(s.B, {
                align: "center",
                gap: 8,
                children: [
                    (0, r.jsx)(l.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        children: e?.emptyLabel ?? "No Cap settings found",
                    }),
                    (0, r.jsx)(l.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: "Try another search.",
                    }),
                ],
            });
        },
        rJ: u,
    },
);
