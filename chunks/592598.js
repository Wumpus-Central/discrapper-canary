var i = n(855986),
    r = n(73153),
    a = n(373954),
    s = n(403362),
    l = n(93465),
    o = n(672396);
function d() {
    return { gameSettings: {}, notificationSettings: new Set() };
}
let u = d();
function c(e) {
    switch (e) {
        case o.KS.TextChat:
            return l.M.TEXT_CHAT;
        case o.KS.WelcomeNudge:
            return l.M.WELCOME_GENERAL;
        case o.KS.GoLiveNudge:
        case o.KS.GoLiveNonVoiceNudge:
            return l.M.GO_LIVE_NUDGE;
        case o.KS.NowPlayingNotification:
            return l.M.NOW_PLAYING;
        case o.KS.ClipsReminderNotification:
        case o.KS.ClipsNotification:
        case o.KS.ClipsDebugFeaturesEnabled:
        case o.KS.ClipsDebugAutoSignal:
        case o.KS.ClipsDebugSaveSuccess:
        case o.KS.ClipsDebugSaveError:
        case o.KS.ClipsDebugSaveNoOp:
        case o.KS.ClipsDebugSaveTimeout:
            return l.M.CLIPS;
        case o.KS.RequestToStream:
            return l.M.REQUEST_TO_STREAM;
        case o.KS.ActivityUserJoin:
        case o.KS.ActivityInvite:
        case o.KS.SendGameInvitesNotification:
            return l.M.GAME_ACTIVITY;
        case o.KS.IncomingCall:
        case o.KS.NewsNudge:
        case o.KS.OverlayCrashed:
            return null;
        default:
            (0, s.xb)(e);
    }
}
class _ extends i.Ay.PersistedStore {
    static displayName = "OverlaySettingsStore";
    static persistKey = "OverlaySettingsStore";
    initialize(e) {
        let t = d();
        ((u = { ...t, ...(e ?? {}), notificationSettings: new Set(e?.notificationSettings ?? t.notificationSettings) }),
            this.waitFor(a.default));
    }
    getInitialOverlayState() {
        return {
            gameSettings: Object.fromEntries(
                Object.entries(u.gameSettings).map((e) => {
                    let [t, n] = e;
                    return [t, { limitedInteractionOverride: n.limitedInteractionOverride ?? null }];
                }),
            ),
            notificationSettings: Array.from(u.notificationSettings),
        };
    }
    getState() {
        return u;
    }
    isLimitedInteractionOverrideEnabled(e) {
        return null != e && (u.gameSettings[e]?.limitedInteractionOverride ?? !1);
    }
    isNotificationDisabledBySetting(e) {
        return u.notificationSettings.has(e);
    }
    isNotificationDisabled(e) {
        let t = c(e);
        return null != t && u.notificationSettings.has(t);
    }
    getDisabledNotifications() {
        return u.notificationSettings;
    }
    getDisabledSettingByNotificationType(e) {
        return c(e);
    }
}
let E = new _(r.h, {
    LOGOUT: function () {
        u = d();
    },
    OVERLAY_SET_LIMITED_INTERACTION_OVERRIDE: function (e) {
        let { applicationId: t, enabled: n } = e;
        return ((u.gameSettings[t] = { limitedInteractionOverride: n }), !0);
    },
    OVERLAY_SET_NOTIFICATION_DISABLED_SETTING: function (e) {
        let { setting: t, disabled: n } = e;
        return (
            n ? u.notificationSettings.add(t) : u.notificationSettings.delete(t),
            (u.notificationSettings = new Set(u.notificationSettings)),
            !0
        );
    },
    OVERLAY_INITIALIZE: function (e) {
        let { overlayNotificationSettings: t } = e;
        u.notificationSettings = new Set(t.notificationSettings);
        let n = Object.fromEntries(
            Object.entries(t.gameSettings)
                .filter((e) => {
                    let [t, n] = e;
                    return null != n.limitedInteractionOverride;
                })
                .map((e) => {
                    let [t, n] = e;
                    return [t, { limitedInteractionOverride: n.limitedInteractionOverride ?? void 0 }];
                }),
        );
        u.gameSettings = { ...u.gameSettings, ...n };
    },
});
n.d(t, {}, { A: E });
