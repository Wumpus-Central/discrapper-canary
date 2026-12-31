var e = d(661191);
d.d(
    a,
    {},
    {
        S: function (t) {
            let a = t.turn_id ?? t.steps.find((t) => null != t.turn_id)?.turn_id;
            return null != a && e.default.isProbablyAValidSnowflake(a) ? e.default.extractTimestamp(a) : t.created_at;
        },
    },
);
