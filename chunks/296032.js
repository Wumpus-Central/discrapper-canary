var n = r(477900);
r(582128);
var s = r(834730),
    a = r(41797),
    l = r(488412),
    u = r(872892);
let o = [u.HQ, u.Os, u.V, u.OT, u.Vp, u.a4, u.H$, u.ON, u.H2, u.OE];
function i(e, t) {
    return o[(0, a.rD)(e, t)];
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { stats: t } = e,
                { categorySet: r } = t;
            return (0, n.jsxs)("div", {
                className: u.M1,
                children: [
                    (0, n.jsx)("div", {
                        className: u.Fc,
                        "aria-hidden": !0,
                        children: t.categories.map((e, t) => {
                            let { category: s, ms: a } = e;
                            return 0 === a
                                ? null
                                : (0, n.jsx)(
                                      "div",
                                      {
                                          className: `${u.DJ} ${i(r, t)}`,
                                          style: { "--custom-conjure-perf-trace-weight": String(a) },
                                      },
                                      s,
                                  );
                        }),
                    }),
                    (0, n.jsx)("div", {
                        className: u.o1,
                        children: r.categories.map((e, a) => {
                            let { id: o, label: d } = e,
                                c = (0, l.qO)(t, o);
                            return (0, n.jsxs)(
                                "span",
                                {
                                    className: u.fI,
                                    children: [
                                        (0, n.jsx)("span", { className: `${u.nf} ${i(r, a)}` }),
                                        (0, n.jsx)(s.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: d,
                                        }),
                                        null == c
                                            ? null
                                            : (0, n.jsx)(s.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-subtle",
                                                  tabularNumbers: !0,
                                                  children: c,
                                              }),
                                    ],
                                },
                                o,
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
        d: o,
    },
);
