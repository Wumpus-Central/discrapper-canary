var r = t(613412),
    u = t(139286),
    i = t(452753);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { invite: n, step: t, type: l, accountLinkRequired: s } = e;
            (0, u.A)(
                {
                    type: l,
                    name: r.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN,
                    properties: null != n && null != t ? { ...(0, i.A)(n), step: t, account_link_required: s } : void 0,
                },
                { disableTrack: null == n || null == t },
            );
        },
    },
);
