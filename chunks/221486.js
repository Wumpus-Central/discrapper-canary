var i = n(477900);
n(582128);
var s = n(855986),
    a = n(192308),
    l = n(787763),
    r = n(474834),
    o = n(760751),
    u = n(723702);
n.d(
    e,
    {},
    {
        X: function (t, e) {
            (0, u.uF)()
                ? (0, r.A)(t.pid)
                : (0, a.mM)(async () => {
                      let { default: t } = await Promise.all([
                          n.e(249169),
                          n.e(329391),
                          n.e(218544),
                          n.e(130662),
                          n.e(498552),
                          n.e(944801),
                          n.e(236946),
                          n.e(338601),
                          n.e(124916),
                          n.e(944727),
                          n.e(943371),
                          n.e(725241),
                          n.e(235426),
                          n.e(343168),
                          n.e(54219),
                          n.e(867930),
                          n.e(352435),
                          n.e(191782),
                          n.e(190088),
                      ]).then(n.bind(n, 235233));
                      return (n) => (0, i.jsx)(t, { ...n, analyticsLocations: e });
                  });
        },
        i: function (t) {
            let e = (0, s.bG)([o.A], () => (null != t ? o.A.getGameByApplication(t)?.id : void 0), [t]);
            return (0, s.bG)(
                [l.Ay, o.A],
                () => {
                    let n = l.Ay.getVisibleRunningGames();
                    function i(n) {
                        return null != t && null != n && (n === t.id || (null != e && n === e));
                    }
                    return (
                        n.find((t) => {
                            let { id: e } = t;
                            return i(e);
                        }) ?? n.find((t) => null == t.id && i(o.A.findGame(t)?.id))
                    );
                },
                [t, e],
            );
        },
    },
);
