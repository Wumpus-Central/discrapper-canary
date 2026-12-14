var n = r(477900);
r(582128);
var s = r(834730),
    a = r(41797),
    l = r(488412),
    o = r(872892);
let u = [o.HQ, o.Os, o.V, o.OT, o.Vp, o.a4, o.H$, o.ON, o.H2, o.OE];
function i(e, t) {
    return u[(0, a.rD)(e, t)];
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { stats: t } = e,
                { categorySet: r } = t;
            return (0, n.jsxs)("div", {
                className: o.M1,
                children: [
                    (0, n.jsx)("div", {
                        className: o.Fc,
                        "aria-hidden": !0,
                        children: t.categories.map((e, t) => {
                            let { category: s, ms: a } = e;
                            return 0 === a
                                ? null
                                : (0, n.jsx)(
                                      "div",
                                      {
                                          className: `${o.DJ} ${i(r, t)}`,
                                          style: { "--custom-conjure-perf-trace-weight": String(a) },
                                      },
                                      s,
                                  );
                        }),
                    }),
                    (0, n.jsx)("div", {
                        className: o.o1,
                        children: r.categories.map((e, a) => {
                            let { id: u, label: c } = e,
                                d = (0, l.qO)(t, u);
                            return (0, n.jsxs)(
                                "span",
                                {
                                    className: o.fI,
                                    children: [
                                        (0, n.jsx)("span", { className: `${o.nf} ${i(r, a)}` }),
                                        (0, n.jsx)(s.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: c,
                                        }),
                                        null == d
                                            ? null
                                            : (0, n.jsx)(s.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-subtle",
                                                  tabularNumbers: !0,
                                                  children: d,
                                              }),
                                    ],
                                },
                                u,
                            );
                        }),
                    }),
                    null == t.summary
                        ? null
                        : (0, n.jsx)(s.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              tabularNumbers: !0,
                              children: t.summary,
                          }),
                ],
            });
        },
        d: u,
    },
);
