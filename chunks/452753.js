n.d(
    t,
    {},
    {
        A: function (e, t) {
            return {
                invite_code: e.code,
                application_id: e.application.id,
                game_organization_id: e.organization.id,
                linked_guild_id: e.guildId,
                character_mode: t,
            };
        },
    },
);
