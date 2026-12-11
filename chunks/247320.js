var r = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P",
};
n.d(
    t,
    {},
    {
        A: function (e, t, n, i) {
            return r[e];
        },
    },
);
