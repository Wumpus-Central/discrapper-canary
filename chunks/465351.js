var i = n(287809),
    r = n(129230),
    a = n(316747),
    s = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { sound: t, channel: n, location_stack: l, location_guild_id: o } = e;
            r.default.track(s.HAw.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, {
                sound_id: t.soundId,
                sound_name: t.name,
                sound_guild_id: t.guildId,
                location_guild_id: o,
                location_stack: l,
                is_locked: !(0, a.Ir)(i.default.getCurrentUser(), t, n),
            });
        },
    },
);
