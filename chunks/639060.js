var n = l(512750),
    u = l(855986),
    r = l(554146),
    i = l(645619),
    A = l(162362),
    o = l(456124),
    s = l(912510),
    E = l(146587);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, u.bG)([i.A], () => i.A.getStateForGuild(e)),
                _ = l?.allPowerups[n.d0];
            return (0, o.E)(e, t)
                ? (function (e) {
                      let t = e?.storeRemovalDate;
                      if (null == e || null == t) return null;
                      let l = (0, A.A)(t);
                      return {
                          dismissibleContent: r.M.GUILD_THEME_POWERUP_ROLLBACK_NOTIFICATION,
                          title: E.intl.formatToPlainString(s.default["6e2ry1"], { dateString: l }),
                          description: E.intl.formatToPlainString(s.default.jd8fki, {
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
