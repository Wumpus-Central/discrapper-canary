var i = n(492462),
    r = n(129230),
    a = n(780964),
    s = n(355097),
    l = n(652215);
let o = /[_\s]|%20/g;
function d(e) {
    return null == e ? "" : e.toLowerCase().replace(o, "-");
}
function u(e) {
    return Object.values(s.od).includes(e);
}
n.d(
    t,
    {},
    {
        T: function (e) {
            let t = e.split("/");
            return l.BVt.SETTINGS(t[0], t[1]);
        },
        parseSettingsUrl: function (e) {
            let { path: t, search: n } = e,
                [, , r, l] = t.split("?")[0].split("/"),
                o = d(r),
                c = [o, d(l)].filter(Boolean).join("/"),
                _ = {
                    [s.od.ACCOUNT]: a.WebUserSettings.ACCOUNT_PANEL,
                    [s.od.ACCOUNT_STANDING]: a.WebUserSettings.ACCOUNT_STANDING_PANEL,
                    [s.od.ACCOUNT_ACCOUNT_STANDING]: a.WebUserSettings.ACCOUNT_STANDING_PANEL,
                    [s.od.PROFILE_CUSTOMIZATION]: a.WebUserSettings.PROFILE_PANEL,
                    [s.od.CONTENT_AND_SOCIAL]: a.WebUserSettings.MESSAGING_PERMISSIONS_PANEL,
                    [s.od.CONNECTED_GAMES]: a.WebUserSettings.CONNECTED_GAMES_CATEGORY,
                    [s.od.CONTENT_AND_SOCIAL_CONNECTED_GAMES]: a.WebUserSettings.CONNECTED_GAMES_CATEGORY,
                    [s.od.DATA_AND_PRIVACY]: a.WebUserSettings.DATA_AND_PRIVACY_PANEL,
                    [s.od.PRIVACY_AND_SAFETY]: a.WebUserSettings.DATA_AND_PRIVACY_PANEL,
                    [s.od.FAMILY_CENTER]: a.WebUserSettings.FAMILY_CENTER_PANEL,
                    [s.od.SESSIONS]: a.WebUserSettings.SESSIONS_PANEL,
                    [s.od.AUTHORIZED_APPS]: a.WebUserSettings.AUTHORIZED_APPS_CATEGORY,
                    [s.od.CONNECTIONS]: a.WebUserSettings.CONNECTIONS_CATEGORY,
                    [s.od.CLIPS]: a.WebUserSettings.CLIPS_PANEL,
                    [s.od.PREMIUM]: a.WebUserSettings.NITRO_PANEL,
                    [s.od.GUILD_BOOSTING]: a.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL,
                    [s.od.SUBSCRIPTIONS]: a.WebUserSettings.SUBSCRIPTIONS_PANEL,
                    [s.od.SUBSCRIPTIONS_ROLE_SUBSCRIPTIONS]: a.WebUserSettings.SUBSCRIPTIONS_PANEL,
                    [s.od.INVENTORY]: a.WebUserSettings.GIFT_PANEL,
                    [s.od.BILLING]: a.WebUserSettings.BILLING_PANEL,
                    [s.od.APPEARANCE]: a.WebUserSettings.APPEARANCE_PANEL,
                    [s.od.ACCESSIBILITY]: a.WebUserSettings.ACCESSIBILITY_PANEL,
                    [s.od.VOICE]: a.WebUserSettings.VOICE_AND_VIDEO_PANEL,
                    [s.od.POGGERMODE]: a.WebUserSettings.POGGERMODE_PANEL,
                    [s.od.TEXT]: a.WebUserSettings.APPEARANCE_MESSAGES_CATEGORY,
                    [s.od.NOTIFICATIONS]: a.WebUserSettings.NOTIFICATIONS_PANEL,
                    [s.od.EMAILS]: a.WebUserSettings.NOTIFICATIONS_EMAIL_CATEGORY,
                    [s.od.NOTIFICATIONS_EMAILS]: a.WebUserSettings.NOTIFICATIONS_EMAIL_CATEGORY,
                    [s.od.KEYBINDS]: a.WebUserSettings.SYSTEM_CUSTOM_KEYBINDS_CATEGORY,
                    [s.od.SYSTEM]: a.WebUserSettings.SYSTEM_PANEL,
                    [s.od.LANGUAGE]: a.WebUserSettings.LANGUAGE_AND_TIME_PANEL,
                    [s.od.WINDOWS]: a.WebUserSettings.SYSTEM_PANEL,
                    [s.od.LINUX]: a.WebUserSettings.SYSTEM_PANEL,
                    [s.od.STREAMER_MODE]: a.WebUserSettings.STREAMER_MODE_CATEGORY,
                    [s.od.ADVANCED]: a.WebUserSettings.DEVELOPER_PANEL,
                    [s.od.ACTIVITY_PRIVACY]: a.WebUserSettings.ACTIVITY_PRIVACY_PANEL,
                    [s.od.REGISTERED_GAMES]: a.WebUserSettings.REGISTERED_GAMES_PANEL,
                    [s.od.OVERLAY]: a.WebUserSettings.OVERLAY_PANEL,
                    [s.od.EXPERIMENTS]: a.WebUserSettings.EXPERIMENTS_PANEL,
                    [s.od.DEVELOPER_OPTIONS]: a.WebUserSettings.DEVELOPER_OPTIONS_PANEL,
                };
            return {
                target: (u(c) ? _[c] : void 0) ?? (u(o) ? _[o] : void 0),
                path: c,
                params: (0, i.qg)(n ?? location.search),
            };
        },
        trackParseSettingsUrl: function (e, t) {
            let { target: n, path: i } = e;
            null == n
                ? r.default.track(l.HAw.USER_SETTINGS_URL_PARSING_FAILED, {
                      user_settings_url_origin: t,
                      user_settings_url_path: i,
                  })
                : r.default.track(l.HAw.USER_SETTINGS_URL_PARSED, {
                      user_settings_url_path: i,
                      user_settings_url_origin: t,
                  });
        },
    },
);
