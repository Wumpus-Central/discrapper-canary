var r = e(661191);
e.d(
    n,
    {},
    {
        S: function (t) {
            let n = t.turn_id ?? t.steps.find((t) => null != t.turn_id)?.turn_id;
            return null != n && r.default.isProbablyAValidSnowflake(n) ? r.default.extractTimestamp(n) : t.created_at;
        },
    },
);
