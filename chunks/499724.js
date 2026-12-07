let i, r, a, s, l, o, d, c;
var u = n(855986),
    _ = n(894139),
    E = n(73153),
    A = n(617617),
    f = n(761821),
    h = n(46653),
    I = n(62838),
    p = n(873298);
let m = I.z.object({
        value: I.z.boolean(),
        source: I.z.enum([
            "legacy_proto",
            "legacy_default",
            "declarative",
            "declarative_sibling",
            "declarative_retired",
            "declarative_predecessor",
        ]),
        explicit: I.z.boolean(),
        inherited: I.z.boolean(),
        setting_id: I.z.number().int().positive(),
        source_setting_id: I.z.number().int().positive().nullable(),
        legacy_path: I.z.string().regex(/^[a-z][a-z_]*\.[a-z][a-z_]*$/),
    }),
    g = I.z.object({
        contract_version: I.z.literal(1),
        account_id: I.z.string(),
        arm: I.z.literal("treatment"),
        legacy_data_version: I.z.number().int().nonnegative(),
        declarative_data_version: I.z.number().int().nonnegative(),
        preferences: I.z
            .object({
                go_live: m,
                voice_channel_activity: m,
                friends_gaming: m,
                custom_status_update: m,
                friend_online: m,
                profile_updates: m,
                server_trending: m,
                reactions: m.extend({ value: I.z.number().int().min(0).max(2) }).optional(),
                summary_reminder: m,
                upcoming_server_event: m,
            })
            .strip(),
    });
function T(e, t, n) {
    return JSON.stringify(
        Object.entries(e.preferences).map((e) => {
            let [i, { legacy_path: r, setting_id: a }] = e,
                s = n?.[a];
            if (null != s)
                return "custom_status_update" === i
                    ? s.toggle
                        ? p.DQ.STATUS_PUSH_ENABLED
                        : p.DQ.STATUS_PUSH_DISABLED
                    : "reactions" === i
                      ? [p.Tz.NOTIFICATIONS_DISABLED, p.Tz.ONLY_DMS, p.Tz.NOTIFICATIONS_ENABLED][s.radio]
                      : { value: s.toggle };
            let [l, o] = r.split("."),
                d = o.replace(/_([a-z])/g, (e, t) => t.toUpperCase());
            return t[l.replace(/_([a-z])/g, (e, t) => t.toUpperCase())]?.[d];
        }),
    );
}
var S = n(355097);
let N = _.ej.create(),
    C = !1,
    O = 0,
    R = !1,
    L = !1,
    y = !1,
    D = 0,
    b = !1;
function v() {
    ((y = !1), (R = !0), (s = void 0), (L = !1));
}
function P() {
    return (
        null != i &&
        !R &&
        null != l &&
        a === l &&
        i.arm === (b ? "treatment" : "control") &&
        i.account_id === h.default.getId() &&
        (null != d || i.declarative_data_version >= (N.versions?.dataVersion ?? 0))
    );
}
function M(e) {
    return (
        null != d &&
        null != o &&
        o.snapshot === i &&
        o.dataVersion === A.A.settings.versions?.dataVersion &&
        o.fingerprint === e
    );
}
function U() {
    if (!P()) return !1;
    let e = T(i, A.A.settings);
    return r === e || M(e);
}
function w(e) {
    if (
        e.account_id !== h.default.getId() ||
        e.declarative_data_version < (N.versions?.dataVersion ?? 0) ||
        (i?.account_id === e.account_id && e.declarative_data_version < i.declarative_data_version) ||
        e.legacy_data_version < (A.A.settings.versions?.dataVersion ?? 0)
    )
        return !1;
    ((i = e),
        (O = Date.now()),
        (r = T(e, A.A.settings)),
        (a = l),
        (R = !1),
        (s = void 0),
        (L = !1),
        (o = null != d ? F(d) : void 0));
}
function G() {
    c?.timeout != null && (clearTimeout(c.timeout), (c.timeout = void 0));
}
function x() {
    (G(), (c = void 0));
}
function k(e) {
    let t = N.versions?.dataVersion ?? 0;
    return "proto" === e.versionSource
        ? t
        : null != i && i.account_id === h.default.getId()
          ? Math.max(t, i.declarative_data_version)
          : void 0;
}
function F(e) {
    return null != i && U()
        ? {
              snapshot: i,
              dataVersion: Math.max(i.legacy_data_version, A.A.settings.versions?.dataVersion ?? 0) + 1,
              fingerprint: T(i, A.A.settings, e.partialSettings.values),
          }
        : void 0;
}
function B(e, t) {
    let n = _.ej.clone(e.partialSettings);
    return (_.ej.mergePartial(n, t.partialSettings), n);
}
class V extends u.Ay.PersistedStore {
    static displayName = "NotifSettingsProtoStore";
    static persistKey = "NotifSettingsProtoStore-Cache";
    static migrations = [
        (e) =>
            null == e
                ? e
                : {
                      ...e,
                      offlineEditVersionSource: e.offlineEditVersionSource ?? "proto",
                      effectiveSettings: e.effectiveSettings,
                      effectiveFetchedAt: e.effectiveFetchedAt ?? 0,
                      effectiveSourceFingerprint: e.effectiveSourceFingerprint,
                      effectiveSettingsAssignment: e.effectiveSettingsAssignment,
                  },
    ];
    initialize(e) {
        (this.waitFor(h.default, A.A),
            (function (e) {
                var t;
                let n;
                if (null == e) return;
                ((t = e.effectiveSettings),
                    (i = (n = g.safeParse(t)).success && Object.keys(n.data.preferences).length > 0 ? n.data : void 0),
                    (O = e.effectiveFetchedAt ?? 0),
                    (r = e.effectiveSourceFingerprint),
                    (R =
                        null ==
                        (a =
                            "string" == typeof e.effectiveSettingsAssignment
                                ? e.effectiveSettingsAssignment
                                : void 0)));
                let s = (0, f.ii)(_.ej, e.proto ?? null);
                null != s && (N = s);
                let l = (0, f.ii)(_.ej, e.protoToSave ?? null);
                null != l &&
                    (c = {
                        partialSettings: l,
                        offlineEditDataVersion: e.offlineEditDataVersion ?? 0,
                        versionSource: "effective" === e.offlineEditVersionSource ? "effective" : "proto",
                    });
            })(e));
    }
    getState() {
        let e = {
                proto: (0, f.ob)(_.ej, N),
                effectiveSettings: i,
                effectiveFetchedAt: O,
                effectiveSourceFingerprint: r,
                effectiveSettingsAssignment: R ? void 0 : a,
            },
            t = d ?? c;
        if (null != t) {
            let n = null != d && null != c ? B(d, c) : t.partialSettings;
            ((e.protoToSave = (0, f.ob)(_.ej, n)),
                (e.offlineEditDataVersion = t.offlineEditDataVersion),
                (e.offlineEditVersionSource = t.versionSource));
        }
        return e;
    }
    get hasLoaded() {
        return C;
    }
    get pendingEdit() {
        return c;
    }
    get applyingEdit() {
        return d;
    }
    get isApplyingEdit() {
        return null != this.applyingEdit;
    }
    get hasValidEffectiveSettings() {
        return U();
    }
    get isEffectiveSettingsStale() {
        return !U() || Date.now() - O > 3e5;
    }
    get hasCompletedEffectiveSettingsFetch() {
        return y;
    }
    get isEffectiveSettingsLoading() {
        return L;
    }
    get isEffectiveSettingsScreenOpen() {
        return D > 0;
    }
    get effectiveSettingsScreenCount() {
        return D;
    }
    get isEffectiveTreatment() {
        return b;
    }
    get effectiveAssignment() {
        return l;
    }
    ownsEffectiveRequest(e) {
        return s === e;
    }
    getEffectiveSetting(e) {
        if (U()) return Object.values(i.preferences).find((t) => t.setting_id === e);
    }
    getOptimisticSetting(e) {
        return c?.partialSettings.values[e] ?? d?.partialSettings.values[e];
    }
    getOrCreatePendingEdit(e) {
        return (
            c ?? {
                partialSettings: _.ej.create(),
                offlineEditDataVersion: e ?? N.versions?.dataVersion ?? 0,
                versionSource: null != e ? "effective" : "proto",
            }
        );
    }
    get effectiveDataVersion() {
        return U() ? i?.declarative_data_version : void 0;
    }
    get dataVersion() {
        return N.versions?.dataVersion ?? 0;
    }
    getSetting(e) {
        return c?.partialSettings?.values[e] ?? d?.partialSettings?.values[e] ?? N.values[e];
    }
}
new V(E.h, {
    CONNECTION_OPEN: function (e) {
        let { notificationSettings: t } = e;
        ((s = void 0),
            (L = !1),
            null != t.declarativeSettings && (N = t.declarativeSettings),
            null != c && c.offlineEditDataVersion !== k(c) && x(),
            null != d && d.offlineEditDataVersion !== k(d) && (d = void 0),
            (C = !0));
    },
    CONNECTION_CLOSED: function () {
        if (c?.timeout == null) return !1;
        G();
    },
    NOTIFICATION_SETTINGS_UPDATE: function (e) {
        let { settings: t } = e,
            n = t.declarativeSettings;
        if (null == n) return !1;
        N = n;
    },
    DECLARATIVE_NOTIFICATION_SETTINGS_UPDATE: function (e) {
        let {
            declarativeSettings: t,
            resetApplyingEdit: n,
            resetAnyPending: i,
            effectiveSettings: r,
            effectiveSettingsAssignment: a,
        } = e;
        if ((null == t && null == n) || n !== d) return !1;
        if (null != r && r.declarative_data_version < (N.versions?.dataVersion ?? 0)) {
            d = void 0;
            return;
        }
        (null != t && (N = t), (d = void 0), null != r && null != a && a === l && w(r), i && x());
    },
    DECLARATIVE_NOTIFICATION_SETTINGS_EDIT: function (e) {
        let { edit: t, isApplying: n } = e;
        if (!0 === n)
            if (null != d) return !1;
            else ((o = F(t)), (d = t), (c = void 0));
        else c = t;
    },
    DECLARATIVE_NOTIFICATION_SETTINGS_EDIT_SKIPPED: function (e) {
        let { edit: t } = e;
        if (t !== d) return !1;
        d = void 0;
    },
    DECLARATIVE_NOTIFICATION_SETTINGS_EDIT_APPLY_FAILED: function (e) {
        let { edit: t, shouldAbandonEdit: n } = e;
        if (t !== d) return !1;
        (n ? x() : (c = null == c ? t : { ...c, partialSettings: B(t, c) }), (d = void 0));
    },
    LOGOUT: function () {
        ((N = _.ej.create()),
            x(),
            (d = void 0),
            (C = !1),
            (i = void 0),
            (O = 0),
            (r = void 0),
            (a = void 0),
            (R = !1),
            (s = void 0),
            (L = !1),
            (y = !1),
            (D = 0),
            (b = !1),
            (l = void 0),
            (o = void 0));
    },
    USER_SETTINGS_PROTO_UPDATE: (e) => {
        let { settings: t, partial: n, local: a } = e;
        if (null == i) return !1;
        let s = T(i, A.A.settings);
        if (r === s) return !1;
        if (!n && !a && t.type === S.oD.PRELOADED_USER_SETTINGS && P()) {
            let e = A.A.settings.versions?.dataVersion;
            if (null != e && e <= i.legacy_data_version) {
                ((r = s),
                    o?.snapshot === i && null != d && (o.fingerprint = T(i, A.A.settings, d.partialSettings.values)));
                return;
            }
            if (M(s)) return !1;
        }
        v();
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_START: (e) => {
        let { requestId: t } = e;
        ((s = t), (L = !0));
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_SUCCESS: (e) => {
        let { requestId: t, snapshot: n } = e;
        if (t !== s) return !1;
        ((y = !0), (L = !1), (s = void 0), w(n));
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_FETCH_FAILURE: (e) => {
        let { requestId: t } = e;
        if (t !== s) return !1;
        ((s = void 0), (L = !1), (y = !0));
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_SCREEN_OPEN: () => {
        D++;
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_SCREEN_CLOSE: () => {
        D = Math.max(0, D - 1);
    },
    EFFECTIVE_NOTIFICATION_SETTINGS_ARM_CHANGE: (e) => {
        let { enabled: t, assignment: n } = e,
            r = null != l && l !== n,
            s = null == n || a !== n,
            o = i?.arm !== (t ? "treatment" : "control");
        ((b = t), (l = n), (r || s || o) && v());
    },
});
