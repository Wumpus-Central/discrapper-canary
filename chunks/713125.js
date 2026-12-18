var i,
    r = n(855986),
    a = n(73153),
    s = n(648787),
    l = n(652215),
    o =
        (((i = {}).STARTED = "started"),
        (i.READY = "ready"),
        (i.COMPLETED = "completed"),
        (i.NOT_APPLICABLE = "not_applicable"),
        i);
function d(e) {
    return null != e && ["started", "ready"].includes(e);
}
let u = {},
    c = {};
class _ extends r.Ay.Store {
    static displayName = "GuildOnboardingStore";
    shouldShowOnboarding(e) {
        return !(e === l.ME || (0, s.s8)(e)) && !!d(u[e]);
    }
    getOnboardingStatus(e) {
        return u[e];
    }
    resetOnboardingStatus(e) {
        ((u[e] = "started"), (c[e] = "cover"));
    }
    getCurrentOnboardingStep(e) {
        return c[e] ?? "cover";
    }
}
let E = new _(a.h, {
    LOGOUT: function () {
        ((u = {}), (c = {}));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        (delete u[t.id], delete c[t.id]);
    },
    GUILD_ONBOARDING_START: function (e) {
        let { guildId: t } = e;
        u[t] = "started";
    },
    GUILD_ONBOARDING_PROMPTS_FETCH_SUCCESS: function (e) {
        let { guildId: t, enabled: n } = e;
        if ("started" !== u[t]) return !1;
        n ? (u[t] = "ready") : (u[t] = "not_applicable");
    },
    GUILD_ONBOARDING_PROMPTS_FETCH_FAILURE: function (e) {
        let { guildId: t } = e;
        u[t] = "not_applicable";
    },
    GUILD_ONBOARDING_COMPLETE: function (e) {
        let { guildId: t } = e;
        u[t] = "completed";
    },
    GUILD_ONBOARDING_SET_STEP: function (e) {
        let { guildId: t, step: n } = e;
        c[t] = n;
    },
    CONNECTION_OPEN: function () {
        c = {};
    },
});
n.d(t, {}, { $o: o, Ay: E, eg: d });
