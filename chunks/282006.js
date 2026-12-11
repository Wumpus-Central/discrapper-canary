var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(140735),
    l = n(442433),
    o = n(485947),
    d = n(69282),
    c = n(657048),
    u = n(773669),
    _ = n(652215),
    E = n(146587),
    A = n(4577);
let f = r.memo(function (e) {
    let { id: t, title: f, count: h, guildId: I, className: p } = e,
        m = (0, d.Xx)({ roleId: t, guildId: I, size: 16 }),
        g = (0, a.bG)([u.default], () => (null == h ? null : new Intl.NumberFormat(u.default.locale).format(h)), [h]),
        T = r.useCallback(
            (e) => {
                m?.src != null &&
                    (0, l.L3)(e, async () => {
                        let { default: e } = await n.e(733743).then(n.bind(n, 455538));
                        return (t) => (0, i.jsx)(e, { ...t, imageUrl: m.src });
                    });
            },
            [m?.src],
        );
    return t === _.clD.UNKNOWN
        ? (0, i.jsx)("div", { className: p, children: (0, i.jsx)("div", { className: A.k1 }) })
        : (0, i.jsxs)(o.A, {
              className: p,
              children: [
                  (0, i.jsx)(s.A, { children: null == h ? f : E.intl.format(E.t.Uaqbke, { title: f, count: h }) }),
                  (0, i.jsxs)("div", {
                      className: A.CN,
                      "aria-hidden": !0,
                      children: [
                          null != m
                              ? (0, i.jsx)("span", {
                                    onContextMenu: T,
                                    children: (0, i.jsx)(c.A, { className: A.UT, ...m }),
                                })
                              : null,
                          (0, i.jsx)("span", { className: A.iy, children: f }),
                          null == g ? null : (0, i.jsxs)("span", { children: ["\xa0\u2014 ", g] }),
                      ],
                  }),
              ],
          });
});
n.d(t, {}, { Y: f });
