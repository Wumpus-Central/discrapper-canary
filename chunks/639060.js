var n = l(512750),
    u = l(855986),
    r = l(554146),
    i = l(645619),
    o = l(162362),
    s = l(456124),
    A = l(990506),
    a = l(146587);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, u.bG)([i.A], () => i.A.getStateForGuild(e)),
                _ = l?.allPowerups[n.d0];
            return (0, s.E)(e, t)
                ? (function (e) {
                      let t = e?.storeRemovalDate;
                      if (null == e || null == t) return null;
                      let l = (0, o.A)(t);
                      return {
                          dismissibleContent: r.M.GUILD_THEME_POWERUP_ROLLBACK_NOTIFICATION,
                          title: a.intl.formatToPlainString(A.default["6e2ry1"], { dateString: l }),
                          description: a.intl.formatToPlainString(A.default.jd8fki, {
                              startDate: l,
                              endDate: l,
                              perkName: e.title,
                              boostCount: e.cost,
                          }),
                      };
                  })(_)
                : null;
        },
    },
);
