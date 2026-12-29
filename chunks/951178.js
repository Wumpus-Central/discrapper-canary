n(938796);
let i = Object.freeze({
        APP_CHANNEL: 1,
        VOICE_CHANNEL: 2,
        PROFILE_WIDGET: 3,
        AUTOMOD: 4,
        BOT: 5,
        APPLICATION_COMMANDS: 6,
        OVERLAY: 7,
        ACTIVITY: 8,
    }),
    r = Object.freeze({ GUILD_COLLABORATION: 1, PUBLIC: 2, EXTERNAL_APP: 8 });
n.d(
    t,
    {},
    {
        Hv: function (e) {
            let t = e.supported_surfaces ?? [];
            return t.includes(i.APP_CHANNEL) || ("guild" === e.install_scope && 0 === t.length);
        },
        O8: function (e) {
            return !0 === e.has_full_access;
        },
        Um: function (e) {
            return ((e.flags ?? 0) & r.EXTERNAL_APP) != 0;
        },
        XE: function (e) {
            return ((e.flags ?? 0) & r.PUBLIC) != 0;
        },
        Zh: r,
        _7: function (e) {
            return null == e.preview_application_id || e.preview_application_id !== e.application_id;
        },
        _C: function (e) {
            let t = e?.original_owner_user_id ?? null;
            return null == t || t === e?.owner_user_id ? null : t;
        },
        pL: function (e) {
            return ((e.flags ?? 0) & r.GUILD_COLLABORATION) != 0;
        },
        q7: i,
    },
);
