var l = n(477900);
n(582128);
var r = n(834730),
    i = n(41797),
    a = n(488412),
    s = n(872892);
let u = [s.HQ, s.Os, s.V, s.OT, s.Vp, s.a4, s.H$, s.ON, s.H2, s.OE];
function o(e, t) {
    return u[(0, i.rD)(e, t)];
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { stats: t } = e,
                { categorySet: n } = t;
            return (0, l.jsxs)("div", {
                className: s.M1,
                children: [
                    (0, l.jsx)("div", {
                        className: s.Fc,
                        "aria-hidden": !0,
                        children: t.categories.map((e, t) => {
                            let { category: r, ms: i } = e;
                            return 0 === i
                                ? null
                                : (0, l.jsx)(
                                      "div",
                                      {
                                          className: `${s.DJ} ${o(n, t)}`,
                                          style: { "--custom-conjure-perf-trace-weight": String(i) },
                                      },
                                      r,
                                  );
                        }),
                    }),
                    (0, l.jsx)("div", {
                        className: s.o1,
                        children: n.categories.map((e, i) => {
                            let { id: u, label: c } = e,
                                d = (0, a.qO)(t, u);
                            return (0, l.jsxs)(
                                "span",
                                {
                                    className: s.fI,
                                    children: [
                                        (0, l.jsx)("span", { className: `${s.nf} ${o(n, i)}` }),
                                        (0, l.jsx)(r.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: c,
                                        }),
                                        null == d
                                            ? null
                                            : (0, l.jsx)(r.E, {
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
                        : (0, l.jsx)(r.E, {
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
