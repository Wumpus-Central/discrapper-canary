var i = n(129230),
    r = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                type: t,
                source: n,
                userId: a,
                guildId: s,
                channelId: l,
                channelType: o,
                applicationId: d,
                partyId: c,
                messageId: u,
                locationObject: _,
                analyticsLocations: E,
                referrerId: f,
                inviterUserId: A,
                remoteJoinPlatform: h,
            } = e;
            i.default.track(r.HAw.APPLICATION_OPENED, {
                type: t,
                source: n,
                guild_id: s,
                channel_id: l,
                channel_type: o,
                application_id: d,
                party_id: c ?? void 0,
                other_user_id: a,
                message_id: u,
                location: _,
                location_stack: E,
                referrer_id: f,
                invite_inviter_id: A,
                remote_join_platform: h,
            });
        },
    },
);
