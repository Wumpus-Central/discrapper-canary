var n = d(536637),
    i = d.n(n);
d.d(
    t,
    {},
    {
        p: function (e) {
            let t = e > 0 ? i()().add(e, "second").toISOString() : null;
            return { muted: !0, mute_config: { selected_time_window: e, end_time: t } };
        },
    },
);
