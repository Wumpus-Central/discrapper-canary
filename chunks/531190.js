n.d(i, { A: () => b });
var e = n(477900),
    l = n(477782),
    r = n(27232),
    a = n(497685),
    d = n(203982);
n(771177);
var c = n(996566),
    s = n(192308),
    o = n(848197),
    g = n(146587);
let u = [];
function h(t) {
    (0, s.mM)(async () => {
        let { default: i } = await n.e(226088).then(n.bind(n, 783387));
        return (n) => (0, e.jsx)(i, { ...n, ...t });
    });
}
var f = n(652215);
function j(t, i) {
    ((0, a.wg)(t, i), d._.dispatch(f.jej.FAVORITE_GIF));
}
function b(t) {
    let i,
        n = null != t,
        d = null != t ? (0, a.xo)(t.url) : "",
        s = (0, c.km)(d, n),
        f =
            ((i = (0, c.Kb)(null != t)),
            null == t
                ? null
                : (0, e.jsx)(l.Dr, {
                      id: "favorite-gif",
                      label: g.intl.string(g.t.nIH0v8),
                      leadingAccessory: { type: "icon", icon: r.StarIcon },
                      action: () => j(t),
                      children:
                          i.length > 0
                              ? (0, e.jsxs)(e.Fragment, {
                                    children: [
                                        (0, e.jsx)(l.rX, {
                                            children: (0, e.jsx)(l.Dr, {
                                                id: "favorite-gif-uncategorized",
                                                label: g.intl.string(g.t.GSfOoo),
                                                action: () => j(t),
                                            }),
                                        }),
                                        (0, e.jsx)(l.rX, {
                                            children: i.map((i) => {
                                                let { id: n, name: r } = i;
                                                return (0, e.jsx)(
                                                    l.Dr,
                                                    { id: `favorite-gif-${n}`, label: r, action: () => j(t, n) },
                                                    n,
                                                );
                                            }),
                                        }),
                                        (0, e.jsx)(l.rX, {
                                            children: (0, e.jsx)(l.Dr, {
                                                id: "favorite-gif-new-category",
                                                label: g.intl.string(g.t.QPvddI),
                                                disabled: i.length >= 100,
                                                action: () => h({ gif: t }),
                                            }),
                                        }),
                                    ],
                                })
                              : null,
                  })),
        b = (function (t) {
            let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = (0, c.Kb)(i),
                r = (0, c.rM)(i)[t]?.categoryIds ?? u;
            return (0, e.jsxs)(l.Dr, {
                id: "favorite-gif-add-to-category",
                label: g.intl.string(g.t.bUJQNG),
                children: [
                    n.length > 0
                        ? (0, e.jsx)(l.rX, {
                              children: n.map((i) => {
                                  let { id: n, name: a } = i,
                                      d = r.includes(n);
                                  return (0, e.jsx)(
                                      l.sL,
                                      {
                                          id: `favorite-gif-category-${n}`,
                                          label: a,
                                          checked: d,
                                          action: () => (0, o.Uh)(t, n, !d),
                                      },
                                      n,
                                  );
                              }),
                          })
                        : null,
                    (0, e.jsx)(l.rX, {
                        children: (0, e.jsx)(l.Dr, {
                            id: "favorite-gif-add-to-new-category",
                            label: g.intl.string(g.t.QPvddI),
                            disabled: n.length >= 100,
                            action: () => h({ gifKey: t }),
                        }),
                    }),
                ],
            });
        })(d, n);
    return null == t ? null : s ? b : f;
}
