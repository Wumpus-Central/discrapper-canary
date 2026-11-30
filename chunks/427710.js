n.d(t, { default: () => s });
var r = n(632903),
    a = n(385987),
    o = {
        date: (0, a.A)({
            formats: { full: "EEEE, MMMM do, y", long: "MMMM do, y", medium: "MMM d, y", short: "MM/dd/yyyy" },
            defaultWidth: "full",
        }),
        time: (0, a.A)({
            formats: { full: "h:mm:ss a zzzz", long: "h:mm:ss a z", medium: "h:mm:ss a", short: "h:mm a" },
            defaultWidth: "full",
        }),
        dateTime: (0, a.A)({
            formats: {
                full: "{{date}} 'at' {{time}}",
                long: "{{date}} 'at' {{time}}",
                medium: "{{date}}, {{time}}",
                short: "{{date}}, {{time}}",
            },
            defaultWidth: "full",
        }),
    },
    i = n(247320),
    u = n(416616),
    l = n(899024);
let s = {
    code: "en-US",
    formatDistance: r.A,
    formatLong: o,
    formatRelative: i.A,
    localize: u.A,
    match: l.A,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
