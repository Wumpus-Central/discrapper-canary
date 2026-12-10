var i = n(76573);
n.d(
    t,
    {},
    {
        S: function (e) {
            return {
                emoji_names: e.emojis.map((e) => e.name),
                animation_name: i.pR[e.animation],
                typing_suggestion: i.gm[e.typingSuggestion],
                custom_emoji_count: e.emojis.filter((e) => null != e.id).length,
            };
        },
    },
);
