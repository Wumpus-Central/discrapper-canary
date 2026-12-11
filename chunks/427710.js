n.d(t, { default: () => l });
var r = n(632903),
    i = n(385987),
    a = {
        date: (0, i.A)({
            formats: { full: "EEEE, MMMM do, y", long: "MMMM do, y", medium: "MMM d, y", short: "MM/dd/yyyy" },
            defaultWidth: "full",
        }),
        time: (0, i.A)({
            formats: { full: "h:mm:ss a zzzz", long: "h:mm:ss a z", medium: "h:mm:ss a", short: "h:mm a" },
            defaultWidth: "full",
        }),
        dateTime: (0, i.A)({
            formats: {
                full: "{{date}} 'at' {{time}}",
                long: "{{date}} 'at' {{time}}",
                medium: "{{date}}, {{time}}",
                short: "{{date}}, {{time}}",
            },
            defaultWidth: "full",
        }),
    },
    o = n(247320),
    u = n(416616),
    s = n(899024);
let l = {
    code: "en-US",
    formatDistance: r.A,
    formatLong: a,
    formatRelative: o.A,
    localize: u.A,
    match: s.A,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
