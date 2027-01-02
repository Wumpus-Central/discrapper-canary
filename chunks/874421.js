var r = n(661191);
n.d(
    t,
    {},
    {
        S: function (e) {
            let t = e.turn_id ?? e.steps.find((e) => null != e.turn_id)?.turn_id;
            return null != t && r.default.isProbablyAValidSnowflake(t) ? r.default.extractTimestamp(t) : e.created_at;
        },
    },
);
