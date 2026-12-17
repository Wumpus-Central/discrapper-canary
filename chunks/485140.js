var i = r(477900),
    n = r(582128),
    u = r(855986),
    s = r(192308),
    a = r(822123),
    l = r(976860),
    o = r(780964),
    c = r(766075),
    d = r(287809),
    p = r(166403),
    b = r(652215);
function f(e, t, n) {
    if (null == e) return void (0, l.pX)(b.BVt.LOGIN, { source: "premium_subscribe_button" });
    if (t?.status === b.Dmq.ACCOUNT_HOLD) {
        ((0, a.xf)(), (0, c.openUserSettings)(o.WebUserSettings.NITRO_PANEL));
        return;
    }
    e.isClaimed()
        ? e.verified
            ? n()
            : (0, s.mM)(async () => {
                  let { default: e } = await Promise.all([r.e(928873), r.e(874913), r.e(112206), r.e(590406)]).then(
                      r.bind(r, 661925),
                  );
                  return (t) => {
                      let { onClose: r, ...n } = t;
                      return (0, i.jsx)(e, { ...n, onClose: r });
                  };
              })
        : (0, s.mM)(async () => {
              let { default: e } = await Promise.all([r.e(671464), r.e(112206), r.e(709998), r.e(480388)]).then(
                  r.bind(r, 195759),
              );
              return (t) => {
                  let { onClose: r, ...n } = t;
                  return (0, i.jsx)(e, { ...n, onClose: r });
              };
          });
}
r.d(
    t,
    {},
    {
        Y: function () {
            let e = (0, u.bG)([d.default], () => d.default.getCurrentUser()),
                t = (0, u.bG)([p.A], () => p.A.getPremiumTypeSubscription());
            return n.useCallback((r) => f(e, t, r), [e, t]);
        },
        i: function (e) {
            f(d.default.getCurrentUser(), p.A.getPremiumTypeSubscription(), e);
        },
    },
);
