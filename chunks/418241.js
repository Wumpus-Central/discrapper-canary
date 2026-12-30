var r = i(73153),
    a = i(91242),
    c = i(457827),
    d = i(843002);
i.d(
    t,
    {},
    {
        N: function (e) {
            for (let t of a.A.getFramesForSurface((0, d.e)(e))) (0, c.r)(t.id);
            r.h.dispatch({ type: "VOICE_CHANNEL_APP_CLOSE", channelId: e });
        },
        s: function (e) {
            r.h.dispatch({ type: "VOICE_CHANNEL_APP_SURFACE_TOGGLE", channelId: e });
        },
    },
);
