var a = e(477900);
e(582128);
var i = e(855986),
    r = e(192308),
    l = e(787763),
    u = e(474834),
    o = e(760751),
    s = e(723702);
e.d(
    n,
    {},
    {
        X: function (t, n) {
            (0, s.uF)()
                ? (0, u.A)(t.pid)
                : (0, r.mM)(async () => {
                      let { default: t } = await Promise.all([
                          e.e(249169),
                          e.e(329391),
                          e.e(504026),
                          e.e(498552),
                          e.e(236946),
                          e.e(944801),
                          e.e(338601),
                          e.e(124916),
                          e.e(944727),
                          e.e(943371),
                          e.e(203955),
                          e.e(725241),
                          e.e(473610),
                          e.e(708616),
                          e.e(867930),
                          e.e(352435),
                          e.e(191782),
                          e.e(190088),
                      ]).then(e.bind(e, 235233));
                      return (e) => (0, a.jsx)(t, { ...e, analyticsLocations: n });
                  });
        },
        i: function (t) {
            let n = (0, i.bG)([o.A], () => (null != t ? o.A.getGameByApplication(t)?.id : void 0), [t]);
            return (0, i.bG)(
                [l.Ay, o.A],
                () => {
                    let e = l.Ay.getVisibleRunningGames();
                    function a(e) {
                        return null != t && null != e && (e === t.id || (null != n && e === n));
                    }
                    return (
                        e.find((t) => {
                            let { id: n } = t;
                            return a(n);
                        }) ?? e.find((t) => null == t.id && a(o.A.findGame(t)?.id))
                    );
                },
                [t, n],
            );
        },
    },
);
