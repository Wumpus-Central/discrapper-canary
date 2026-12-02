var e = n(233470);
n.d(
    l,
    {},
    {
        $: async function (t, l) {
            "guild" === t.install_scope &&
                (null == t.guild_id
                    ? await (0, e.xo)(t.id, l)
                    : t.preview_guild_id !== l && (await (0, e.CW)(t.id, { preview_guild_id: l })));
        },
        a: function (t, l) {
            return t?.install_scope === "guild" && null != t.guild_id ? t.guild_id : l;
        },
    },
);
