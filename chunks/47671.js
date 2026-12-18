let i, r;
var a = n(855986),
    s = n(73153),
    l = n(145359),
    o = n(967535),
    d = n(284016),
    u = n(973654),
    c = n(413599),
    _ = n(964404),
    E = n(253932),
    f = n(617617),
    A = n(859034),
    h = n(287809),
    I = n(927578),
    p = n(644235),
    m = n(385803),
    g = n(211824),
    T = n(185928);
let S = !0,
    N = !1;
function C(e) {
    return !(0, o.oB)(e.id) || null == h.default.getCurrentUser() || !(0, l.$X)(g.vB.CLIENT_THEME);
}
function O(e) {
    if (null == e) return;
    let t = m.ag[e];
    return null != t && C(t) ? t : void 0;
}
function R() {
    let e = E.eh.getSetting().backgroundGradientPresetId;
    return (0, o.oB)(e) ? O(e) : void 0;
}
function y() {
    (S && (i = R()), (N = !1));
}
function L() {
    let e = !1;
    if (null == i || N || C(i)) {
        if (null == i) {
            let t = R();
            null != t && ((i = t), (e = !0));
        }
    } else ((i = void 0), (e = !0));
    let t = !I.Ay.canUseClientThemes(h.default.getCurrentUser());
    if (t === S) return e;
    ((S = t), (N = !1));
}
function b() {
    let e = E.eh.getSetting().backgroundGradientPresetId;
    if (null == e) {
        if (null == i) return !1;
        i = void 0;
    } else {
        let t = O(e);
        if (t === i) return !1;
        i = t;
    }
}
function D() {
    return (0, A.v)();
}
function v() {
    return !0;
}
function P() {
    let e = E.eh.getSetting().backgroundGradientPresetId;
    if ((_.Ay.useSystemTheme !== T.Q_.ON || null == e || (0, A.v)() || (0, u.k7)(T.Q_.OFF), null == e)) {
        null != i && (i = void 0);
        return;
    }
    let t = m.ag[e];
    if (null != t) {
        if (!C(t)) {
            i = void 0;
            return;
        }
        i?.id !== t.id && (i = t);
    }
}
class M extends a.Ay.PersistedStore {
    static displayName = "ClientThemesBackgroundStore";
    static persistKey = "ClientThemesBackgroundStore";
    migrations = [(e) => ({ gradientPresetId: e?.gradientPreset?.id })];
    initialize(e) {
        ((N = !1),
            null != e && ((i = O(e.gradientPresetId)), (S = !0 !== e.canUseClientThemes)),
            this.waitFor(d.A, c.A, _.Ay, f.A, h.default),
            this.syncWith([h.default], L),
            this.syncWith([d.A], b));
    }
    getState() {
        return S
            ? !N && null != i && (0, o.oB)(i.id)
                ? { gradientPresetId: i.id }
                : {}
            : { gradientPresetId: i?.id, canUseClientThemes: !0 };
    }
    get gradientPreset() {
        if ((0, A.v)()) {
            let e = O(c.A.getSyncedClientTheme(c.A.systemTheme)?.backgroundGradientPresetId);
            return S ? (N ? i : null != e && (0, o.oB)(e.id) ? e : void 0) : e;
        }
        return null != i && (N || C(i)) ? i : void 0;
    }
    getLinearGradient() {
        return null == this.gradientPreset ? null : (0, p.FK)(this.gradientPreset);
    }
    get hasHiddenHexagonCampaignPreset() {
        let e = E.eh.getSetting().backgroundGradientPresetId;
        return (0, o.oB)(e) && null == this.gradientPreset;
    }
    get isPreview() {
        return S;
    }
    get isUpsellGradientPreview() {
        return N;
    }
    get mobilePendingThemeIndex() {
        return r;
    }
}
let U = new M(s.h, {
    UPDATE_BACKGROUND_GRADIENT_PRESET: function (e) {
        let { presetId: t } = e;
        if (((N = S && null != t && (!(0, o.oB)(t) || !!(0, l.$X)(g.vB.CLIENT_THEME))), null == t)) {
            i = void 0;
            return;
        }
        i = m.ag[t];
    },
    UPDATE_MOBILE_PENDING_THEME_INDEX: function (e) {
        let { mobileThemesIndex: t } = e;
        if (null == t) {
            r = void 0;
            return;
        }
        r = t;
    },
    RESET_PREVIEW_CLIENT_THEME: function (e) {
        ((i = S ? R() : void 0), (N = !1));
    },
    CLIENT_THEMES_EDITOR_CLOSE: y,
    LOGOUT: y,
    CACHE_LOADED: P,
    CONNECTION_OPEN: P,
    OVERLAY_INITIALIZE: P,
    SELECTIVELY_SYNCED_USER_SETTINGS_UPDATE: P,
    UNSYNCED_USER_SETTINGS_UPDATE: P,
    USER_SETTINGS_PROTO_UPDATE: P,
    SYSTEM_THEME_CHANGE: D,
    UPDATE_SYNCED_CLIENT_THEME: D,
    SET_SAME_AS_DEVICE_THEME_ENABLED: v,
    CLEAR_SYNCED_CLIENT_THEMES: v,
});
n.d(t, {}, { A: U });
