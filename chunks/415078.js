var i = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    r = n(834730),
    a = n(259594);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { items: t, totalCount: n, framed: l, className: o } = e,
                c = t.slice(0, 3);
            return 0 === c.length
                ? null
                : (0, i.jsxs)("div", {
                      className: s()(a.t$, { [a.g$]: l }, o),
                      "aria-hidden": !0,
                      children: [
                          c.map((e, t) =>
                              (0, i.jsx)(
                                  "div",
                                  { className: s()(a.AS, { [a.ly]: l, [a.FR]: t === c.length - 1 }), children: e },
                                  t,
                              ),
                          ),
                          (0, i.jsx)(r.E, {
                              variant: "body-xs/semibold",
                              color: "none",
                              className: a.ju,
                              children: n.toLocaleString(),
                          }),
                      ],
                  });
        },
    },
);
