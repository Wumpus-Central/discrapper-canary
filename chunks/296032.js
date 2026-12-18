var r = n(477900);
n(582128);
var s = n(834730),
    a = n(41797),
    l = n(488412),
    i = n(872892);
let u = [i.HQ, i.Os, i.V, i.OT, i.Vp, i.a4, i.H$, i.ON, i.H2, i.OE];
function o(e, t) {
    return u[(0, a.rD)(e, t)];
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { stats: t } = e,
                { categorySet: n } = t;
            return (0, r.jsxs)("div", {
                className: i.M1,
                children: [
                    (0, r.jsx)("div", {
                        className: i.Fc,
                        "aria-hidden": !0,
                        children: t.categories.map((e, t) => {
                            let { category: s, ms: a } = e;
                            return 0 === a
                                ? null
                                : (0, r.jsx)(
                                      "div",
                                      {
                                          className: `${i.DJ} ${o(n, t)}`,
                                          style: { "--custom-conjure-perf-trace-weight": String(a) },
                                      },
                                      s,
                                  );
                        }),
                    }),
                    (0, r.jsx)("div", {
                        className: i.o1,
                        children: n.categories.map((e, a) => {
                            let { id: u, label: d } = e,
                                c = (0, l.qO)(t, u);
                            return (0, r.jsxs)(
                                "span",
                                {
                                    className: i.fI,
                                    children: [
                                        (0, r.jsx)("span", { className: `${i.nf} ${o(n, a)}` }),
                                        (0, r.jsx)(s.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: d,
                                        }),
                                        null == c
                                            ? null
                                            : (0, r.jsx)(s.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-subtle",
                                                  tabularNumbers: !0,
                                                  children: c,
                                              }),
                                    ],
                                },
                                u,
                            );
                        }),
                    }),
                    null == t.summary
                        ? null
                        : (0, r.jsx)(s.E, {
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
