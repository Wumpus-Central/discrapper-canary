n.d(t, { A: () => g });
var i = n(439372),
    r = n(927813),
    a = n(856383),
    s = n(449010),
    l = n(122760),
    o = n(945810);
let d = { questFetchJitterMs: 5 * r.A.Millis.SECOND, questHomeHeroJitterMs: 5 * r.A.Millis.SECOND },
    u = (0, o.mj)({
        name: "2026-06-quest-fetch-reconnect-jitter",
        kind: "user",
        defaultConfig: d,
        variations: {
            1: { questFetchJitterMs: 60 * r.A.Millis.SECOND, questHomeHeroJitterMs: 60 * r.A.Millis.SECOND },
        },
    });
var c = n(971276);
let _ = r.A.Millis.DAY,
    E = r.A.Millis.HOUR,
    f = 5 * r.A.Millis.MINUTE,
    A = 30 * r.A.Millis.MINUTE,
    h = 5 * r.A.Millis.MINUTE,
    I = 12 * r.A.Millis.HOUR,
    p = 5 * r.A.Millis.MINUTE;
class m extends i.A {
    instantiatedAt = Date.now();
    initialFetchTimerId = null;
    initialQuestHomeHeroFetchTimerId = null;
    recurringFetchTimerId = null;
    lastFetchAttemptedAt = 0;
    lastQuestHomeHeroFetchAttemptedAt = 0;
    lastFetchedQuestForLocaleChangeAt = 0;
    hasHandledConnectionOpen = !1;
    _fetch(e) {
        (0, c.s)() &&
            !l.A.isFetchingCurrentQuests &&
            (a.A.addBreadcrumb({
                category: "quests.fetch",
                message: "QuestFetchManager._fetch triggered",
                data: {
                    callerSource: e,
                    storeSize: l.A.quests.size,
                    lastFetchedCurrentQuests: l.A.lastFetchedCurrentQuests,
                    msSinceLastFetch: Date.now() - l.A.lastFetchedCurrentQuests,
                    isFetchingCurrentQuests: l.A.isFetchingCurrentQuests,
                },
            }),
            (0, s.N1)());
    }
    handleQuestsFetchCurrentQuestsBegin = () => {
        this.lastFetchAttemptedAt = Date.now();
    };
    handleQuestsFetchQuestHomeHeroBegin = () => {
        this.lastQuestHomeHeroFetchAttemptedAt = Date.now();
    };
    handlePostConnectionOpen = () => {
        (window.clearTimeout(this.initialFetchTimerId),
            window.clearTimeout(this.initialQuestHomeHeroFetchTimerId),
            window.clearTimeout(this.recurringFetchTimerId),
            (this.recurringFetchTimerId = window.setInterval(async () => {
                if (
                    (Date.now() - this.lastFetchAttemptedAt > _ && this._fetch("post_connect_recurring"),
                    (0, c.s)() && Date.now() - this.lastQuestHomeHeroFetchAttemptedAt >= E - f)
                )
                    try {
                        await (0, s.Yf)();
                    } catch (e) {}
            }, A)));
        let e = (0, c.s)(),
            t = this.hasHandledConnectionOpen;
        this.hasHandledConnectionOpen = !0;
        let { questFetchJitterMs: n, questHomeHeroJitterMs: i } =
                t && e
                    ? (function (e) {
                          let { location: t } = e;
                          return u.getConfig({ location: t });
                      })({ location: "QuestFetchManager" })
                    : d,
            r = Math.floor(Math.random() * n);
        if (
            ((this.initialFetchTimerId = window.setTimeout(() => {
                Date.now() - l.A.lastFetchedCurrentQuests <= p || this._fetch("post_connect_initial");
            }, r)),
            e)
        ) {
            let e = r + Math.floor(Math.random() * i);
            this.initialQuestHomeHeroFetchTimerId = window.setTimeout(async () => {
                try {
                    await (0, s.Yf)();
                } catch (e) {}
            }, e);
        }
    };
    handleRunningGamesChange = () => {
        this.instantiatedAt + I > Date.now() ||
            l.A.lastFetchedCurrentQuests + I > Date.now() ||
            this._fetch("running_games");
    };
    handleUserSettingsProtoUpdate = (e) => {
        let { partial: t, settings: n, wasSaved: i } = e;
        !("localization" in n.proto) ||
            !t ||
            i ||
            Date.now() - this.lastFetchedQuestForLocaleChangeAt <= h ||
            ((this.lastFetchedQuestForLocaleChangeAt = Date.now()), this._fetch("user_settings"));
    };
    handleStartSession = () => {
        this.hasHandledConnectionOpen = !1;
    };
    handleLogout = () => {
        (window.clearTimeout(this.initialFetchTimerId),
            window.clearTimeout(this.initialQuestHomeHeroFetchTimerId),
            window.clearTimeout(this.recurringFetchTimerId),
            (this.lastFetchAttemptedAt = 0),
            (this.lastQuestHomeHeroFetchAttemptedAt = 0),
            (this.lastFetchedQuestForLocaleChangeAt = 0),
            (this.hasHandledConnectionOpen = !1));
    };
    actions = {
        QUESTS_FETCH_CURRENT_QUESTS_BEGIN: this.handleQuestsFetchCurrentQuestsBegin,
        QUESTS_FETCH_QUEST_HOME_HERO_BEGIN: this.handleQuestsFetchQuestHomeHeroBegin,
        POST_CONNECTION_OPEN: this.handlePostConnectionOpen,
        RUNNING_GAMES_CHANGE: this.handleRunningGamesChange,
        RUNNING_NON_GAMES_CHANGE: this.handleRunningGamesChange,
        USER_SETTINGS_PROTO_UPDATE: this.handleUserSettingsProtoUpdate,
        START_SESSION: this.handleStartSession,
        LOGOUT: this.handleLogout,
    };
}
let g = new m();
