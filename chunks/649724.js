r.d(t, { A: () => x });
var s = r(855986),
    n = r(506774),
    a = r(73153),
    l = r(626584),
    i = r(243586);
r(964725);
var u = r(605910),
    d = r(438049),
    o = r(610708);
let c = { indexedDB: 1, version: 4 };
var p = r(218811);
r(321073);
var h = r(747489),
    f = r(771754),
    g = r(414782),
    m = r(368371),
    v = r(825467),
    b = r(148160);
function k() {
    return (0, b.J4)({
        getRaw: (e) => n.w.getRaw(e),
        setRaw: (e, t) => n.w.setRaw(e, t),
        remove: (e) => n.w.remove(e),
        keys: () => n.w.keys(),
    });
}
function I(e) {
    let t;
    try {
        let r = { sourceRaw: null, journals: [] };
        if (
            ((t = (function (e, t) {
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
                    s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
                for (;;) {
                    let n = t.getRaw("CapLocalStore"),
                        a = (0, f.u)(t, h.I, r),
                        l = null == n ? e : (0, g.J4)(JSON.parse(n))._state;
                    if (0 === a.length && (null == l || !("recordStorage" in (0, g.J4)(l))))
                        return (s({ sourceRaw: n, journals: [] }), l);
                    try {
                        let r = null == n ? void 0 : (0, g.J4)(JSON.parse(n)),
                            l = null == r ? e : r._state,
                            i = null != l && "recordStorage" in (0, g.J4)(l) ? (0, h.$V)(l) : void 0,
                            u = [];
                        if (null == i) {
                            let e = new g.vV(h.jy),
                                t = l ?? { version: 3, users: {} };
                            if (3 !== (0, g.J4)(t).version)
                                throw Error("Cannot recover pending records into a newer Cap schema");
                            (((i = (0, h.dR)()).applied =
                                null == r
                                    ? []
                                    : (function (e) {
                                          let t = (0, g.J4)(e)._capJournalApplied;
                                          if (null == t) return [];
                                          if (
                                              !Array.isArray(t) ||
                                              t.some((e) => "string" != typeof e || !e.startsWith(f.Q))
                                          )
                                              throw Error("Invalid Cap snapshot journal list");
                                          return t;
                                      })(r)),
                                u.push(e.plan(void 0, (0, g.J4)(t))));
                        }
                        u.push(...(0, h.W6)(i, a));
                        let d = (0, h.PK)(i, u),
                            o = (0, h.PF)(d.updated, { ...t, getRaw: (e) => d.staged.get(e) ?? t.getRaw(e) });
                        if (n === t.getRaw("CapLocalStore"))
                            return (s({ sourceRaw: n, journals: a.map((e) => e.key) }), o);
                    } catch (e) {
                        if (n === t.getRaw("CapLocalStore")) throw e;
                    }
                }
            })(e, k(), p.ci, (e) => {
                r = e;
            })),
            t?.version != null && t.version > 3)
        )
            throw Error("Unsupported Cap account schema");
        let s = (0, v.n)(t?.users) ? t.users : {};
        for (let e of Object.values(s))
            if ((0, v.n)(e) && (0, v.n)(e.threadDetails)) {
                for (let t of Object.values(e.threadDetails))
                    if (
                        (0, v.n)(t) &&
                        "number" == typeof t.version &&
                        (!Number.isSafeInteger(t.version) || t.version < 0 || t.version > 22)
                    )
                        throw Error("Unsupported Cap Details schema");
            }
        let n = t?.version === 3 && (!(0, v.n)(t.users) || Object.values(s).some((e) => !(0, p.Sl)(e)));
        if (n && !(0, m.k)("CapLocalStore", t)) throw Error("Unable to preserve Cap data before migration");
        if (
            t?.version === 3 &&
            Object.values(s).every(
                (e) => (0, p.Sl)(e) && Object.values(e.threadDetails).every((e) => 22 === e.version),
            ) &&
            null != t
        )
            return { snapshot: t, ...r };
        let a = (0, d.J)(t);
        if (Object.values(a.users).some((e) => !(0, p.Sl)(e)) && !n && !(0, m.k)("CapLocalStore", t))
            throw Error("Unable to preserve Cap data before repair");
        let l = Object.fromEntries(
            Object.entries(a.users).map((e) => {
                let [t, r] = e;
                return [t, (0, p.Sl)(r) ? r : (0, p.kz)(r, u.Jo)];
            }),
        );
        return { snapshot: { ...a, users: l }, ...r };
    } catch (r) {
        return ((0, o.f3)("Unable to migrate Cap account data", r), { migrationFailed: !0, snapshot: t ?? e });
    }
}
function A(e) {
    if (null == e) return { migrationFailed: !0, snapshot: e };
    if ("migrationFailed" in e) return e;
    let t = "snapshot" in e ? e.snapshot : e;
    if (!(0, n.t)()) return t;
    try {
        let r = "journals" in e ? e.journals : [],
            s = "sourceRaw" in e ? e.sourceRaw : n.w.getRaw("CapLocalStore");
        return (function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : t.getRaw("CapLocalStore"),
                n = new g.vV(h.jy),
                { updated: a, staged: l } = (0, h.PK)((0, h.dR)(), [n.plan(void 0, e)]);
            a.applied = r;
            let i = [];
            try {
                for (let [e, r] of l) (t.setRaw(e, r), i.push(e));
            } catch (e) {
                for (let e of i) t.remove(e);
                throw e;
            }
            return { recordStorage: a, sourceRaw: s };
        })(t, k(), r, s);
    } catch (r) {
        return (
            (0, o.f3)("Unable to migrate Cap record storage", r),
            {
                migrationFailed: !0,
                snapshot: t,
                sourceRaw: "sourceRaw" in e ? e.sourceRaw : void 0,
                journals: "journals" in e ? e.journals : [],
            }
        );
    }
}
function S(e) {
    return null != e && "indexedDB" in e ? e : { ...c, legacy: e ?? void 0 };
}
function y(e) {
    return e;
}
function w(e) {
    return e;
}
function M(e) {
    return e;
}
var R = r(115560);
function C(e, t) {
    let r = e.getRaw("CapLocalStore");
    if (null == r) return;
    let s = (0, g.J4)(JSON.parse(r));
    if (s._version !== t) return;
    let n = (0, h.$V)(s._state);
    if (null == n) return;
    let a = new Set(Object.values(n.locations)),
        l = new Set(n.applied ?? []);
    for (let t of e.keys())
        if (l.has(t) || (t.startsWith(h.RI) && !a.has(t)))
            try {
                e.remove(t);
            } catch (e) {
                (0, o.f3)("Unable to remove unused Cap storage records", e);
            }
}
let _ = 0;
class E {
    storage;
    exclusive;
    validate;
    prepared;
    planner = new g.vV(h.jy);
    previous;
    pending;
    writing;
    recovering;
    constructor(e, t, r, s = () => {}, n) {
        ((this.storage = t), (this.exclusive = r), (this.validate = s), (this.prepared = n), (this.previous = e));
    }
    cleanup(e) {
        this.cleanupAtStartup(e);
    }
    async cleanupAtStartup(e) {
        try {
            await this.exclusive(() => C(this.storage, e));
        } catch (e) {
            (0, o.f3)("Unable to clean Cap storage", e);
        }
    }
    persist(e, t) {
        return null != this.recovering ? this.afterRecovery(this.recovering, e, t) : this.persistState(e, t, !0);
    }
    async afterRecovery(e, t, r) {
        try {
            await e;
        } catch {}
        await this.persist(t, r);
    }
    async retryQuota(e, t) {
        try {
            await this.exclusive(() => C(this.storage, t));
        } catch (e) {
            throw ((this.recovering = void 0), e);
        }
        ((this.recovering = void 0), await this.persistState(e, t, !1));
    }
    persistState(e, t, r) {
        let s = this.planner.plan(this.previous, e);
        if ((this.validate(s), s.fields.length > 0 || s.accounts.length > 0 || s.records.length > 0)) {
            let n = Date.now();
            (Number.isFinite(performance.timeOrigin) && (n = performance.timeOrigin + performance.now()),
                (_ = Math.max(n, _ + 0.001)));
            try {
                this.storage.setRaw(`${f.Q}${(0, R.A)()}`, JSON.stringify({ format: 1, createdAt: _, plan: s }));
            } catch (s) {
                if (!r || !(0, b.uL)(s)) throw s;
                return ((this.recovering = this.retryQuota(e, t)), this.recovering);
            }
            this.previous = e;
        }
        return (
            (this.pending = { state: e, version: t }),
            null == this.writing && (this.writing = this.drainPending()),
            this.writing
        );
    }
    async drainPending() {
        try {
            await this.drain();
        } finally {
            ((this.writing = void 0),
                null != this.pending && (await this.persist(this.pending.state, this.pending.version)));
        }
    }
    async drain() {
        for (; null != this.pending;) {
            let e = this.pending;
            ((this.pending = void 0), await this.exclusive(() => this.write(e.version)));
        }
    }
    write(e) {
        C(this.storage, e);
        try {
            this.commit(e);
        } catch (t) {
            if (!(0, b.uL)(t)) throw t;
            (C(this.storage, e), this.commit(e));
        }
    }
    commit(e) {
        let t,
            r = this.storage.getRaw("CapLocalStore"),
            s = null == r ? void 0 : (0, g.J4)(JSON.parse(r));
        if (
            (null != s && s._version === e
                ? (t = (0, h.$V)(s._state))
                : null != this.prepared && r === this.prepared.sourceRaw && (t = this.prepared.recordStorage),
            null == t)
        )
            throw Error("Cap store migration has not committed");
        let n = (0, f.u)(this.storage, h.I, this.validate),
            a = (0, h.W6)(t, n),
            { updated: l, staged: i } = (0, h.PK)(t, a);
        l.applied = n.map((e) => e.key);
        let u = new Set();
        for (let [e, t] of Object.entries(l.accounts))
            for (let [r, s] of Object.entries(t.collections))
                for (let t of s) {
                    let s = (0, g.k0)(h.jy.namespace, e, r, t),
                        n = l.locations[s];
                    null != n && u.add(n);
                }
        l.locations = Object.fromEntries(
            Object.entries(l.locations).filter((e) => {
                let [, t] = e;
                return u.has(t);
            }),
        );
        let d = [];
        try {
            for (let [e, t] of i) u.has(e) && (this.storage.setRaw(e, t), d.push(e));
            this.storage.setRaw("CapLocalStore", JSON.stringify({ _state: { recordStorage: l }, _version: e }));
        } catch (e) {
            for (let e of d) this.storage.remove(e);
            throw e;
        }
        this.prepared = void 0;
        try {
            for (let e of n) this.storage.remove(e.key);
            for (let e of this.storage.keys()) e.startsWith(h.RI) && !u.has(e) && this.storage.remove(e);
        } catch (e) {
            (0, o.f3)("Unable to remove unused Cap storage records", e);
        }
    }
}
var O = r(40125);
let T = new l.A("CapStartup"),
    P = { version: 3, users: {} };
class j extends s.Ay.DeviceSettingsStore {
    static displayName = "CapPersistenceStore";
    static persistKey = "CapLocalStore";
    static migrations = [I, A, S, y, w, M];
    static throttleDelay = 1e3;
    getStorageStatus() {
        return this.storageStatus ?? "ready";
    }
    beginIndexedHydration() {
        "loading" !== this.storageStatus &&
            ("ready" === this.storageStatus && (this.legacyInput = P),
            (this.storageStatus = "loading"),
            (this.readOnly = !0),
            (this.hydrated = !1),
            this.emitChange());
        let e = this.legacyInput;
        return null != e && "users" in e ? { snapshot: e, sourceRaw: n.w.getRaw("CapLocalStore"), journals: [] } : e;
    }
    hydrateIndexedSettings(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            r = {};
        if (null != e && !(0, v.n)(e.users))
            throw Error("Could not read the saved Cap startup settings. The original copy was kept.");
        if ((0, v.n)(e?.users)) {
            for (let [t, s] of Object.entries(e.users))
                if (!["__proto__", "constructor", "prototype"].includes(t)) {
                    let e = (0, p.kz)({ ...u.Jo, ...s }, u.Jo);
                    if (null != s.config && null == e.config)
                        throw Error("Could not read the saved Cap configuration. The original copy was kept.");
                    r[t] = e;
                }
        }
        ((P = { version: 3, users: r }), t && this.emitChange());
    }
    hydrateIndexedSummary(e) {
        ((P = e), this.emitChange());
    }
    completeIndexedHydration(e, t) {
        ((P = e),
            (this.externalPersistence = t),
            (this.recordStorage = void 0),
            (this.legacyInput = void 0),
            (this.readOnly = !1),
            (this.writeFailed = !1),
            (this.hydrated = !0),
            (this.storageStatus = "ready"),
            this.cacheStartupSettings(),
            this.emitChange());
    }
    indexedHeader() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P;
        return JSON.stringify({ _state: { ...c, startup: (0, O.FQ)(e) }, _version: this._version });
    }
    cacheStartupSettings(e) {
        try {
            (n.w.setRaw("CapLocalStore", this.indexedHeader(e)), (0, i.mo)("storage"));
        } catch (e) {
            (0, o.km)(
                "storage",
                `${(0, b.JY)(e, n.w)} Your data is saved in IndexedDB, but startup settings could not be cached.`,
                e,
                () => this.flush(),
            );
        }
    }
    restoreLegacyPersistence() {
        let e = this.legacyInput;
        return null == e || "indexedDB" in e
            ? ((this.storageStatus = "error"), (this.readOnly = !0), this.emitChange(), !1)
            : (this.initialize(e, !0),
              (this.storageStatus = this.readOnly ? "error" : "ready"),
              this.emitChange(),
              !this.readOnly);
    }
    initialize(e) {
        let t,
            r,
            s = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (
            ((this.hydrated = !1),
            (this.writeFailed = !1),
            (this.recordStorage = void 0),
            (this.readOnly = !1),
            (this.storageStatus = "ready"),
            (this.externalPersistence = void 0),
            (this.legacyInput = void 0),
            !s && null != e && ("indexedDB" in e || "recordStorage" in e))
        ) {
            ((this.legacyInput = "indexedDB" in e ? e.legacy : e),
                (this.storageStatus = "loading"),
                (this.readOnly = !0));
            let t = performance.now();
            try {
                (this.hydrateIndexedSettings((0, O.l0)(e), !1),
                    T.verbose("Synchronous settings restored", {
                        durationMs: performance.now() - t,
                        accounts: Object.keys(P.users).length,
                    }));
            } catch (e) {
                ((P = { version: 3, users: {} }),
                    (this.storageStatus = "error"),
                    (0, o.km)(
                        "storage",
                        "Cap could not read your saved configuration. Your saved data was kept. Reload to retry.",
                        e,
                    ));
            }
            return !1;
        }
        if (null != e && "indexedDB" in e) return ((this.readOnly = !0), (this.storageStatus = "error"), !1);
        let a = k();
        if (null != e && "migrationFailed" in e) ((this.readOnly = !0), (t = e.snapshot));
        else if (null != e && "recordStorage" in e) {
            r = { ...e, sourceRaw: e.sourceRaw ?? n.w.getRaw("CapLocalStore") };
            try {
                t = (0, h.n4)(e, a, p.ci);
            } catch (e) {
                ((this.readOnly = !0), (0, o.f3)("Unable to load Cap storage records", e));
            }
        } else t = e;
        "number" == typeof t?.version && t.version > 3 && (this.readOnly = !0);
        let l = (0, v.n)(t?.users) ? t.users : {},
            i = null != t && (!(0, v.n)(t) || !(0, v.n)(t.users));
        t?.version != null && (!Number.isSafeInteger(t.version) || t.version < 0) && (i = !0);
        let d = t?.version !== 3,
            c = {};
        for (let [e, t] of Object.entries(l)) {
            if (["__proto__", "constructor", "prototype"].includes(e)) {
                i = !0;
                continue;
            }
            if (
                (((0, v.n)(t) && (0, v.n)(t.threadDetails) ? Object.values(t.threadDetails) : []).some(
                    (e) =>
                        (0, v.n)(e) &&
                        "number" == typeof e.version &&
                        (!Number.isSafeInteger(e.version) || e.version < 0 || e.version > 22),
                ) && (this.readOnly = !0),
                (0, p.Sl)(t))
            ) {
                c[e] = t;
                continue;
            }
            i = !0;
            let r = (0, p.kz)(t, u.Jo);
            (r !== t && ((i = !0), (d = !0)), (c[e] = r));
        }
        if ((i && !(0, m.k)("CapLocalStore", t) && (this.readOnly = !0), d || i || null == t)) {
            let e = 3;
            (this.readOnly && t?.version != null && (e = t.version), (P = { ...t, version: e, users: c }));
        } else P = t;
        return (
            this.readOnly || null == r || null == navigator.locks
                ? null != r && (this.readOnly = !0)
                : ((this.recordStorage = new E(
                      t ?? P,
                      a,
                      (e) => navigator.locks.request("CapLocalStore:write", e),
                      p.ci,
                      r,
                  )),
                  this.recordStorage.cleanup(this._version)),
            (this.hydrated = !0),
            d || i
        );
    }
    load() {
        return P;
    }
    isReadOnly() {
        return !0 === this.readOnly;
    }
    save(e) {
        if (this.readOnly) return !1;
        ((P = {
            ...e,
            version: 3,
            users: Object.fromEntries(
                Object.entries(e.users).map((e) => {
                    let [t, r] = e;
                    return [t, (0, d.Q)(r, P.users[t])];
                }),
            ),
        }),
            this.emitChange());
    }
    persist() {
        try {
            if (((this.writeFailed = !1), !this.hydrated || this.readOnly)) return;
            if (null != this.externalPersistence) {
                let e = P;
                this.pendingWrite = this.handleRecordWrite(this.externalPersistence(e), !1, e);
                return;
            }
            if (!(0, n.t)()) return void super.persist();
            if (null != this.recordStorage) {
                this.pendingWrite = this.handleRecordWrite(this.recordStorage.persist(P, this._version));
                return;
            }
            super.persist();
        } catch (e) {
            ((this.writeFailed = !0),
                (0, o.km)("storage", `${(0, b.JY)(e, n.w)} Cap changes could not be saved.`, e, () => this.flush()));
        }
    }
    async handleRecordWrite(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            r = arguments.length > 2 ? arguments[2] : void 0;
        try {
            (await e, null != this.externalPersistence && this.cacheStartupSettings(r));
        } catch (e) {
            ((this.writeFailed = !0),
                (this.readOnly = t && !(0, b.uL)(e)),
                (0, o.km)(
                    "storage",
                    `Cap could not save its data: ${e instanceof Error ? e.message : "Storage unavailable"}. Your changes remain in memory.`,
                    e,
                    () => this.flush(),
                ));
        }
    }
    async flush() {
        return (this.persist(), await this.pendingWrite, !this.readOnly && !this.writeFailed);
    }
    subscribe(e) {
        return (this.addChangeListener(e), () => this.removeChangeListener(e));
    }
    getUserAgnosticState() {
        return P;
    }
}
let x = new j(a.h);
