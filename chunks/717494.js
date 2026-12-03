var i = n(826673),
    r = n(543862);
n.d(
    t,
    {},
    {
        c: function (e, t) {
            switch (e.kind) {
                case "single_use":
                    return (0, i.Dr)(e.content, t);
                case "single_use_guild":
                    return (0, i.dX)(e.content, e.scope.guildId, t);
                case "versioned":
                    return (0, r.$l)(e.content, e.scope.version, { ...t, version: e.scope.version });
                case "time_recurring":
                    return (0, r.uh)(e.content, t);
                case "time_recurring_guild":
                    return (0, i.KO)(e.content, e.scope.guildId, t);
                case "snowflake_bound":
                case "time_recurring_snowflake_bound":
                    return (0, r.qr)(e.content, e.scope.snowflakeId, t);
                case "snowflake_bound_guild":
                    return (0, i.in)(e.content, e.scope.snowflakeId, e.scope.guildId, t);
            }
        },
    },
);
