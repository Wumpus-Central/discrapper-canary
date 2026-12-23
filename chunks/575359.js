var l = u(404598),
    t = u(139286),
    a = u(429103),
    e = u(452753),
    s = u(673383);
u.d(
    n,
    {},
    {
        A: function (i) {
            let { invite: n, step: u, type: o, accountLinkRequired: r, result: d } = i,
                c = (0, a.A)(n?.application.id);
            (0, t.A)(
                {
                    type: o,
                    name: l.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN,
                    properties:
                        null != n && null != u
                            ? {
                                  ...(0, e.A)(n, c),
                                  step: u,
                                  account_link_required: r,
                                  join_status: null != d ? s.Ti[d.joinStatus] : void 0,
                                  join_failure_reason: d?.failureReason != null ? s.z1[d.failureReason] : void 0,
                                  guild_join_status: d?.guildJoinStatus != null ? s.gc[d.guildJoinStatus] : void 0,
                              }
                            : void 0,
                },
                { disableTrack: null == n || null == u },
            );
        },
    },
);
