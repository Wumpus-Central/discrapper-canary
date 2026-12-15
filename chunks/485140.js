var u = r(477900),
    i = r(582128),
    n = r(855986),
    s = r(192308),
    a = r(822123),
    l = r(976860),
    o = r(780964),
    c = r(766075),
    d = r(287809),
    p = r(166403),
    b = r(652215);
function f(e, t, i) {
    if (null == e) return void (0, l.pX)(b.BVt.LOGIN, { source: "premium_subscribe_button" });
    if (t?.status === b.Dmq.ACCOUNT_HOLD) {
        ((0, a.xf)(), (0, c.openUserSettings)(o.X.NITRO_PANEL));
        return;
    }
    e.isClaimed()
        ? e.verified
            ? i()
            : (0, s.mM)(async () => {
                  let { default: e } = await Promise.all([r.e(928873), r.e(874913), r.e(112206), r.e(590406)]).then(
                      r.bind(r, 661925),
                  );
                  return (t) => {
                      let { onClose: r, ...i } = t;
                      return (0, u.jsx)(e, { ...i, onClose: r });
                  };
              })
        : (0, s.mM)(async () => {
              let { default: e } = await Promise.all([r.e(671464), r.e(112206), r.e(709998), r.e(480388)]).then(
                  r.bind(r, 195759),
              );
              return (t) => {
                  let { onClose: r, ...i } = t;
                  return (0, u.jsx)(e, { ...i, onClose: r });
              };
          });
}
r.d(
    t,
    {},
    {
        Y: function () {
            let e = (0, n.bG)([d.default], () => d.default.getCurrentUser()),
                t = (0, n.bG)([p.A], () => p.A.getPremiumTypeSubscription());
            return i.useCallback((r) => f(e, t, r), [e, t]);
        },
        i: function (e) {
            f(d.default.getCurrentUser(), p.A.getPremiumTypeSubscription(), e);
        },
    },
);
