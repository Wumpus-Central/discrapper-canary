(n(323874), n(14289), n(35956), n(321073));
var i = n(855986),
    r = n(620632),
    a = n(73153),
    s = n(212534),
    l = n(327891),
    o = n(587895),
    d = n(652215);
async function c(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 ? arguments[2] : void 0;
    if ("object" == typeof t)
        return (async function (e) {
            (await A.fetchMany([e]),
                await E.waitForPendingLoad(e),
                await (function (e) {
                    let t;
                    if (!o.A.isFetchingApplication(e)) return Promise.resolve();
                    let n = f.get(e);
                    if (null != n) return n.promise;
                    let i = new Promise((n) => {
                        let i = () => {
                                o.A.isFetchingApplication(e) || t();
                            },
                            r = setTimeout(() => t(), 3e4);
                        ((t = () => {
                            (clearTimeout(r), o.A.removeChangeListener(i), f.delete(e), n());
                        }),
                            o.A.addChangeListener(i));
                    });
                    return (f.set(e, { promise: i, finish: t }), i);
                })(e));
        })(e);
    a.h.dispatch({ type: "APPLICATION_FETCH", applicationId: e });
    try {
        let i = await r.Bo.get({
            url: d.Rsh.APPLICATION_PUBLIC(e),
            query: { with_guild: t },
            oldFormErrors: !0,
            signal: n,
            rejectWithError: (0, r.fT)(),
        });
        return (a.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: i.body, isHydrated: !0 }), i.body);
    } catch (t) {
        throw (a.h.dispatch({ type: "APPLICATION_FETCH_FAIL", applicationId: e }), t);
    }
}
let u = (0, i.UT)(o.A, {
        getQueryId: d.fic.APPLICATIONS,
        get: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return null != e && (t || o.A.isHydrated(e)) ? (o.A.getApplication(e) ?? null) : null;
        },
        load: (e) => (null != e ? c(e, !1).then(d.tEg) : Promise.resolve()),
        getIsLoading: (e) => null != e && o.A.isFetchingApplication(e),
    }),
    _ = "9223372036854775807",
    E = new (class {
        pendingLoads = new Map();
        notFoundIds = new Set();
        unsentIds = [];
        batchTimeoutId = null;
        isBatchInFlight = !1;
        nextRequestAtMs = 0;
        rateLimitedUntilMs = 0;
        otherFetchIds = new Set();
        isDispatchingOwnFetch = !1;
        sessionGeneration = 0;
        isNotFound(e) {
            return this.notFoundIds.has(e);
        }
        load(e) {
            let t,
                n,
                i = this.pendingLoads.get(e);
            if (null != i) return i.promise;
            if (this.nextRequestAtMs - performance.now() > 12e4)
                return Promise.reject(Error("Opportunistic application loads are paused by a rate limit"));
            let r = new Promise((e, i) => {
                    ((t = e), (n = i));
                }),
                a = Math.max(0, this.rateLimitedUntilMs - performance.now());
            return (
                this.pendingLoads.set(e, {
                    promise: r,
                    resolve: t,
                    reject: n,
                    rateLimitRetries: 0,
                    rateLimitWaitMs: a,
                }),
                this.unsentIds.push(e),
                this.scheduleBatch(),
                r
            );
        }
        noteFetch(e) {
            this.isBatchInFlight && !this.isDispatchingOwnFetch && e.forEach((e) => this.otherFetchIds.add(e));
        }
        async waitForPendingLoad(e) {
            try {
                await this.pendingLoads.get(e)?.promise;
            } catch {}
        }
        reset() {
            ((this.sessionGeneration += 1),
                null != this.batchTimeoutId && (clearTimeout(this.batchTimeoutId), (this.batchTimeoutId = null)),
                (this.isBatchInFlight = !1),
                (this.nextRequestAtMs = 0),
                (this.rateLimitedUntilMs = 0),
                this.otherFetchIds.clear(),
                (this.unsentIds = []),
                this.notFoundIds.clear(),
                this.settle(Array.from(this.pendingLoads.keys())));
        }
        isSettled(e) {
            return o.A.isHydrated(e) || this.notFoundIds.has(e);
        }
        settle(e, t) {
            for (let n of e) {
                let e = this.pendingLoads.get(n);
                (this.pendingLoads.delete(n), null != t ? e?.reject(t) : e?.resolve());
            }
        }
        releaseFetchingMarks(e) {
            let t = e.filter((e) => !this.otherFetchIds.has(e));
            t.length > 0 && a.h.dispatch({ type: "APPLICATIONS_FETCH_FAIL", applicationIds: t, isTransient: !0 });
        }
        fail(e, t) {
            (this.releaseFetchingMarks(e), this.settle(e, t));
        }
        scheduleBatch() {
            null != this.batchTimeoutId ||
                this.isBatchInFlight ||
                0 === this.unsentIds.length ||
                (this.batchTimeoutId = setTimeout(
                    this.sendBatch,
                    Math.max(100, this.nextRequestAtMs - performance.now()),
                ));
        }
        sendBatch = async () => {
            this.batchTimeoutId = null;
            let e = this.unsentIds.slice(0, 25);
            this.unsentIds = this.unsentIds.slice(25);
            let t = e.filter((e) => this.isSettled(e) || o.A.isFetchingApplication(e));
            this.settle(t);
            let n = e.filter((e) => !t.includes(e));
            if (0 === n.length) return void this.scheduleBatch();
            let i = this.sessionGeneration;
            ((this.isBatchInFlight = !0),
                this.otherFetchIds.clear(),
                (this.nextRequestAtMs = performance.now() + 5e3),
                (this.isDispatchingOwnFetch = !0),
                a.h.dispatch({ type: "APPLICATIONS_FETCH", applicationIds: n }),
                (this.isDispatchingOwnFetch = !1));
            try {
                let e = await r.Bo.get({
                    url: d.Rsh.APPLICATIONS_PUBLIC,
                    query: new URLSearchParams(n.map((e) => ["application_ids", e])).toString(),
                    timeout: 3e4,
                    oldFormErrors: !0,
                    rejectWithError: (0, r.fT)(),
                });
                if (i !== this.sessionGeneration) return;
                let t = e.body,
                    s = new Set(t.map((e) => e.id)),
                    l = n.filter((e) => !s.has(e));
                (l.forEach((e) => this.notFoundIds.add(e)),
                    a.h.dispatch({
                        type: "APPLICATIONS_FETCH_SUCCESS",
                        applications: t,
                        unknownApplicationIds: l,
                        isHydrated: !0,
                    }),
                    this.settle(n));
            } catch (e) {
                if (i !== this.sessionGeneration) return;
                if (429 === e?.status) {
                    let t = e.retryAfter,
                        i = "number" == typeof t && t > 0 ? 1e3 * t : 5e3;
                    ((this.nextRequestAtMs = Math.max(this.nextRequestAtMs, performance.now() + i)),
                        (this.rateLimitedUntilMs = Math.max(this.rateLimitedUntilMs, performance.now() + i)));
                    let r = (e) => null != e && ((e.rateLimitWaitMs += i), e.rateLimitWaitMs <= 12e4),
                        a = [],
                        s = [];
                    for (let e of n) {
                        let t = this.pendingLoads.get(e);
                        r(t) && t.rateLimitRetries < 3 ? ((t.rateLimitRetries += 1), a.push(e)) : s.push(e);
                    }
                    let l = [],
                        o = [];
                    for (let e of this.unsentIds) (r(this.pendingLoads.get(e)) ? l : o).push(e);
                    (this.settle(o, e), (this.unsentIds = [...a, ...l]), this.releaseFetchingMarks(a), this.fail(s, e));
                } else this.fail(n, e);
            } finally {
                i === this.sessionGeneration &&
                    ((this.isBatchInFlight = !1), this.otherFetchIds.clear(), this.scheduleBatch());
            }
        };
    })();
(a.h.subscribe("APPLICATION_FETCH", (e) => {
    let { applicationId: t } = e;
    return E.noteFetch([t]);
}),
    a.h.subscribe("APPLICATIONS_FETCH", (e) => {
        let { applicationIds: t } = e;
        return E.noteFetch(t);
    }));
let A = (0, i.UT)(o.A, {
        getQueryId: (e) =>
            null != e && /^[1-9][0-9]{0,18}$/.test(e) && (e.length < _.length || e <= _) ? d.fic.APPLICATIONS(e) : null,
        get: (e) =>
            null == e ? null : o.A.isHydrated(e) ? (o.A.getApplication(e) ?? null) : E.isNotFound(e) ? i.V5 : null,
        load: (e) => (null != e ? E.load(e) : Promise.resolve()),
        getIsLoading: (e) => null != e && o.A.isFetchingApplication(e),
        retryConfig: { retryableErrors: () => !1 },
        failureStaleAfter: 60,
    }),
    f = new Map();
function h(e, t) {
    let n = "object" == typeof t;
    return (n ? A : u)(e, n ? void 0 : t);
}
(a.h.subscribe("LOGOUT", () => {
    (E.reset(), Array.from(f.values()).forEach((e) => e.finish()));
}),
    (h.refetch = u.refetch),
    (h.fetchMany = u.fetchMany),
    (h.refetchMany = u.refetchMany),
    n.d(
        t,
        {},
        {
            Ay: {
                async createApplication(e) {
                    let { name: t, guildId: n, type: i, teamId: s } = e,
                        l = (
                            await r.Bo.post({
                                url: d.Rsh.APPLICATIONS,
                                body: { name: t, type: i, guild_id: n, team_id: s },
                                rejectWithError: (0, r.fT)(),
                            })
                        ).body;
                    return (
                        null != n && null != i && a.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: l }), l
                    );
                },
                async getApplicationsForGuild(e) {
                    let { includeTeam: t, ...n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        i = (
                            await r.Bo.get({
                                url: d.Rsh.GUILD_APPLICATIONS(e),
                                query: { ...n, include_team: t },
                                rejectWithError: (0, r.fT)(),
                            })
                        ).body;
                    return (a.h.dispatch({ type: "APPLICATIONS_FETCH_SUCCESS", applications: i }), i);
                },
                async getEmbeddedApplicationsForGuild(e, t, n) {
                    let { items: i } = (
                        await r.Bo.get({
                            url: d.Rsh.GUILD_EMBEDDED_APPLICATIONS(e),
                            query: { channel_id: n, surface: t },
                            rejectWithError: (0, r.fT)(),
                        })
                    ).body;
                    return (
                        a.h.dispatch({
                            type: "GUILD_EMBEDDED_APPLICATIONS_FETCH_SUCCESS",
                            guildId: e,
                            surface: t,
                            items: i,
                        }),
                        i
                    );
                },
                async transferApplication(e) {
                    let { applicationId: t, teamId: n } = e,
                        i = (
                            await r.Bo.post({
                                url: d.Rsh.APPLICATION_OWNER_TRANSFER(t),
                                body: { team_id: n },
                                rejectWithError: (0, r.fT)(),
                            })
                        ).body;
                    return (a.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: i }), i);
                },
                async fetchApplications(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        n = e;
                    if (
                        (t ||
                            (n = e.filter(function (e) {
                                return (
                                    !(null != o.A.getApplication(e) && o.A.isHydrated(e)) &&
                                    !o.A.isFetchingApplication(e) &&
                                    !o.A.didFetchingApplicationFail(e) &&
                                    e.length > 0
                                );
                            })),
                        n.length > 0)
                    ) {
                        let e;
                        a.h.dispatch({ type: "APPLICATIONS_FETCH", applicationIds: n });
                        try {
                            e = await r.Bo.get({
                                url: d.Rsh.APPLICATIONS_PUBLIC,
                                query: new URLSearchParams(n.map((e) => ["application_ids", e])).toString(),
                                oldFormErrors: !0,
                                rejectWithError: (0, r.fT)(),
                            });
                        } catch (e) {
                            throw (
                                429 !== e.status &&
                                    a.h.dispatch({ type: "APPLICATIONS_FETCH_FAIL", applicationIds: n }),
                                e
                            );
                        }
                        let t = new Set(e.body.map((e) => e.id)),
                            i = n.filter((e) => !t.has(e));
                        a.h.dispatch({
                            type: "APPLICATIONS_FETCH_SUCCESS",
                            applications: e.body,
                            unknownApplicationIds: i,
                            isHydrated: !0,
                        });
                    }
                },
                fetchApplication: c,
            },
            NP: function (e) {
                let { data: t, isLoading: n, error: r } = h(e);
                return {
                    app: (0, i.bG)(
                        [s.A],
                        () => {
                            if (null == t) {
                                let t = s.A.getApplication(e);
                                if (null != t) return l.Ay.createFromServer(t);
                            }
                            return t;
                        },
                        [e, t],
                    ),
                    isLoading: n,
                    error: r ?? void 0,
                };
            },
            TA: c,
            YY: h,
        },
    ));
