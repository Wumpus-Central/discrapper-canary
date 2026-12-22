n.d(t, { v5: () => c, AY: () => _, Ay: () => m });
var i,
    r,
    a = n(435558),
    s = n(855986),
    l = n(451988),
    o = n(73153),
    d = n(46653),
    u = n(679787),
    c = (((i = {}).GUILD_SETTINGS = "guild_settings"), (i.PERK_MODAL = "perk_modal"), i),
    _ = (((r = {}).GUILD_SETTINGS = "guild_settings"), (r.PREVIEW_PANEL = "preview_panel"), r);
let E = new l.Ep();
function f() {
    return {
        guildId: null,
        draft: null,
        original: null,
        draftEnabled: !1,
        originalEnabled: !1,
        origin: null,
        owner: null,
        isSaving: !1,
        isAwaitingGuildUpdate: !1,
        saveError: null,
    };
}
let A = f();
function h() {
    E.stop();
}
function I() {
    return (null != A.guildId || !!E.isStarted()) && (h(), (A = f()), !0);
}
class p extends s.Ay.Store {
    static displayName = "GuildThemePreviewStore";
    initialize() {
        this.waitFor(d.default);
    }
    get guildId() {
        return A.guildId;
    }
    get draft() {
        return A.draft;
    }
    get original() {
        return A.original;
    }
    get draftEnabled() {
        return A.draftEnabled;
    }
    get originalEnabled() {
        return A.originalEnabled;
    }
    get origin() {
        return A.origin;
    }
    get owner() {
        return A.owner;
    }
    get isActive() {
        return null != A.guildId;
    }
    get isSaving() {
        return A.isSaving;
    }
    get isAwaitingGuildUpdate() {
        return A.isAwaitingGuildUpdate;
    }
    get saveError() {
        return A.saveError;
    }
    hasChanges() {
        return null != A.guildId && (A.draftEnabled !== A.originalEnabled || !(0, a.isEqual)(A.draft, A.original));
    }
}
let m = new p(o.h, {
    GUILD_THEME_PREVIEW_START: function (e) {
        let { guildId: t, draft: n, original: i, draftEnabled: r, originalEnabled: a, origin: s, owner: l } = e;
        (h(),
            (A = {
                guildId: t,
                draft: (0, u.z_)(n),
                original: (0, u.z_)(i),
                draftEnabled: r,
                originalEnabled: a,
                origin: s,
                owner: l ?? A.owner,
                isSaving: !1,
                isAwaitingGuildUpdate: !1,
                saveError: null,
            }));
    },
    GUILD_THEME_PREVIEW_SELECT_PRESET: function (e) {
        let { presetId: t } = e;
        if (null == A.guildId) return !1;
        let n = { presetId: t, customUserThemeSettings: void 0 };
        return (
            (!(0, a.isEqual)(A.draft, n) || !A.draftEnabled) &&
            (h(), (A = { ...A, draft: n, draftEnabled: !0, isAwaitingGuildUpdate: !1, saveError: null }), !0)
        );
    },
    GUILD_THEME_PREVIEW_UPDATE_CUSTOM: function (e) {
        let { colors: t, gradientAngle: n, baseMix: i } = e;
        if (null == A.guildId) return !1;
        let r = {
            presetId: void 0,
            customUserThemeSettings: { colors: [...t], gradientColorStops: [], gradientAngle: n, baseMix: i },
        };
        return (
            (!(0, a.isEqual)(A.draft, r) || !A.draftEnabled) &&
            (h(), (A = { ...A, draft: r, draftEnabled: !0, isAwaitingGuildUpdate: !1, saveError: null }), !0)
        );
    },
    GUILD_THEME_PREVIEW_TRANSFER_OWNERSHIP: function (e) {
        let { owner: t } = e;
        return null != A.guildId && A.owner !== t && ((A = { ...A, owner: t }), !0);
    },
    GUILD_THEME_PREVIEW_END: I,
    GUILD_THEME_PREVIEW_SAVE_START: function () {
        (h(), (A = { ...A, isSaving: !0, isAwaitingGuildUpdate: !1, saveError: null }));
    },
    GUILD_THEME_PREVIEW_SAVE_SUCCESS: function (e) {
        let { guildId: t, guildTheme: n } = e;
        if (null == A.guildId || t !== A.guildId) return !1;
        let i = n?.themeSettings ?? null,
            r = n?.enabled ?? !1;
        return (
            (A = {
                ...A,
                draft: (0, u.z_)(i),
                original: (0, u.z_)(i),
                draftEnabled: r,
                originalEnabled: r,
                isSaving: !1,
                isAwaitingGuildUpdate: !0,
                saveError: null,
            }),
            h(),
            E.start(1e4, () => {
                A.isAwaitingGuildUpdate && o.h.dispatch({ type: "GUILD_THEME_PREVIEW_END" });
            }),
            !0
        );
    },
    GUILD_THEME_PREVIEW_SAVE_FAILURE: function (e) {
        let { guildId: t, error: n } = e;
        return (
            null != A.guildId &&
            t === A.guildId &&
            (h(), (A = { ...A, isSaving: !1, isAwaitingGuildUpdate: !1, saveError: n }), !0)
        );
    },
    GUILD_SETTINGS_GUILD_THEME_SAVE_SUCCESS: function (e) {
        let { guildId: t } = e;
        return null != A.guildId && t === A.guildId && I();
    },
    USER_SETTINGS_MODAL_OPEN: I,
    CHANNEL_SELECT: function (e) {
        let { guildId: t } = e;
        return null != A.guildId && t !== A.guildId && (I(), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        return null != A.guildId && t.id === A.guildId && (I(), !0);
    },
    GUILD_MEMBER_REMOVE: function (e) {
        let { guildId: t, user: n } = e;
        return n.id === d.default.getId() && null != A.guildId && t === A.guildId && (I(), !0);
    },
    GUILD_UPDATE: function (e) {
        var t;
        let n,
            i,
            { guild: r } = e;
        return (
            !!A.isAwaitingGuildUpdate &&
            null != A.guildId &&
            r.id === A.guildId &&
            void 0 !== r.theme &&
            ((t = (0, u.UW)(r.theme)),
            (n = t?.enabled ?? !1),
            (i = t?.themeSettings ?? null),
            !!(n === A.originalEnabled && (0, a.isEqual)(i, A.original)) && (I(), !0))
        );
    },
    LOGOUT: I,
});
