var i = n(435558),
    r = n(855986),
    l = n(73153),
    E = n(476931),
    a = n(679787),
    d = n(71393);
let S = {
    guildId: null,
    draftThemeSettings: null,
    draftEnabled: !1,
    originalThemeSettings: null,
    originalEnabled: !1,
    initialized: !1,
    isSaving: !1,
    saveError: null,
};
function u(e, t) {
    if ((0, i.isEqual)(e, S.originalThemeSettings) && t === S.originalEnabled) return !1;
    let n = (0, i.isEqual)(S.draftThemeSettings, S.originalThemeSettings) && S.draftEnabled === S.originalEnabled;
    return (
        (S = {
            ...S,
            originalThemeSettings: (0, a.z_)(e),
            originalEnabled: t,
            draftThemeSettings: n ? (0, a.z_)(e) : S.draftThemeSettings,
            draftEnabled: n ? t : S.draftEnabled,
        }),
        !0
    );
}
function s() {
    if (!S.initialized || null == S.guildId) return !1;
    let e = d.A.getGuild(S.guildId);
    return null != e && u(e.guildTheme?.themeSettings ?? null, e.guildTheme?.enabled ?? !1);
}
class o extends r.Ay.Store {
    static displayName = "GuildSettingsGuildThemeStore";
    initialize() {
        this.waitFor(d.A);
    }
    get guildId() {
        return S.guildId;
    }
    get draftThemeSettings() {
        return S.draftThemeSettings;
    }
    get draftEnabled() {
        return S.draftEnabled;
    }
    get originalThemeSettings() {
        return S.originalThemeSettings;
    }
    get originalEnabled() {
        return S.originalEnabled;
    }
    get isInitialized() {
        return S.initialized;
    }
    get isSaving() {
        return S.isSaving;
    }
    get saveError() {
        return S.saveError;
    }
    hasChanges() {
        return (
            !!S.initialized &&
            (S.draftEnabled !== S.originalEnabled || !(0, i.isEqual)(S.draftThemeSettings, S.originalThemeSettings))
        );
    }
    showNotice() {
        return this.hasChanges();
    }
}
let _ = new o(l.h, {
    GUILD_SETTINGS_GUILD_THEME_INIT: function (e) {
        let { guild: t } = e,
            n = (0, a.z_)(t.guildTheme?.themeSettings ?? null),
            i = t.guildTheme?.enabled ?? !1;
        return (
            (S = {
                guildId: t.id,
                draftThemeSettings: (0, a.z_)(n),
                draftEnabled: i,
                originalThemeSettings: n,
                originalEnabled: i,
                initialized: !0,
                isSaving: !1,
                saveError: null,
            }),
            !0
        );
    },
    GUILD_SETTINGS_GUILD_THEME_SET_ENABLED: function (e) {
        let { enabled: t } = e,
            n = t && null == S.draftThemeSettings ? (0, E.Qy)() : S.draftThemeSettings;
        return (
            !(S.draftEnabled === t && (0, i.isEqual)(S.draftThemeSettings, n)) &&
            ((S = { ...S, draftEnabled: t, draftThemeSettings: n, saveError: null }), !0)
        );
    },
    GUILD_SETTINGS_GUILD_THEME_SELECT_PRESET: function (e) {
        let { presetId: t } = e,
            n = { presetId: t, customUserThemeSettings: void 0 };
        return (
            !(S.draftEnabled && (0, i.isEqual)(S.draftThemeSettings, n)) &&
            ((S = { ...S, draftThemeSettings: n, draftEnabled: !0, saveError: null }), !0)
        );
    },
    GUILD_SETTINGS_GUILD_THEME_UPDATE_CUSTOM: function (e) {
        let { colors: t, gradientAngle: n, baseMix: r } = e,
            l = {
                presetId: void 0,
                customUserThemeSettings: { colors: [...t], gradientColorStops: [], gradientAngle: n, baseMix: r },
            };
        return (
            !(S.draftEnabled && (0, i.isEqual)(S.draftThemeSettings, l)) &&
            ((S = { ...S, draftThemeSettings: l, draftEnabled: !0, saveError: null }), !0)
        );
    },
    GUILD_SETTINGS_GUILD_THEME_RESET_DRAFT: function () {
        return (
            (S = {
                ...S,
                draftThemeSettings: (0, a.z_)(S.originalThemeSettings),
                draftEnabled: S.originalEnabled,
                saveError: null,
            }),
            !0
        );
    },
    GUILD_SETTINGS_GUILD_THEME_SAVE_START: function () {
        return ((S = { ...S, isSaving: !0, saveError: null }), !0);
    },
    GUILD_SETTINGS_GUILD_THEME_SAVE_SUCCESS: function (e) {
        let { guildId: t, guildTheme: n } = e;
        if (!S.initialized || S.guildId !== t) return !1;
        let i = (0, a.z_)(n?.themeSettings ?? null),
            r = n?.enabled ?? !1;
        return (
            (S = {
                ...S,
                draftThemeSettings: (0, a.z_)(i),
                draftEnabled: r,
                originalThemeSettings: i,
                originalEnabled: r,
                isSaving: !1,
                saveError: null,
            }),
            !0
        );
    },
    GUILD_SETTINGS_GUILD_THEME_SAVE_FAILURE: function (e) {
        let { guildId: t, error: n } = e;
        return !!S.initialized && S.guildId === t && ((S = { ...S, isSaving: !1, saveError: n }), !0);
    },
    CONNECTION_OPEN: s,
    GUILD_CREATE: s,
    GUILD_UPDATE: function (e) {
        let { guild: t } = e;
        if (!S.initialized || S.guildId !== t.id || void 0 === t.theme) return !1;
        let n = t.theme;
        return u((0, a.L8)(n ?? null), n?.enabled ?? !1);
    },
    GUILD_SETTINGS_CLOSE: function () {
        return (
            !!S.initialized &&
            ((S = {
                guildId: null,
                draftThemeSettings: null,
                draftEnabled: !1,
                originalThemeSettings: null,
                originalEnabled: !1,
                initialized: !1,
                isSaving: !1,
                saveError: null,
            }),
            !0)
        );
    },
});
n.d(t, {}, { A: _ });
