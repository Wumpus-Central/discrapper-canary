var i,
    r,
    a,
    s,
    l,
    o,
    d = n(942875),
    c =
        (((i = {})[(i.NONE = 0)] = "NONE"),
        (i[(i.PLAY = 1)] = "PLAY"),
        (i[(i.ADD = 2)] = "ADD"),
        (i[(i.SOUNDMOJI = 3)] = "SOUNDMOJI"),
        i),
    u = (((r = {}).ENTRY = "entry_sound"), (r.EXIT = "exit_sound"), (r.DEFAULT = "default"), (r.ECHO = "echo"), r),
    _ = (((a = {}).ADDED = "added"), (a.UPDATED = "updated"), (a.REMOVED = "removed"), a),
    E = (((s = {}).DEFAULT = "default"), (s.CUSTOM = "custom"), s),
    A =
        (((l = {})[(l.FAVORITES = 0)] = "FAVORITES"),
        (l[(l.GUILD = 1)] = "GUILD"),
        (l[(l.DEFAULTS = 2)] = "DEFAULTS"),
        (l[(l.SEARCH = 3)] = "SEARCH"),
        (l[(l.FREQUENTLY_USED = 4)] = "FREQUENTLY_USED"),
        (l[(l.TOP_SOUNDS = 5)] = "TOP_SOUNDS"),
        (l[(l.NITRO_PREMIUM = 6)] = "NITRO_PREMIUM"),
        l),
    f = (((o = {})[(o.SOUND = 0)] = "SOUND"), (o[(o.ADD_SOUND = 1)] = "ADD_SOUND"), o);
n.d(
    t,
    {},
    {
        A2: function (e) {
            let { soundId: t, guildId: n, emojiId: i, emojiName: r, userId: a, soundPack: s, ...l } = e;
            return { ...l, sound_id: t, guild_id: n, emoji_id: i, emoji_name: r, user_id: a, sound_pack: s };
        },
        Cx: A,
        FH: E,
        If: c,
        N0: function (e, t) {
            let { sound_id: n, emoji_id: i, emoji_name: r, user_id: a, sound_pack: s, available: l, ...o } = e,
                c = !(0, d.M8)(s);
            return {
                ...o,
                soundId: n,
                guildId: t,
                emojiId: i,
                emojiName: r,
                userId: a,
                soundPack: s,
                available: l ?? c,
            };
        },
        Vr: _,
        ib: u,
        uq: f,
    },
);
