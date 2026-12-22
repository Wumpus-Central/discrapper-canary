n.d(t, { A: () => c });
var i = n(477900);
n(582128);
var r = n(192308),
    a = n(573648),
    s = n(128232),
    l = n(690364),
    o = n(421682),
    d = n(738104),
    u = n(652215);
function c(e) {
    let { platformType: t, location: c, overrideUrl: _, successRedirect: E } = e;
    if ((t === u.fg2.LEAGUE_OF_LEGENDS && (t = u.fg2.RIOT_GAMES), t === u.fg2.CRUNCHYROLL)) {
        var f;
        return void ((f = [c ?? "unknown"]),
        (0, r.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(144280),
                n.e(264236),
                n.e(132191),
                n.e(493014),
                n.e(964610),
                n.e(249858),
                n.e(197672),
                n.e(141419),
            ]).then(n.bind(n, 95895));
            return (t) => (0, i.jsx)(e, { analyticsLocation: f, ...t });
        }));
    }
    t === u.fg2.XBOX
        ? l.t([c ?? "unknown"])
        : t === u.fg2.PLAYSTATION || t === u.fg2.PLAYSTATION_STAGING
          ? s.t([c ?? "unknown"], t)
          : t === u.fg2.DOMAIN
            ? (0, r.mM)(async () => {
                  let { default: e } = await Promise.all([
                      n.e(730931),
                      n.e(48352),
                      n.e(837687),
                      n.e(82721),
                      n.e(376146),
                      n.e(358235),
                  ]).then(n.bind(n, 683286));
                  return (t) => (0, i.jsx)(e, { analyticsLocation: [c ?? "unknown"], ...t });
              })
            : a.A.get(t)?.isFederated === !0
              ? (0, r.mM)(async () => {
                    let { default: e } = await n.e(954839).then(n.bind(n, 343946));
                    return (n) => (0, i.jsx)(e, { platformType: t, location: c, successRedirect: E, ...n });
                })
              : null != _
                ? (0, o.h)({
                      shouldConfirm: !0,
                      href: _,
                      onConfirm: () => {
                          (0, d.d)(t, { location: c, successRedirect: E }, _);
                      },
                  })
                : (0, d.d)(t, { location: c, successRedirect: E });
}
