r.d(t, { A: () => O });
var n = r(115560),
    a = r(855986),
    i = r(73153),
    s = r(46653),
    o = r(610708),
    l = r(825467),
    c = r(243586),
    d = r(611441),
    u = r(218811),
    h = r(368371),
    f = r(235412),
    y = r(398207);
r(624323);
let p = new WeakSet();
function m(e) {
    return (
        (0, l.n)(e) &&
        "string" == typeof e.messageId &&
        Number.isSafeInteger(e.rev) &&
        Number(e.rev) >= 0 &&
        "string" == typeof e.by &&
        "string" == typeof e.hash &&
        "string" == typeof e.attachment &&
        (null == e.editedAt || "string" == typeof e.editedAt)
    );
}
function g(e) {
    return {
        ...e,
        accounts: Object.fromEntries(
            Object.entries(e.accounts).map((e) => {
                let [t, r] = e;
                return [
                    t,
                    (function (e) {
                        let { lastMerged: t, confirmed: r, ...n } = e;
                        return (
                            "lastMerged" in e && (n.lastMerged = null == t ? t : (0, y.zq)(t)),
                            "confirmed" in e && (n.confirmed = null == r ? r : (0, y.zq)(r)),
                            n
                        );
                    })(r),
                ];
            }),
        ),
    };
}
let w = { clientId: (0, n.A)(), accounts: {} },
    v = { clientId: w.clientId, accounts: {} },
    b = new Map(),
    E = new Map(),
    A = { rawBytes: 0, compressedBytes: 0, recordCount: 0, revision: 0, attachmentDownloads: 0 };
function I(e, t) {
    v = g((w = { ...w, accounts: { ...w.accounts, [e]: { ...(w.accounts[e] ?? { enabled: !0 }), ...t } } }));
}
function S(e) {
    if (!(0, l.n)(e) || 0 !== Object.keys(e).length)
        return (0, l.n)(e) && (0, l.n)(e.accounts)
            ? {
                  ...e,
                  accounts: Object.fromEntries(
                      Object.entries(e.accounts).map((e) => {
                          let [t, r] = e;
                          if (
                              !(0, l.n)(r) ||
                              (null != r.stagedMessageId && "string" != typeof r.stagedMessageId) ||
                              (null != r.publishedHash && "string" != typeof r.publishedHash)
                          )
                              return [t, r];
                          let { stagedMessageId: n, publishedHash: a, ...i } = r;
                          return [
                              t,
                              {
                                  ...i,
                                  legacyMessageIds: i.legacyMessageIds ?? (null == n ? [] : [n]),
                                  hasPublishedLegacy: i.hasPublishedLegacy ?? null != a,
                              },
                          ];
                      }),
                  ),
              }
            : e;
}
class C extends a.Ay.DeviceSettingsStore {
    static displayName = "CapSyncStore";
    static persistKey = "CapSync";
    static migrations = [S];
    setPersistence(e) {
        this.externalPersistence = e;
    }
    async persistExternal(e, t, r) {
        try {
            if ((await this.externalPersistence(e), r !== this.persistenceGeneration)) return;
            ((this.persistedState = t), (0, c.mo)("sync"));
        } catch (e) {
            if (r !== this.persistenceGeneration) return;
            (0, o.km)(
                "sync",
                `Cap could not save sync state in IndexedDB: ${e instanceof Error ? e.message : "Storage unavailable"}. Pending changes remain in memory.`,
                e,
                () => this.persist(),
            );
        }
    }
    async writeSnapshot(e, t, r) {
        try {
            await this.persistExternal(e, t, r);
        } finally {
            r === this.persistenceGeneration &&
                ((this.writing = void 0), this.persistedState === t && w !== t && this.persist());
        }
    }
    persist() {
        if (
            this.hydrated &&
            !this.readOnly &&
            this.persistedState !== w &&
            null != this.externalPersistence &&
            null == this.writing
        ) {
            let e = w;
            this.writing = this.writeSnapshot(v, e, this.persistenceGeneration);
        }
    }
    persistLegacy() {
        try {
            (super.persist(), (this.persistedState = w), (0, c.mo)("sync"));
        } catch (e) {
            (0, o.km)("sync", "Cap could not save sync settings on this device.", e);
        }
    }
    initialize(e) {
        var t, r;
        let a, i, o, c, d, A;
        ((this.hydrated = !1),
            (this.persistedState = void 0),
            (this.writing = void 0),
            (this.persistenceGeneration = (this.persistenceGeneration ?? 0) + 1),
            E.clear(),
            b.clear(),
            this.waitFor(s.default),
            this.syncWith([s.default], () => !0),
            (t = e ?? { clientId: (0, n.A)(), accounts: {} }),
            (i =
                "string" == typeof (a = (0, l.n)(t) ? t : {}).clientId && a.clientId.length > 0
                    ? a.clientId
                    : (0, n.A)()),
            (o = (0, l.n)(a.accounts) ? a.accounts : {}),
            (c = !(0, l.n)(t) || !(0, l.n)(a.accounts) || !(0, u.k9)({ ...a, accounts: {} })),
            (d = Object.values(o).some(
                (e) =>
                    (0, l.n)(e) &&
                    (0, l.n)(e.document) &&
                    "number" == typeof e.document.schemaVersion &&
                    e.document.schemaVersion > 5,
            )),
            (A = {
                ...a,
                clientId: i,
                accounts: Object.fromEntries(
                    Object.entries(o).map((e) => {
                        let [t, r] = e;
                        return (0, u.yD)(r, t) &&
                            (function (e, t) {
                                if (!(0, l.n)(e) || "boolean" != typeof e.enabled) return !1;
                                for (let t of [
                                    "syncOnBlur",
                                    "migrationComplete",
                                    "hasPublishedLegacy",
                                    "resetRequested",
                                ])
                                    if (void 0 !== e[t] && "boolean" != typeof e[t]) return !1;
                                for (let t of ["channelId", "messageId"])
                                    if (void 0 !== e[t] && "string" != typeof e[t]) return !1;
                                for (let t of ["lastWriteAt", "lastSyncedAt", "firstDirtyAt", "retryAt"]) {
                                    let r = "lastWriteAt" === t && -3e4 === e[t];
                                    if (void 0 !== e[t] && (!Number.isFinite(e[t]) || (0 > Number(e[t]) && !r)))
                                        return !1;
                                }
                                if (
                                    (void 0 !== e.intervalMinutes &&
                                        ![null, 1, 5, 15, 30].includes(e.intervalMinutes)) ||
                                    (void 0 !== e.legacyMessageIds &&
                                        (!Array.isArray(e.legacyMessageIds) ||
                                            e.legacyMessageIds.some((e) => "string" != typeof e))) ||
                                    (null != e.lastMerged && !m(e.lastMerged)) ||
                                    (null != e.confirmed && !m(e.confirmed))
                                )
                                    return !1;
                                if (void 0 !== e.payloadMetrics) {
                                    if (!(0, l.n)(e.payloadMetrics)) return !1;
                                    for (let t of ["rawBytes", "compressedBytes", "recordCount"])
                                        if (
                                            !Number.isSafeInteger(e.payloadMetrics[t]) ||
                                            0 > Number(e.payloadMetrics[t])
                                        )
                                            return !1;
                                }
                                if (
                                    void 0 !== e.lastRemote &&
                                    (!(0, l.n)(e.lastRemote) ||
                                        !Number.isSafeInteger(e.lastRemote.rev) ||
                                        0 > Number(e.lastRemote.rev) ||
                                        !Number.isSafeInteger(e.lastRemote.size) ||
                                        0 > Number(e.lastRemote.size) ||
                                        "string" != typeof e.lastRemote.by ||
                                        "string" != typeof e.lastRemote.hash ||
                                        (null != e.lastRemote.updatedAt && "string" != typeof e.lastRemote.updatedAt))
                                )
                                    return !1;
                                try {
                                    return (
                                        void 0 !== e.document && (0, f.kE)(JSON.stringify(e.document), t),
                                        void 0 !== e.pending &&
                                            (0, f.kE)(JSON.stringify({ ...(0, f.z5)(t, 0), records: e.pending }), t),
                                        !0
                                    );
                                } catch {
                                    return !1;
                                }
                            })(r, t)
                            ? [
                                  t,
                                  (function (e) {
                                      let { lastMerged: t, confirmed: r, ...n } = e,
                                          a = { ...n, ...(-3e4 === n.lastWriteAt ? { lastWriteAt: 0 } : {}) };
                                      return (
                                          "lastMerged" in e && (a.lastMerged = null == t ? t : (0, y.h3)(t)),
                                          "confirmed" in e && (a.confirmed = null == r ? r : (0, y.h3)(r)),
                                          a
                                      );
                                  })(r),
                              ]
                            : ((c = !0), [t, { enabled: !1 }]);
                    }),
                ),
            }),
            (!(!c || (0, h.k)("CapSync", a)) || d) && p.add(A),
            (w = A),
            (this.readOnly = ((r = w), p.has(r))),
            (v = g(w)),
            (this.hydrated = !0));
    }
    getUserAgnosticState() {
        return v;
    }
    isReadOnly() {
        return !0 === this.readOnly;
    }
    getClientId() {
        return w.clientId;
    }
    getAccount() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s.default.getId();
        return null == e ? void 0 : w.accounts[e];
    }
    isEnabled() {
        return this.getAccount()?.enabled !== !1;
    }
    getPreferences() {
        let e = this.getAccount();
        return {
            intervalMinutes: e?.intervalMinutes === void 0 ? 5 : e.intervalMinutes,
            syncOnBlur: e?.syncOnBlur !== !1,
        };
    }
    getMetrics() {
        let e = E.get(s.default.getId() ?? "");
        if (null != e) return e;
        let t = this.getAccount();
        return {
            ...A,
            ...t?.payloadMetrics,
            remote: t?.lastRemote,
            remoteChecked: t?.lastRemote != null,
            lastSyncedAt: t?.lastSyncedAt,
            revision: t?.lastMerged?.rev ?? 0,
            lastWriter: t?.lastMerged?.by,
        };
    }
    getStatus() {
        return b.get(s.default.getId() ?? "") ?? "Not synced yet";
    }
}
let O = new C(
    i.h,
    (0, o.Lb)("CapSyncStore", {
        [d.T.ENABLED_SET]: (e) => {
            let { userId: t, enabled: r } = e;
            return I(t, { enabled: r });
        },
        [d.T.PREFERENCES_SET]: (e) => {
            let { userId: t, update: r } = e;
            return I(t, r);
        },
        [d.T.ACCOUNT_SAVE]: (e) => {
            let { userId: t, update: r } = e;
            return I(t, r);
        },
        [d.T.METRICS_UPDATE]: (e) => {
            let { userId: t, update: r } = e;
            if (
                (E.set(t, {
                    ...(E.get(t) ?? {
                        ...A,
                        ...w.accounts[t]?.payloadMetrics,
                        revision: w.accounts[t]?.lastMerged?.rev ?? 0,
                        lastWriter: w.accounts[t]?.lastMerged?.by,
                    }),
                    ...r,
                }),
                "rawBytes" in r || "compressedBytes" in r || "recordCount" in r)
            ) {
                let e = E.get(t);
                I(t, {
                    payloadMetrics: {
                        rawBytes: e.rawBytes,
                        compressedBytes: e.compressedBytes,
                        recordCount: e.recordCount,
                    },
                });
            }
            ("remote" in r && I(t, { lastRemote: r.remote }),
                "lastSyncedAt" in r && I(t, { lastSyncedAt: r.lastSyncedAt }));
        },
        [d.T.STATUS_SET]: (e) => {
            let { userId: t, status: r } = e;
            b.set(t, r);
        },
    }),
);
