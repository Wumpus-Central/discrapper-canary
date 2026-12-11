var i = n(477900);
n(582128);
var r = n(192308),
    a = n(231723),
    s = n(778858),
    l = n(652215);
function o(e) {
    let { eventId: t, recurrenceId: a } = e;
    (0, r.mM)(async () => {
        let { default: e } = await Promise.all([
            n.e(498324),
            n.e(670870),
            n.e(684231),
            n.e(570690),
            n.e(884841),
            n.e(653294),
            n.e(886631),
            n.e(435860),
            n.e(103377),
            n.e(905201),
            n.e(190739),
            n.e(121435),
            n.e(317225),
            n.e(124060),
            n.e(146566),
            n.e(32661),
            n.e(696123),
            n.e(147626),
            n.e(459414),
            n.e(73500),
            n.e(632756),
            n.e(248330),
            n.e(237834),
            n.e(349644),
            n.e(901922),
            n.e(940248),
            n.e(489949),
            n.e(449347),
            n.e(769014),
            n.e(853934),
            n.e(402076),
            n.e(469647),
            n.e(798354),
            n.e(426226),
            n.e(778966),
            n.e(537475),
            n.e(605732),
        ]).then(n.bind(n, 237519));
        return (n) => (0, i.jsx)(e, { guildScheduledEventId: t, initialRecurrenceId: a, ...n });
    });
}
n.d(
    t,
    {},
    {
        Py: function (e, t) {
            (0, r.mM)(
                async () => {
                    let { default: t } = await Promise.all([n.e(543267), n.e(534526)]).then(n.bind(n, 521549));
                    return (n) => (0, i.jsx)(t, { ...n, channel: e });
                },
                { contextKey: t === l.BRT.POPOUT ? "popout" : a.SY },
            );
        },
        Ul: async function (e, t) {
            let { guild_id: n } = e;
            (await s.A.transitionToGuildSync(n, t), o({ eventId: e.id, event: e }));
        },
        uR: o,
    },
);
