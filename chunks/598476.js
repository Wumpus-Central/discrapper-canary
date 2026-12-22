n.d(t, { A: () => j });
var i = n(181370),
    r = n.n(i),
    a = n(855986),
    s = n(611599),
    l = n(506774),
    o = n(967648),
    d = n(818348);
let u = new s.Vy("ApexExperimentStore");
"u" > typeof window && (null == window.TextEncoder || null == window.TextDecoder) && n(283346);
let c = [o.ni.User, o.ni.Installation],
    _ = { user: {}, guild: {}, installation: {} },
    E = {},
    f = {},
    A = {},
    h = {},
    I = {},
    p = new Set(),
    m = new Set(),
    g = "apexTrackedExposures",
    T = {},
    S = {};
function N(e) {
    let t = S[e];
    return (null == t && ((t = r().v3(e)), (S[e] = t)), t);
}
class C extends a.Ay.PersistedStore {
    static displayName = "ApexExperimentStore";
    static persistKey = "ApexExperimentStore";
    track = () => Promise.resolve();
    surface = "unset";
    onAssignmentsIngested(e, t, n) {}
    resolveConfigAssignment(e, t, n) {}
    onConfigApplied(e, t, n) {}
    nextFetchRequestId = 0;
    fetchOwners = new Map();
    gatewayGenerations = { user: {}, guild: {}, installation: {} };
    createFetchRequest() {
        return {
            id: ++this.nextFetchRequestId,
            gatewayGenerations: {
                user: { ...this.gatewayGenerations.user },
                guild: { ...this.gatewayGenerations.guild },
                installation: { ...this.gatewayGenerations.installation },
            },
        };
    }
    setGatewayExperimentAssignments(e, t, n) {
        for (let t of c) {
            let n = o.ag[t];
            for (let i of Object.keys(e?.assignments[t] ?? {}))
                this.gatewayGenerations[n][i] = (this.gatewayGenerations[n][i] ?? 0) + 1;
        }
        return this.setExperimentAssignments(e, t, n);
    }
    loadStoredState(e, t) {
        for (let n in (null != e && 3 === e.version
            ? ((f = e.clientOverrides), (_ = e.evaluatedExperiments))
            : null != e &&
              2 === e.version &&
              ((f = e.clientOverrides), (_ = { ...e.evaluatedExperiments, installation: {} })),
        (h = {}),
        t)) {
            let e = N(n),
                i = t[n];
            h[n] = {
                hashedName: e,
                variantId: i,
                isOverride: !0,
                isAppLaunch: !1,
                exposureTrackingEnabled: !1,
                useAsEligibility: !1,
            };
        }
        T = this.loadTrackedExposures();
    }
    getState() {
        return { version: 3, evaluatedExperiments: _, clientOverrides: f };
    }
    setExperimentAssignments(e, t, n) {
        let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
        if (null == e && null == t) return !1;
        if ((null != n && e?.assignments[o.ni.User]?.[n] != null && this.clearSessionOverrides(), null != e))
            for (let t of c) {
                let n = o.ag[t],
                    r = e.assignments[t];
                if (null == r || null == n) continue;
                let a = _[n];
                for (let e in r) {
                    i && m.add(e);
                    let { evaluation_id: t, assignments: n } = r[e],
                        s = { evaluationId: t ?? void 0, assignments: {} };
                    for (let [t, i, r, l, d, u] of ((a[e] = s), n))
                        ((r ??= 0),
                            (s.assignments[t] = {
                                hashedName: t,
                                variantId: i,
                                trackedVariantId: d,
                                isOverride: (r & o.fd.IsOverride) != 0,
                                isAppLaunch: (r & o.fd.IsAppLaunch) != 0,
                                revision: l,
                                exposureTrackingEnabled: (r & o.fd.ExposureTrackingEnabled) != 0,
                                useAsEligibility: (r & o.fd.UseAsEligibility) != 0,
                                config: u,
                            }));
                }
            }
        if (null != e)
            for (let t of c) {
                let n = o.ag[t];
                for (let i of Object.keys(e.assignments[t] ?? {})) this.onAssignmentsIngested(n, i, _[n][i]);
            }
        return (null != t && this.setGuildExperimentAssignments(t), !0);
    }
    setGuildExperimentAssignments(e) {
        let t = _.guild;
        for (let [n, i] of Object.entries(e ?? {})) {
            let { evaluation_id: e, assignments: r } = i,
                a = { evaluationId: e ?? void 0, assignments: {} };
            for (let [e, i, s, l, d] of ((t[n] = a), r)) {
                let t = {
                    hashedName: e,
                    variantId: i,
                    trackedVariantId: d,
                    isOverride: ((s ??= 0) & o.fd.IsOverride) != 0,
                    isAppLaunch: (s & o.fd.IsAppLaunch) != 0,
                    revision: l,
                    exposureTrackingEnabled: (s & o.fd.ExposureTrackingEnabled) != 0,
                    useAsEligibility: (s & o.fd.UseAsEligibility) != 0,
                };
                a.assignments[e] = t;
            }
            this.onAssignmentsIngested("guild", n, a);
        }
    }
    createOverride(e, t) {
        ((f = {
            ...f,
            [e]: { hashedName: N(e), variantId: t, isOverride: !0, isAppLaunch: !1, exposureTrackingEnabled: !1 },
        }),
            this.trackExposureSuppression(e, "client_override"));
    }
    deleteOverride(e) {
        let { [e]: t, ...n } = f;
        f = n;
    }
    createSessionOverride(e, t) {
        A = {
            ...A,
            [e]: { hashedName: N(e), variantId: t, isOverride: !0, isAppLaunch: !1, exposureTrackingEnabled: !1 },
        };
    }
    deleteSessionOverride(e) {
        let { [e]: t, ...n } = A;
        A = n;
    }
    setExperimentsMetadata(e) {
        I = { ...I, ...Object.fromEntries(e.map((e) => [e.name, e])) };
    }
    getExperimentsMetadata() {
        return I;
    }
    getClientOverrides() {
        return f;
    }
    getSessionOverrides() {
        return A;
    }
    getExperimentClientOverride(e) {
        return f[e];
    }
    getExperimentSessionOverride(e) {
        return A[e];
    }
    handleLogout(e) {
        let t = new Set([o.sz, ...Object.keys(_.installation)]);
        for (let e of [p, m]) for (let n of e) t.has(n) || (e.delete(n), this.fetchOwners.delete(n));
        (e || (this.clearUserServerAssignments(), this.clearSessionOverrides()),
            l.w.remove(g),
            this.clearAllTrackedExposures());
    }
    registerExperiment(e) {
        ((E[e.name] = e), null != h[e.name] && this.trackExposureSuppression(e.name, "cookie_override"));
    }
    getRegisteredExperiments() {
        return E;
    }
    getAssignment(e, t, n) {
        let i = this.getOverride(n);
        return null != i ? i : this.getServerAssignment(e, t, n);
    }
    getServerAssignment(e, t, n) {
        let i = N(n),
            r = _[e][t];
        if (null != r) return r.assignments[i];
    }
    getEvaluation(e, t) {
        return _[e][t]?.evaluationId;
    }
    getEvaluationAndAssignmentInner(e, t, n) {
        let i = this.getOverride(n);
        if (null != i) return [void 0, i];
        let r = _[e][t];
        return null == r ? [void 0, void 0] : [r.evaluationId, r.assignments[N(n)]];
    }
    getEvaluationAndAssignment(e, t, n, i) {
        let [r, a] = this.getEvaluationAndAssignmentInner(e, t, n);
        if ("guild" !== e) return [r, a];
        {
            let e = i ?? o.hR,
                [t, s] = this.getEvaluationAndAssignmentInner("user", e, n);
            if (null == s) return [void 0, void 0];
            if (s.isOverride) return [r, s];
            if (!s.useAsEligibility) return [void 0, void 0];
            else if (null == a) return [void 0, void 0];
            else if (null != a.variantId) return [r, a];
            else return [void 0, void 0];
        }
    }
    getConfigEvaluationAndAssignment(e, t, n, i) {
        let r = this.resolveConfigAssignment(e, t, n);
        return null != r ? [r.evaluationId, r.assignment] : this.getEvaluationAndAssignment(e, t, n, i);
    }
    getOverrides() {
        return { ...h, ...f, ...A };
    }
    trackExperimentExposure(e, t, n, i, r, a, s) {
        let l = N(`${t}|${r}|${a}|${n}|${s}|1`);
        "user" === i
            ? this.withExposureTracking(l, () =>
                  this.track(
                      d.sE.EXPERIMENT_USER_EVALUATION_EXPOSED,
                      { evaluation_id: e, experiment: t, exposure_location: n, unit_type: i, tracked_variation_id: a },
                      { flush: !0 },
                  ),
              )
            : "installation" === i
              ? this.withExposureTracking(l, () =>
                    this.track(
                        d.sE.EXPERIMENT_INSTALLATION_EVALUATION_EXPOSED,
                        {
                            evaluation_id: e,
                            installation_id: s,
                            experiment: t,
                            exposure_location: n,
                            unit_type: i,
                            tracked_variation_id: a,
                        },
                        { flush: !0 },
                    ),
                )
              : "guild" === i &&
                this.withExposureTracking(l, () =>
                    this.track(
                        d.sE.EXPERIMENT_GUILD_EVALUATION_EXPOSED,
                        {
                            evaluation_id: e,
                            guild_id: s,
                            experiment: t,
                            exposure_location: n,
                            unit_type: i,
                            tracked_variation_id: a,
                            revision: r,
                        },
                        { flush: !0 },
                    ),
                );
    }
    trackCommonTriggerPointExposures(e, t, n) {
        let i = this.getEvaluation("user", t);
        if (null != i) {
            let t = N(`${i}|${e}`);
            this.withExposureTracking(t, () =>
                this.track(
                    d.sE.EXPERIMENT_USER_EVALUATION_EXPOSED,
                    { evaluation_id: i, exposure_location: e, unit_type: "user" },
                    { flush: !0 },
                ),
            );
        }
        if (null == n) return;
        let r = this.getEvaluation("installation", n);
        if (null != r) {
            let t = N(`${r}|${e}`);
            this.withExposureTracking(t, () =>
                this.track(
                    d.sE.EXPERIMENT_INSTALLATION_EVALUATION_EXPOSED,
                    { evaluation_id: r, exposure_location: e, unit_type: "installation", installation_id: n },
                    { flush: !0 },
                ),
            );
        }
    }
    withExposureTracking(e, t) {
        this.shouldTrackExposure(e) && (t(), (T[e] = Date.now()), this.saveTrackedExposures(T));
    }
    getInstallationUnitIdForSuppression() {
        return Object.keys(_.installation)[0] ?? null;
    }
    trackExposureSuppression(e, t) {
        let n = E[e];
        if (null != n) {
            if ("user" === n.kind)
                this.track(
                    d.sE.EXPERIMENT_USER_EXPOSURE_SUPPRESSED,
                    { experiment: e, unit_type: n.kind, suppression_source: t },
                    { flush: !0 },
                );
            else if ("installation" === n.kind) {
                let i = this.getInstallationUnitIdForSuppression();
                null != i &&
                    null != _.installation[i] &&
                    this.track(
                        d.sE.EXPERIMENT_INSTALLATION_EXPOSURE_SUPPRESSED,
                        { experiment: e, unit_type: n.kind, suppression_source: t, installation_id: i },
                        { flush: !0 },
                    );
            } else if ("guild" === n.kind) {
                let i = Object.keys(_.guild)[0];
                null != i &&
                    this.track(
                        d.sE.EXPERIMENT_GUILD_EXPOSURE_SUPPRESSED,
                        { experiment: e, unit_type: n.kind, suppression_source: t, guild_id: i },
                        { flush: !0 },
                    );
            }
        }
    }
    shouldTrackExposure(e) {
        let t = T[e];
        return null == t || Date.now() - t > 6048e5;
    }
    loadTrackedExposures() {
        let e = l.w.get(g);
        if (null == e || 2 !== e.version) return {};
        let t = e.exposures,
            n = Date.now(),
            i = !1;
        for (let e in t) n - t[e] > 6048e5 && (delete t[e], (i = !0));
        return (i && this.saveTrackedExposures(t), t);
    }
    saveTrackedExposures(e) {
        try {
            l.w.set(g, { version: 2, exposures: e });
        } catch (e) {
            (u.error("Error saving tracked exposures", e),
                this.track(
                    d.sE.EXPERIMENT_SAVE_EXPOSURE_FAILED,
                    { module: this.surface, call: "ApexExperimentStore.saveTrackedExposures" },
                    { flush: !0 },
                ));
        }
    }
    clearForTests() {
        (this.clearAllServerAssignments(),
            this.clearAllOverrides(),
            this.clearAllTrackedExposures(),
            p.clear(),
            m.clear(),
            this.fetchOwners.clear(),
            (this.gatewayGenerations = { user: {}, guild: {}, installation: {} }));
    }
    clearAllServerAssignments() {
        _ = { user: {}, guild: {}, installation: {} };
    }
    clearUserServerAssignments() {
        _ = { user: {}, guild: {}, installation: _.installation };
    }
    clearAllOverrides() {
        ((f = {}), (A = {}), (h = {}));
    }
    clearSessionOverrides() {
        A = {};
    }
    clearAllTrackedExposures() {
        T = {};
    }
    getHash(e) {
        return N(e);
    }
    handleFetchStart(e, t) {
        (p.add(e), null != t ? this.fetchOwners.set(e, t.id) : this.fetchOwners.delete(e));
    }
    handleFetchSuccess(e, t, n) {
        if (null != n && !this.isCurrentFetch(e, n)) return !1;
        if ((this.handleFetchFailure(e, n), null == n || null == t)) return void this.setExperimentAssignments(t);
        let i = {};
        for (let e of c) {
            let r = o.ag[e],
                a = t.assignments[e];
            null != a &&
                (i[e] = Object.fromEntries(
                    Object.entries(a).filter((e) => {
                        let [t] = e;
                        return (n.gatewayGenerations[r][t] ?? 0) === (this.gatewayGenerations[r][t] ?? 0);
                    }),
                ));
        }
        this.setExperimentAssignments({ ...t, assignments: i }, void 0, void 0, !1);
    }
    handleFetchFailure(e, t) {
        if (null != t && !this.isCurrentFetch(e, t)) return !1;
        (this.fetchOwners.delete(e), p.delete(e), m.add(e));
    }
    isCurrentFetch(e, t) {
        return this.fetchOwners.get(e) === t.id;
    }
    isFetching(e) {
        return p.has(e);
    }
    hasLoaded(e) {
        return m.has(e);
    }
    getOverride(e) {
        return A[e] ?? f[e] ?? h[e];
    }
}
var O = n(73153),
    R = n(380610),
    y = n(46653),
    L = n(129230);
n(321073);
var b = n(319771);
let D = { writer: !0, reads: !1, exposures: !1, suppressions: !1, libdiscoreBackend: !1 },
    v = {
        kind: "installation",
        name: "2026-11-apex-launch-latch",
        defaultConfig: D,
        variations: {
            0: D,
            1: { ...D, writer: !1 },
            2: { ...D, reads: !0 },
            3: { ...D, reads: !0, exposures: !0 },
            4: { ...D, reads: !0, exposures: !0, suppressions: !0 },
            5: { ...D, suppressions: !0 },
            6: { ...D, libdiscoreBackend: !0 },
            7: { ...D, libdiscoreBackend: !0, reads: !0, exposures: !0, suppressions: !0 },
            8: { ...D, libdiscoreBackend: !0, reads: !0 },
            9: { ...D, libdiscoreBackend: !0, reads: !0, exposures: !0 },
        },
    },
    P = new s.Vy("LibdiscoreLaunchLatchBackend");
class M {
    binding;
    failedOperations = new Set();
    constructor(e) {
        this.binding = e;
    }
    get hasLoadFailure() {
        return this.failedOperations.has("load") || this.failedOperations.has("loadPending");
    }
    command(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        try {
            return JSON.parse(this.binding.command(JSON.stringify({ op: e, ...t })));
        } catch (t) {
            this.failedOperations.has(e) ||
                (this.failedOperations.add(e), P.error(`Unable to ${e} libdiscore launch latch`, t));
            return;
        }
    }
    load() {
        return this.command("load");
    }
    loadPending() {
        return this.command("loadPending");
    }
    save(e) {
        this.command("save", { record: e });
    }
    recordReceipt(e) {
        this.command("recordReceipt", { receipt: e });
    }
    drainReceipts(e) {
        return this.command("drainReceipts", { kind: e }) ?? [];
    }
    read(e, t, n, i, r) {
        return this.command("read", { kind: e, unitId: t, name: n, applied: i, location: r });
    }
}
let U = "apexLaunchLatch",
    w = new s.Vy("ApexLaunchLatch");
function G(e) {
    return JSON.parse(JSON.stringify(e));
}
function x(e) {
    return JSON.stringify([e.kind, e.unitId, e.experimentName]);
}
function k(e, t) {
    let n = !1;
    for (let i of (t.applied && !e.applied && ((e.applied = !0), (n = !0)), t.locations))
        e.locations.includes(i) || (e.locations.push(i), (n = !0));
    return n;
}
class F {
    receipts = [];
    recordedReceipts = new Map();
    load() {
        try {
            let e = l.w.get(U);
            if (e?.schemaVersion === 1 && e.units?.user != null && e.units?.installation != null) return e;
        } catch (e) {
            w.error("Unable to load launch latch", e);
        }
    }
    save(e) {
        try {
            l.w.set(U, e);
        } catch (e) {
            w.error("Unable to save launch latch", e);
        }
    }
    recordReceipt(e) {
        let t = x(e),
            n = this.recordedReceipts.get(t);
        if (null == n) ((n = G(e)), this.recordedReceipts.set(t, n));
        else if (!k(n, e)) return;
        this.receipts.includes(n) || this.receipts.push(n);
    }
    drainReceipts(e) {
        let t = this.receipts.filter((t) => t.kind === e);
        return ((this.receipts = this.receipts.filter((t) => t.kind !== e)), t);
    }
}
class B {
    backend;
    active;
    pending;
    frozen = new Map();
    launchUserId;
    launchUserEvaluation;
    constructor(e = new F()) {
        ((this.backend = e),
            (this.active = G(
                e.load() ?? { schemaVersion: 1, activeUserId: null, units: { user: {}, installation: {} } },
            )),
            (this.pending = G(e.loadPending?.() ?? this.active)),
            (this.launchUserId = this.active.activeUserId));
        let t = null == this.launchUserId ? void 0 : this.active.units.user[this.launchUserId];
        this.launchUserEvaluation = null == t ? void 0 : G(t);
    }
    write(e, t, n, i) {
        if ("user" === e && (null == i || t !== i)) return;
        let r = Object.fromEntries(
                Object.entries(n.assignments).filter((e) => {
                    let [, t] = e;
                    return t.isAppLaunch;
                }),
            ),
            a = Object.values(r).some((e) => !e.isOverride) ? n.evaluationId : void 0;
        ((this.pending = {
            ...this.pending,
            activeUserId: i,
            units: {
                ...this.pending.units,
                [e]: { ...this.pending.units[e], [t]: G({ evaluationId: a, assignments: r }) },
            },
        }),
            this.backend.save(G(this.pending)));
    }
    logout(e) {
        let t = { ...this.pending.units.user };
        (e || null == this.pending.activeUserId || delete t[this.pending.activeUserId],
            (this.pending = { ...this.pending, activeUserId: null, units: { ...this.pending.units, user: t } }),
            this.backend.save(G(this.pending)));
    }
    hasAssignment(e, t, n) {
        let i = "user" === e ? this.launchUserEvaluation : this.active.units.installation[t];
        return this.frozen.has(`${e}:${n}`) || i?.assignments[r().v3(n)] != null;
    }
    read(e, t, n, i, a) {
        let s = "user" === e && (null == t || "" === t),
            l = `${e}:${n}`,
            o = this.frozen.get(l),
            d = !1;
        if (null == o && null != this.backend.read) {
            if (null == (o = this.backend.read(e, t, n, !1))) {
                let i = "user" === e ? this.launchUserId : t;
                ((o = {
                    kind: e,
                    unitId: i,
                    experimentName: n,
                    locations: [],
                    applied: !1,
                    suppression: null == i || "" === i ? "latch_no_unit" : "latch_no_record",
                }),
                    (d = !0));
            }
            this.frozen.set(l, o);
        }
        if (null == o) {
            let a = "user" === e ? this.launchUserId : t,
                u = "user" === e ? this.launchUserEvaluation : null == a ? void 0 : this.active.units.installation[a],
                c = u?.assignments[r().v3(n)],
                _ = null == a || "" === a ? "latch_no_unit" : null == c ? "latch_no_record" : void 0;
            ((o = {
                kind: e,
                unitId: a,
                experimentName: n,
                evaluationId: null == _ && c?.isOverride !== !0 ? u?.evaluationId : void 0,
                assignment: null == _ ? c : void 0,
                locations: [],
                applied: i && (s || t === a) && null == _ && c?.isOverride !== !0,
                suppression: _,
            }),
                this.frozen.set(l, o),
                (d = !0));
        }
        let u = s || t === o.unitId;
        return (
            null != a && u && !o.locations.includes(a) && (o.locations.push(a), (d = !0)),
            i && u && !o.applied && null != o.assignment && !o.assignment.isOverride && ((o.applied = !0), (d = !0)),
            d && this.backend.recordReceipt(o),
            o
        );
    }
    appliedUsers() {
        return [...this.frozen.values()].filter((e) => "user" === e.kind && e.applied);
    }
    drainReceipts(e) {
        return this.backend.drainReceipts(e);
    }
}
class V {
    host;
    track;
    getLaunchLatchFlags;
    latch;
    latchUserId = null;
    latchInstallationId = null;
    lastLatchUserId = null;
    appliedLatchUsers = new Map();
    authenticatedUsers = new Set();
    accountSwitchSuppressions = new Set();
    receiptStates = new Map();
    constructor(
        e,
        t,
        i,
        r = () =>
            (function (e) {
                let t = (0, b.c)("installation", { location: "apex_launch_latch_flags" });
                if ("" === t) return v.defaultConfig;
                let n = e.getAssignment("installation", t, v.name),
                    i = null == n ? void 0 : v.variations[n.variantId];
                return null != i && "function" != typeof i ? i : v.defaultConfig;
            })(e),
    ) {
        if (
            ((this.host = e),
            (this.track = t),
            (this.getLaunchLatchFlags = r),
            null == i && this.getLaunchLatchFlags().libdiscoreBackend)
        )
            try {
                let { getApexLaunchLatch: e, isLibdiscoreInitialized: t } = n(306173),
                    i = t() ? e() : void 0;
                if (null != i) {
                    let e = new M(i),
                        t = new B(e);
                    if (!e.hasLoadFailure) {
                        this.latch = t;
                        try {
                            l.w.remove(U);
                        } catch (e) {
                            w.error("Unable to clear the Storage launch latch", e);
                        }
                        return;
                    }
                }
            } catch (e) {
                w.error("Unable to initialize libdiscore launch latch", e);
            }
        this.latch = new B(i);
    }
    updateUnits() {
        let e = (0, b.c)("installation", { location: "apex_launch_latch" });
        this.setUnits(y.default.isAuthenticated() ? y.default.getId() : null, "" === e ? null : e);
    }
    setUnits(e, t) {
        if (
            (null != e && this.authenticatedUsers.add(e),
            null != e &&
                null != this.lastLatchUserId &&
                e !== this.lastLatchUserId &&
                (this.accountSwitchSuppressions.clear(), this.getLaunchLatchFlags().suppressions))
        ) {
            let e = new Map(this.appliedLatchUsers);
            for (let t of this.latch.appliedUsers()) e.set(t.experimentName, t);
            for (let t of e.values()) this.trackAccountSwitchSuppression(t.experimentName, t.unitId);
        }
        (null != e && (this.lastLatchUserId = e), (this.latchUserId = e), (this.latchInstallationId = t));
    }
    drainReceipts(e) {
        if (null == e) {
            (this.drainReceipts("user"), this.drainReceipts("installation"));
            return;
        }
        if ("user" === e && null == this.latchUserId) return;
        let t = this.getLaunchLatchFlags(),
            n = new Map();
        for (let t of this.latch.drainReceipts(e)) {
            let e = x(t),
                i = this.receiptStates.get(e);
            (null == i
                ? ((i = { receipt: G(t), exposedLocations: new Set() }), this.receiptStates.set(e, i))
                : k(i.receipt, t),
                n.set(e, i));
        }
        for (let i of n.values()) {
            if ("suppressed" === i.outcome || "ignored" === i.outcome) continue;
            let n = i.receipt;
            if (n.assignment?.isOverride) {
                i.outcome = "ignored";
                continue;
            }
            let r = "user" === e ? this.latchUserId : this.latchInstallationId;
            "user" === n.kind && n.applied && this.appliedLatchUsers.set(n.experimentName, n);
            let a =
                n.suppression ??
                (null == r || "" === r
                    ? "latch_no_unit"
                    : n.unitId !== r
                      ? "user" === n.kind && null != n.unitId && this.authenticatedUsers.has(n.unitId)
                          ? "latch_account_switched"
                          : "latch_unit_mismatch"
                      : null == n.assignment
                        ? "latch_no_record"
                        : void 0);
            if (null != a) {
                if ("exposed" === i.outcome) continue;
                ((i.outcome = "suppressed"),
                    "latch_account_switched" === a
                        ? this.trackAccountSwitchSuppression(n.experimentName, n.unitId)
                        : t.suppressions && this.trackExposureSuppression(n.experimentName, a, n.kind, r));
                continue;
            }
            if (!n.applied) continue;
            let s = n.assignment;
            if (
                !t.exposures ||
                null == n.evaluationId ||
                null == s ||
                !s.exposureTrackingEnabled ||
                s.useAsEligibility ||
                null == s.revision ||
                null == r
            ) {
                i.outcome ??= "ignored";
                continue;
            }
            for (let t of ((i.outcome = "exposed"), new Set(["app_launch", ...n.locations])))
                i.exposedLocations.has(t) ||
                    (i.exposedLocations.add(t),
                    this.host.trackExperimentExposure(
                        n.evaluationId,
                        n.experimentName,
                        t,
                        e,
                        s.revision,
                        s.trackedVariantId ?? s.variantId,
                        r,
                    ));
        }
    }
    onAssignmentsIngested(e, t, n) {
        if ("guild" !== e && this.getLaunchLatchFlags().writer) {
            let i = { ...n.assignments };
            for (let [e, t] of Object.entries(this.host.getOverrides())) {
                let n = this.host.getHash(e);
                i[n]?.isAppLaunch && (i[n] = { ...t, isAppLaunch: !0 });
            }
            this.latch.write(e, t, { ...n, assignments: i }, this.latchUserId);
        }
    }
    resolveConfigAssignment(e, t, n) {
        if (
            "guild" === e ||
            !(this.host.getServerAssignment(e, t, n)?.isAppLaunch || this.latch.hasAssignment(e, t, n))
        )
            return;
        let i = this.getLaunchLatchFlags();
        if (i.writer || i.reads) {
            let r = this.latch.read(e, null == t || "" === t ? null : t, n, !1);
            if ((this.drainReceipts(e), i.reads)) {
                let i = r.unitId === t && ("user" !== e || t === this.latchUserId);
                return (
                    "user" === e &&
                        !i &&
                        null != r.assignment &&
                        !r.assignment.isOverride &&
                        null != r.unitId &&
                        null != this.latchUserId &&
                        this.latchUserId !== r.unitId &&
                        this.authenticatedUsers.has(r.unitId) &&
                        this.trackAccountSwitchSuppression(n, r.unitId),
                    { evaluationId: i ? r.evaluationId : void 0, assignment: r.assignment }
                );
            }
        }
    }
    onConfigApplied(e, t, n) {
        if (
            "guild" !== e &&
            this.getLaunchLatchFlags().reads &&
            (this.latch.hasAssignment(e, t, n) || this.host.getServerAssignment(e, t, n)?.isAppLaunch)
        ) {
            if (
                "user" !== e ||
                null == this.latchUserId ||
                this.latch.read(e, null == t || "" === t ? null : t, n, !1).unitId === this.latchUserId
            )
                (this.latch.read(e, null == t || "" === t ? null : t, n, !0), this.drainReceipts(e));
        }
    }
    logout(e) {
        (this.latch.logout(e), (this.latchUserId = null));
    }
    trackAccountSwitchSuppression(e, t) {
        !this.getLaunchLatchFlags().suppressions ||
            this.accountSwitchSuppressions.has(e) ||
            (this.trackExposureSuppression(e, "latch_account_switched", "user", t),
            this.accountSwitchSuppressions.add(e));
    }
    trackExposureSuppression(e, t, n, i) {
        if ("user" === n)
            this.track(
                d.sE.EXPERIMENT_USER_EXPOSURE_SUPPRESSED,
                { experiment: e, unit_type: n, suppression_source: t },
                { flush: !0 },
            );
        else {
            let r = i ?? Object.keys(this.host.getState().evaluatedExperiments.installation)[0];
            this.track(
                d.sE.EXPERIMENT_INSTALLATION_EXPOSURE_SUPPRESSED,
                { experiment: e, unit_type: n, suppression_source: t, installation_id: r },
                { flush: !0 },
            );
        }
    }
}
var H = n(652215);
let j = new (class extends C {
    launchLatch;
    lastEmittedDebugVariantId;
    constructor() {
        (super(
            O.h,
            {
                CONNECTION_OPEN: (e) => this.handleConnectionOpen(e),
                CONNECTION_OPEN_STATE_UPDATE: (e) => {
                    this.updateLaunchLatchUnits();
                    let t = this.setGatewayExperimentAssignments(e.apexExperiments, void 0, y.default.getId());
                    return (null != e.apexExperiments && this.drainLaunchLatchReceipts(), t);
                },
                GUILD_CREATE: (e) => this.handleGuildCreate(e),
                APEX_EXPERIMENT_OVERRIDE_CREATE: (e) => this.createOverride(e.experimentName, e.variantId),
                APEX_EXPERIMENT_OVERRIDE_DELETE: (e) => this.deleteOverride(e.experimentName),
                APEX_EXPERIMENT_OVERRIDE_CLEAR: () => this.clearAllOverrides(),
                APEX_EXPERIMENT_SESSION_OVERRIDE_CREATE: (e) =>
                    this.createSessionOverride(e.experimentName, e.variantId),
                APEX_EXPERIMENT_SESSION_OVERRIDE_DELETE: (e) => this.deleteSessionOverride(e.experimentName),
                APEX_EXPERIMENT_CLEAR_FOR_TESTS: () => this.clearForTests(),
                APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS: (e) => this.setExperimentsMetadata(e.experiments),
                APEX_EXPERIMENTS_FETCH_START: (e) => this.handleFetchStart(e.unitId, e.request),
                APEX_EXPERIMENTS_FETCH_SUCCESS: (e) => {
                    this.updateLaunchLatchUnits();
                    let t = this.handleFetchSuccess(e.unitId, e.experiments, e.request);
                    return (!1 !== t && null != e.experiments && this.drainLaunchLatchReceipts(), t);
                },
                APEX_EXPERIMENTS_FETCH_FAILURE: (e) => this.handleFetchFailure(e.unitId, e.request),
                LOGOUT: (e) => this.handleLogout(e.isSwitchingAccount),
            },
            O.A.Early,
        ),
            this.registerExperiment(v),
            (this.track = function () {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return L.default.track(...t);
            }),
            (this.surface = "discord_app"),
            this.addChangeListener(() => this.maybeEmitDebugExperimentEvent()));
    }
    initialize(e) {
        (this.waitFor(y.default),
            this.loadStoredState(e, (0, R.DI)()),
            this.initializeLaunchLatch(),
            this.updateLaunchLatchUnits());
    }
    trackCommonTriggerPointExposures(e) {
        super.trackCommonTriggerPointExposures(e, y.default.getId(), (0, b.o)());
    }
    getInstallationUnitIdForSuppression() {
        return (0, b.o)();
    }
    maybeEmitDebugExperimentEvent() {
        let e = y.default.getId(),
            [, t] = this.getEvaluationAndAssignment("user", e, "2026-03-debug-experiment"),
            n = t?.variantId;
        if (null == n || 0 === n) {
            this.lastEmittedDebugVariantId = void 0;
            return;
        }
        n !== this.lastEmittedDebugVariantId &&
            ((this.lastEmittedDebugVariantId = n),
            L.default.track(H.HAw.EXPERIMENT_APEX_DEBUGGING_EVENT, {
                experiment: "2026-03-debug-experiment",
                apex_debug_variant: n,
                experiment_location: "apex_assignments_received",
            }));
    }
    initializeLaunchLatch() {
        this.launchLatch = new V(this, this.track);
    }
    updateLaunchLatchUnits() {
        this.launchLatch?.updateUnits();
    }
    onAssignmentsIngested(e, t, n) {
        this.launchLatch?.onAssignmentsIngested(e, t, n);
    }
    resolveConfigAssignment(e, t, n) {
        return this.launchLatch?.resolveConfigAssignment(e, t, n);
    }
    onConfigApplied(e, t, n) {
        this.launchLatch?.onConfigApplied(e, t, n);
    }
    drainLaunchLatchReceipts(e) {
        this.launchLatch?.drainReceipts(e);
    }
    handleLogout(e) {
        (this.launchLatch?.logout(!0 === e), super.handleLogout(e));
    }
    clearForTests() {
        (super.clearForTests(), this.initializeLaunchLatch());
    }
    handleConnectionOpen(e) {
        this.updateLaunchLatchUnits();
        let t = e.guilds.reduce((e, t) => (null != t.experiments && (e[t.id] = t.experiments), e), {}),
            n = this.setGatewayExperimentAssignments(e.apexExperiments, t, e.user.id);
        return (null != e.apexExperiments && this.drainLaunchLatchReceipts(), n);
    }
    handleGuildCreate(e) {
        let t = e.guild.experiments;
        if (null == t) return !0;
        let n = { [e.guild.id]: t };
        return this.setGuildExperimentAssignments(n);
    }
})();
