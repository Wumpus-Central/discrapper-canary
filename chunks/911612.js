var a = t(477900);
t(582128);
var i = t(855986),
    l = t(477782),
    c = t(192308),
    r = t(576705),
    d = t(652215),
    s = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, i.bG)([r.A], () => r.A.can(d.xBc.MANAGE_CHANNELS, e));
            return __OVERLAY__ || !n
                ? null
                : [
                      (0, a.jsx)(
                          l.Dr,
                          {
                              id: "create-channel",
                              label: s.intl.string(s.t["fUYU+j"]),
                              action: () =>
                                  (0, c.mM)(async () => {
                                      let { default: n } = await Promise.all([
                                          t.e(377476),
                                          t.e(874899),
                                          t.e(746309),
                                          t.e(977581),
                                          t.e(778799),
                                          t.e(844780),
                                          t.e(470068),
                                          t.e(203589),
                                          t.e(692513),
                                          t.e(460773),
                                          t.e(208018),
                                          t.e(589916),
                                          t.e(90085),
                                          t.e(387530),
                                          t.e(581292),
                                          t.e(229292),
                                          t.e(298107),
                                          t.e(819193),
                                          t.e(507775),
                                          t.e(637038),
                                          t.e(622962),
                                          t.e(524521),
                                          t.e(358608),
                                          t.e(227418),
                                      ]).then(t.bind(t, 98593));
                                      return (t) =>
                                          (0, a.jsx)(n, { ...t, channelType: d.rbe.GUILD_TEXT, guildId: e.id });
                                  }),
                          },
                          "create-channel",
                      ),
                      (0, a.jsx)(
                          l.Dr,
                          {
                              id: "create-category",
                              label: s.intl.string(s.t["ISN+NM"]),
                              action: () =>
                                  (0, c.mM)(async () => {
                                      let { default: n } = await Promise.all([
                                          t.e(377476),
                                          t.e(874899),
                                          t.e(746309),
                                          t.e(977581),
                                          t.e(778799),
                                          t.e(844780),
                                          t.e(470068),
                                          t.e(203589),
                                          t.e(692513),
                                          t.e(460773),
                                          t.e(208018),
                                          t.e(589916),
                                          t.e(90085),
                                          t.e(387530),
                                          t.e(581292),
                                          t.e(229292),
                                          t.e(298107),
                                          t.e(819193),
                                          t.e(507775),
                                          t.e(637038),
                                          t.e(622962),
                                          t.e(524521),
                                          t.e(358608),
                                          t.e(227418),
                                      ]).then(t.bind(t, 98593));
                                      return (t) =>
                                          (0, a.jsx)(n, { ...t, channelType: d.rbe.GUILD_CATEGORY, guildId: e.id });
                                  }),
                          },
                          "create-category",
                      ),
                  ];
        },
    },
);
