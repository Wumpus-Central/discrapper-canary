var r = a(477900),
    i = a(582128),
    s = a(503698),
    l = a.n(s),
    t = a(834730),
    m = a(534514),
    o = a(97808),
    c = a(854627),
    d = a(589152),
    u = a(778712),
    h = a(792996),
    g = a(27535);
function p(e) {
    let { affinity: n, applyMask: a, size: i } = e,
        { avatarSrc: s, eventHandlers: t } = (0, c.A)({ userId: n?.id, size: i, animateOnHover: !0 });
    return (0, r.jsx)(o.eu, { className: l()(g.Kk, { [g.dK]: a }), src: s, "aria-label": n.username, size: i, ...t });
}
a.d(
    n,
    {},
    {
        A: function (e) {
            let { smallerText: n, className: a, textColor: s, isApplicationHome: o, enablePremiumBrandRefresh: c } = e,
                b = (0, d.b)().slice(0, 3).reverse(),
                j = b.map((e, n) =>
                    (0, r.jsx)(
                        p,
                        { affinity: e, applyMask: n !== b.length - 1, size: c ? u._3.SIZE_24 : u._3.SIZE_32 },
                        e.id,
                    ),
                );
            function x(e) {
                return null != e.globalName ? e.globalName : e.username;
            }
            let f = i.useMemo(
                () =>
                    3 === b.length
                        ? h.intl.formatToPlainString(h.t.c7ETJH, { username: x(b[2]) })
                        : 2 === b.length
                          ? h.intl.formatToPlainString(h.t["st8Rh/"], { username: x(b[1]), otherUsername: x(b[0]) })
                          : 1 === b.length
                            ? h.intl.formatToPlainString(h.t.dpjXPL, { username: x(b[0]) })
                            : "",
                [b],
            );
            return 0 === b.length
                ? null
                : (0, r.jsxs)("div", {
                      className: l()(c ? g.bD : g.kL, a, { [g.gr]: !c && o }),
                      children: [
                          (0, r.jsx)("div", { className: g.zc, children: j }),
                          (0, r.jsx)("div", {
                              className: g.FS,
                              children: (0, r.jsx)(function () {
                                  return c
                                      ? (0, r.jsx)(t.E, { variant: "body-sm/medium", color: s, children: f })
                                      : n || o
                                        ? (0, r.jsx)(t.E, {
                                              variant: o ? "body-sm/normal" : "body-lg/medium",
                                              color: s,
                                              children: f,
                                          })
                                        : (0, r.jsx)(m.D, { variant: "heading-xl/medium", color: s, children: f });
                              }, {}),
                          }),
                      ],
                  });
        },
        n: p,
    },
);
