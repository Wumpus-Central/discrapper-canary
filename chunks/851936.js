var i = n(626584),
    r = n(111162),
    a = n(818348);
n.d(
    t,
    {},
    {
        L: function () {
            let { quest: e, location: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                n = r.default.isLoggingQuestEvents,
                s = e?.config.messages.questName,
                l = null != t ? `-${t}` : "",
                o = null != s ? `-${s})` : "",
                d = `QuestLogger${l}${o}`,
                u = new i.A(d);
            return {
                log: n ? u.log : a.tE,
                warn: n ? u.warn : a.tE,
                error: n ? u.error : a.tE,
                info: n ? u.info : a.tE,
                verbose: n ? u.verbose : a.tE,
                trace: n ? u.trace : a.tE,
            };
        },
    },
);
