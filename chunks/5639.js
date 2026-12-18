let r, s, a, i, l, o, u, c, d;
n.d(t, { getCapRuntimeDiagnostics: () => tU, initializeCapRuntime: () => tP });
var h = {};
(n.r(h),
    n.d(h, {
        getAccountId: () => tl,
        getCapRequestGroupLabel: () => ta,
        getGroupVersion: () => to,
        getPreparedStream: () => tu,
        groupCapClientRequestMessages: () => ti,
        isCapRequestRunExpanded: () => tr,
        prepareCapRequestMessageInputs: () => e9,
        publishCapRequestGroups: () => tn,
        registerCapRequestProjectionErrorHandler: () => e3,
        releaseStream: () => tt,
        resetCapRequestPresentationInputs: () => e8,
        setCapRequestRunExpanded: () => ts,
        setStreamInput: () => te,
        subscribe: () => e4,
    }));
var p = n(979823),
    g = n(245681),
    f = n(655130),
    m = n(562637),
    w = n(48396),
    v = n(46653),
    y = n(531685),
    A = n(358391),
    S = n(610708),
    E = n(649724);
n(321073);
var b = n(151754),
    C = n.n(b),
    I = n(115560),
    M = n(506774),
    R = n(626584);
(n(323874), n(14289), n(35956));
let _ = 0,
    O = new Map();
function T(e) {
    let t = (function () {
            if (null != r) return r;
            function e() {
                for (let e of (r?.terminate(), (r = void 0), O.values()))
                    e.reject(Error("Could not access Cap sync local data."));
                O.clear();
            }
            return (
                (r = new Worker(new URL("/assets/" + n.u(174231), n.b))).addEventListener("message", (e) => {
                    let { data: t } = e;
                    if (null == t.journalId) return;
                    let n = O.get(t.journalId);
                    null != n &&
                        (O.delete(t.journalId), null != t.error ? n.reject(Error(t.error)) : n.resolve(t.result));
                }),
                r.addEventListener("error", e),
                r.addEventListener("messageerror", e),
                r
            );
        })(),
        s = ++_;
    return new Promise((n, r) => {
        let a = setTimeout(() => {
            (O.delete(s), r(Error("Cap sync local storage timed out.")));
        }, 6e4);
        O.set(s, {
            resolve: (e) => {
                (clearTimeout(a), n(e));
            },
            reject: (e) => {
                (clearTimeout(a), r(e));
            },
        });
        try {
            t.postMessage({ journalId: s, journal: e });
        } catch (e) {
            (O.get(s)?.reject(e instanceof Error ? e : Error("Could not send Cap sync local data.")), O.delete(s));
        }
    });
}
var k = n(218811),
    L = n(747489),
    j = n(414782),
    D = n(40125);
let q = "CapAccountChanged",
    N = new R.A("CapStartup");
function P(e) {
    return "CapLocalStore" === e || e.startsWith("CapLocalRecord:") || e.startsWith("CapLocalPending:");
}
async function U() {
    let e = [];
    for (let [t, n] of M.w.keys().filter(P).sort().entries()) {
        let r = M.w.getRaw(n);
        (null != r && e.push([n, r]), t % 100 == 99 && (await new Promise((e) => setTimeout(e, 0))));
    }
    return e;
}
async function x(e) {
    let t = await T({ userId: "local-account", local: e });
    if (null == t.local) throw Error("Missing Cap account checkpoint");
    return (null != t.local.timings && N.verbose("Account records read", t.local.timings), t.local);
}
class G {
    previous;
    planner = new j.vV(L.jy);
    writer = (0, I.A)();
    sequence = 0;
    queue = Promise.resolve();
    pending;
    constructor(e) {
        this.previous = e;
    }
    persist(e) {
        let t = this.queue,
            n = this.write(t, e);
        return ((this.queue = n), n);
    }
    async commitPending() {
        if (null == this.pending) return;
        let e = this.pending;
        (await x({ operation: { writer: this.writer, sequence: e.sequence, plan: e.plan } }),
            (this.previous = e.target),
            (this.pending = void 0));
        try {
            M.w.set(q, (0, I.A)());
        } catch {}
    }
    async write(e, t) {
        try {
            await e;
        } catch {}
        await this.commitPending();
        let n = this.planner.plan(this.previous, t);
        if (((0, k.ci)(n), 0 === n.fields.length && 0 === n.accounts.length && 0 === n.records.length)) {
            this.previous = t;
            return;
        }
        ((this.pending = { target: t, sequence: ++this.sequence, plan: n }), await this.commitPending());
    }
}
async function V(e) {
    let t = await U(),
        n = t.find((e) => {
            let [t] = e;
            return "CapLocalStore" === t;
        });
    if (
        (null == n || JSON.parse(n[1])?._state?.indexedDB === 1) &&
        t.every((e) => {
            let [t] = e;
            return "CapLocalStore" === t;
        })
    ) {
        let e = await x({ read: !0, requireExisting: null != n, initialize: null == n });
        if (null == e.state) throw Error("Missing Cap account data");
        return e.state;
    }
    if (null == navigator.locks) throw Error("This browser cannot coordinate Cap storage migration");
    let r = performance.now();
    return await navigator.locks.request("CapLocalStore:write", async () => {
        for (N.verbose("Migration lock acquired", { waitMs: performance.now() - r }); ;) {
            let t = await U(),
                n = await x({ legacy: t, hint: e, read: !0 }),
                r = await x({ read: !0 });
            if (null == n.state || null == r.state) throw Error("Missing migrated Cap account data");
            if (n.revision === r.revision && C()(n.state, r.state) && C()(t, await U())) {
                try {
                    M.w.setRaw("CapLocalStore", E.A.indexedHeader());
                } catch {
                    M.w.remove("CapLocalStore");
                }
                for (let [e, n] of t) "CapLocalStore" !== e && M.w.getRaw(e) === n && M.w.remove(e);
                return r.state;
            }
        }
    });
}
var $ = n(117157),
    z = n(976168),
    W = n(765094);
function J(e) {
    var t;
    let n = `CapRequestClaims:${e}`;
    return (
        (t = {
            now: Date.now,
            read: () => M.w.get(n, {}) ?? {},
            write: (e) => M.w.set(n, e),
            exclusive: async (e) => {
                if (null == navigator.locks || !(0, M.t)())
                    throw Error("This browser cannot coordinate automatic Cap requests.");
                return await navigator.locks.request(n, e);
            },
        }),
        {
            claim: (e, n) =>
                t.exclusive(() => {
                    let r = t.now(),
                        s = Object.fromEntries(
                            Object.entries(t.read()).filter((e) => {
                                let [, t] = e;
                                return r - t.createdAt < W.cp;
                            }),
                        ),
                        a = Object.entries(s),
                        i = a.filter((e) => {
                            let [, t] = e;
                            return t.channelId === n.channelId;
                        }),
                        l = a
                            .filter((e) => {
                                let [, t] = e;
                                return t.stackKey === n.stackKey;
                            })
                            .sort((e, t) => {
                                let [, n] = e,
                                    [, r] = t;
                                return r.createdAt - n.createdAt;
                            })[0];
                    return (
                        !(
                            (null != l && !0 !== n.manual && n.retryOf !== l[0]) ||
                            a.length >= 30 ||
                            i.filter((e) => {
                                let [, t] = e;
                                return r - t.createdAt < z.A;
                            }).length >= 6 ||
                            i.some((e) => {
                                let [, t] = e;
                                return "pending" === t.status && r - t.createdAt < 18e4;
                            })
                        ) && (t.write({ ...s, [e]: n }), !0)
                    );
                }),
            update: (e, n) =>
                t.exclusive(() => {
                    let r = t.read();
                    null != r[e] && t.write({ ...r, [e]: n });
                }),
        }
    );
}
var B = n(389986),
    H = n(493631),
    K = n(170977),
    F = n(34006),
    Z = n(605910),
    X = n(825467);
n(964725);
let Y = {
        links: "url",
        artifactGroups: "messageId",
        scheduledRunMessages: "messageId",
        buildOverrideMessages: "messageId",
        controlPanelLinks: "url",
        buildOverrides: "url",
    },
    Q = new WeakMap(),
    ee = new WeakMap(),
    et = new WeakMap();
function en(e) {
    if (null == e || "object" != typeof e) {
        if ("number" == typeof e && !Number.isFinite(e)) return null;
        if ("function" == typeof e || "symbol" == typeof e) return;
        if ("bigint" == typeof e) throw Error("Cap sync state must be JSON.");
        return e;
    }
    if (Q.has(e)) return Q.get(e);
    let t = JSON.stringify(e),
        n = void 0 === t ? void 0 : JSON.parse(t);
    return (Q.set(e, n), n);
}
function er(e) {
    let t = ee.get(e);
    return (
        null == t &&
            ((t = Object.fromEntries(
                Object.entries(e)
                    .map((e) => {
                        let [t, n] = e;
                        return [t, en(n)];
                    })
                    .filter((e) => {
                        let [, t] = e;
                        return void 0 !== t;
                    }),
            )),
            ee.set(e, t)),
        t
    );
}
function es(e) {
    return null != e && "object" == typeof e && Object.getPrototypeOf(e) === Object.prototype ? er(e) : en(e);
}
function ea(e) {
    if (null == e) return;
    let { attachmentSessionId: t, ...n } = e;
    return n;
}
function ei(e) {
    let t;
    if (Array.isArray(e)) {
        if (e.some((e) => "string" != typeof e)) throw Error("Invalid Cap navigation state");
        t = e;
    } else if (null != e) {
        if ("object" != typeof e) throw Error("Invalid Cap navigation state");
        let n = Object.entries(e);
        if (
            n.some((e) => {
                let [, t] = e;
                return "number" != typeof t || !Number.isSafeInteger(t) || t < 0;
            })
        )
            throw Error("Invalid Cap navigation state");
        t = n
            .sort((e, t) => {
                let [n, r] = e,
                    [s, a] = t,
                    i = r - a;
                return 0 !== i ? i : n.localeCompare(s);
            })
            .map((e) => {
                let [t] = e;
                return t;
            });
    }
    return t;
}
var el = n(235412);
let eo = "The sync copy contains invalid Cap data. Local data is unchanged.";
function eu(e) {
    var t;
    if (null == e) return;
    if (!(0, X.n)(e)) throw Error(eo);
    for (let t of ["projects", "channels"])
        if (void 0 !== e[t] && (null === e[t] || "object" != typeof e[t])) throw Error(eo);
    if (void 0 !== e.threadDetails && !(0, X.n)(e.threadDetails)) throw Error(eo);
    let n = {
        ...e,
        projects: Object.values(e.projects ?? {}),
        channels: Object.values(e.channels ?? {}),
        threadDetails:
            null == (t = e.threadDetails) || "object" != typeof t || Array.isArray(t)
                ? {}
                : Object.fromEntries(
                      Object.entries(t).map((e) => {
                          let [t, n] = e;
                          if (null == n || "object" != typeof n || Array.isArray(n))
                              throw Error("Invalid Cap Details state");
                          let r = { ...n };
                          for (let e of Object.keys(Y)) {
                              let t = r[e];
                              if (null != t && !Array.isArray(t)) {
                                  if ("object" != typeof t) throw Error("Invalid Cap Details records");
                                  r[e] = Object.values(t);
                              }
                          }
                          return [t, r];
                      }),
                  ),
    };
    if (!(0, k.sm)(n)) throw Error(eo);
    for (let e of Object.values(n.threadDetails ?? {})) if (e.version > 22) throw new el.w5(e.version);
    return n;
}
function ec(e) {
    if (void 0 === e) return [];
    if (!Array.isArray(e)) throw Error(eo);
    let t = [];
    for (let n of e) {
        if ("string" != typeof n) throw Error(eo);
        t.push(n);
    }
    return t;
}
let ed = JSON.stringify(["account"]),
    eh = JSON.stringify(["account", "config"]),
    ep = `${eh.slice(0, -1)},`,
    eg = JSON.stringify(["account", "configSavedAt"]),
    ef = new R.A("CapSyncCrossTab"),
    em = "CapSyncJournalChanged",
    ew = new WeakSet(),
    ev = new Map();
async function ey(e) {
    let t = ev.get(e),
        n = await T({ userId: e, revision: t?.revision });
    return null != n.revision && n.revision === t?.revision
        ? t.document
        : (null != n.document && ew.add(n.document),
          ev.set(e, { document: n.document, revision: n.revision }),
          n.document);
}
var eA = n(243586);
async function eS(e, t, n) {
    let r = await T({ userId: "device", device: { state: e, base: t, legacyState: n } });
    if (null == r.deviceState) throw Error("Missing Cap sync device checkpoint");
    for (let e of r.changedAccounts ?? [])
        try {
            M.w.set("CapSyncJournalChanged", { accountId: e });
        } catch {}
    return r.deviceState;
}
function eE() {
    return (a ??= (async function () {
        try {
            let t;
            for (;;) {
                let n = M.w.getRaw("CapSync"),
                    r = w.A.getUserAgnosticState(),
                    s = await eS(r, t ?? (null == n ? r : void 0), n ?? void 0),
                    a = null == n ? s : await eS();
                if (!C()(s, a) || r !== w.A.getUserAgnosticState() || n !== M.w.getRaw("CapSync")) {
                    t = r;
                    continue;
                }
                let i = a,
                    l = Promise.resolve();
                async function e(e) {
                    let t = l,
                        n = (async function () {
                            try {
                                await t;
                            } catch {}
                            let n = M.w.getRaw("CapSync"),
                                r = await eS(e, i, n ?? void 0);
                            (null != n && C()(r, await eS()) && M.w.getRaw("CapSync") === n && M.w.remove("CapSync"),
                                (i = e));
                        })();
                    ((l = n), await n);
                }
                return (
                    w.A.setPersistence(e),
                    w.A.initializeFromState(a),
                    null != n && M.w.getRaw("CapSync") === n && M.w.remove("CapSync"),
                    (0, eA.mo)("sync"),
                    !0
                );
            }
        } catch (e) {
            return (
                (0, S.km)(
                    "sync",
                    `Cap could not open its sync storage in IndexedDB: ${e instanceof Error ? e.message : "Storage unavailable"}. Existing local data was kept.`,
                    e,
                    eb,
                ),
                !1
            );
        }
    })());
}
async function eb() {
    ((a = void 0), (await eE()) && w.A.persist());
}
var eC = n(58829),
    eI = n(127852),
    eM = n(438049);
function eR(e, t) {
    if (null == e) return t;
    let n = { ...t };
    for (let r of Object.keys(t)) C()(e[r], t[r]) && (n[r] = e[r]);
    return C()(e, n) ? e : n;
}
function e_(e, t) {
    let n = Object.fromEntries(
        Object.entries(t).map((t) => {
            let [n, r] = t;
            return [n, eR(e?.[n], r)];
        }),
    );
    return eR(e, n);
}
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var eO = n(620632),
    eT = n(652215);
let ek = async (e, t) => {
        let { bytes: n, filename: r, content: s, messageId: a } = t,
            i = new File([new Uint8Array(n)], r, { type: "application/json" }),
            l = {
                url: null == a ? eT.Rsh.MESSAGES(e) : eT.Rsh.MESSAGE(e, a),
                fields: [
                    {
                        name: "payload_json",
                        value: JSON.stringify({
                            content: s,
                            attachments: [{ id: "0", filename: r }],
                            allowed_mentions: { parse: [] },
                        }),
                    },
                ],
                attachments: [{ name: "files[0]", file: i, filename: r }],
                rejectWithError: !0,
            };
        return (await (null == a ? eO.Bo.post(l) : eO.Bo.patch(l))).body;
    },
    eL = 0,
    ej = {
        prepareDocument: eC.M,
        getSnapshotVersion(e) {
            let t = E.A.load().users[e],
                n = $.Ay.getState();
            return (
                (i?.account !== t || i?.panel !== n || i?.visits !== eL) && (i = { account: t, panel: n, visits: eL }),
                i
            );
        },
        isLocalDocumentValidated: function (e) {
            return ew.has(e);
        },
        loadLocal: ey,
        persistLocal: async function (e, t) {
            if (ev.get(e)?.document === t && (await ey(e)) === t) return t;
            let n = await T({ userId: e, document: t }),
                r = n.matchesInput ? t : n.document;
            if ((ew.add(r), ev.set(e, { document: r, revision: n.revision }), n.changed))
                try {
                    M.w.set(em, { accountId: e, revision: n.revision });
                } catch (e) {
                    ef.verbose("Unable to signal a committed journal change", e);
                }
            return r;
        },
        subscribeRemote: function (e, t) {
            let n = !1;
            async function r() {
                try {
                    let r = await ey(e);
                    n || null == r || t(r);
                } catch (e) {
                    ef.verbose("Unable to read a peer journal change", e);
                }
            }
            async function s(s) {
                if (null != s.newValue) {
                    if (s.key === em)
                        try {
                            let t = JSON.parse(s.newValue);
                            t.accountId === e && (null == t.revision || t.revision !== ev.get(e)?.revision) && r();
                        } catch (e) {
                            ef.verbose("Unable to read a peer journal signal", e);
                        }
                    else if ("CapSync" === s.key)
                        try {
                            let { document: r } = await T({ userId: e, legacyState: s.newValue });
                            n || null == r || (ew.add(r), t(r));
                        } catch (e) {
                            ef.verbose("Unable to merge a legacy peer journal", e);
                        }
                }
            }
            return (
                window.addEventListener("storage", s),
                window.addEventListener("focus", r),
                () => {
                    ((n = !0), window.removeEventListener("storage", s), window.removeEventListener("focus", r));
                }
            );
        },
        isReadOnly: () => E.A.isReadOnly() || w.A.isReadOnly(),
        getSnapshot: function (e) {
            let t = E.A.load().users[e];
            if (null == t) return {};
            let { projects: n, channels: r, threadDetails: s, homeDraft: a, updatedAt: i, ...l } = t;
            return {
                account: {
                    ...Object.fromEntries(
                        Object.entries(l)
                            .map((e) => {
                                let [t, n] = e;
                                return [t, es(n)];
                            })
                            .filter((e) => {
                                let [, t] = e;
                                return void 0 !== t;
                            }),
                    ),
                    ...(null == a ? {} : { homeDraft: er(ea(a)) }),
                    threadDetails: Object.fromEntries(
                        Object.entries(s).map((e) => {
                            let [t, n] = e,
                                r = et.get(n);
                            if (null == r) {
                                let e = { ...n };
                                for (let [t, n] of Object.entries(Y)) {
                                    let r = e[t];
                                    Array.isArray(r) && (e[t] = Object.fromEntries(r.map((e) => [e[n], e])));
                                }
                                ((r = Object.fromEntries(
                                    Object.entries(e)
                                        .map((e) => {
                                            let [t, n] = e;
                                            return [t, es(n)];
                                        })
                                        .filter((e) => {
                                            let [, t] = e;
                                            return void 0 !== t;
                                        }),
                                )),
                                    et.set(n, r));
                            }
                            return [t, r];
                        }),
                    ),
                    projects: Object.fromEntries(n.map((e) => [e.id, en(e)])),
                    channels: Object.fromEntries(r.map((e) => [e.channelId, en(e)])),
                },
                channelOrder: r.map((e) => e.channelId),
                serverThreadVisits: Object.fromEntries((0, A.iv)().map((e, t) => [e, t])),
                threadPanel: en($.Ay.getState()),
            };
        },
        getLocalUpdatedAt: (e) => E.A.load().users[e]?.updatedAt ?? 0,
        validateSnapshot: function (e, t) {
            null != eu(t.account) &&
                (ec(t.channelOrder), null != t.threadPanel && (0, eI.k)(t.threadPanel), ei(t.serverThreadVisits));
        },
        applySnapshot: function (e, t) {
            let n = (function (e, t) {
                var n, r;
                let s,
                    a = eu(t.account);
                if (null == a) return;
                let i = ec(t.channelOrder),
                    l = E.A.load().users[e],
                    o = ea(a.homeDraft);
                null != o &&
                    C()(o.attachments ?? [], l?.homeDraft?.attachments ?? []) &&
                    (o.attachmentSessionId = l?.homeDraft?.attachmentSessionId);
                let u = {
                        users: {
                            [e]: {
                                ...(function (e, t) {
                                    if (null == e) return t;
                                    let n = void 0 === t.config,
                                        r = null === t.config && null == t.configSavedAt,
                                        s = (t.configSavedAt ?? 0) < (e.configSavedAt ?? 0);
                                    return n || r || s ? { ...t, config: e.config, configSavedAt: e.configSavedAt } : t;
                                })(l, a),
                                updatedAt: l?.updatedAt ?? 0,
                                homeDraft: o,
                                threadDetails: a.threadDetails,
                                projects:
                                    ((s = [...(a.projects ?? [])]).every((e) => null != e.orderKey) &&
                                        s.sort((e, t) => {
                                            let n = (e.orderKey ?? "").localeCompare(t.orderKey ?? "");
                                            return 0 !== n ? n : e.id.localeCompare(t.id);
                                        }),
                                    s),
                                channels:
                                    ((n = a.channels),
                                    [...(n ?? [])].sort((e, t) => {
                                        let n = i.indexOf(e.channelId),
                                            r = i.indexOf(t.channelId),
                                            s = (-1 === n ? i.length : n) - (-1 === r ? i.length : r);
                                        return 0 !== s ? s : e.channelId.localeCompare(t.channelId);
                                    })),
                            },
                        },
                    },
                    c =
                        ((r = (0, eM.J)(u).users[e]),
                        null == l
                            ? r
                            : eR(l, {
                                  ...r,
                                  threadDetails: e_(l.threadDetails, r.threadDetails),
                                  ...(null == r.threadSummaries
                                      ? {}
                                      : { threadSummaries: e_(l.threadSummaries, r.threadSummaries) }),
                                  ...(null == r.githubTitleCache
                                      ? {}
                                      : { githubTitleCache: e_(l.githubTitleCache, r.githubTitleCache) }),
                              }));
                if (!(0, k.Sl)(c)) throw Error(eo);
                return {
                    account: c,
                    panel: null == t.threadPanel ? void 0 : (0, eI.k)(t.threadPanel),
                    visits: ei(t.serverThreadVisits),
                };
            })(e, t);
            if (null == n) return;
            let { account: r, panel: s, visits: a } = n;
            !1 !== E.A.save({ users: { ...E.A.load().users, [e]: r } }) &&
                (null != a && (0, A.mz)(a), null != s && $.Ay.restoreSnapshot(s));
        },
        subscribeLocal(e) {
            $.Ay.addChangeListener(e);
            let t = (0, A.K1)(() => {
                (eL++, e());
            });
            return () => {
                ($.Ay.removeChangeListener(e), t());
            };
        },
        subscribeUnfocus(e) {
            function t() {
                document.hidden && e();
            }
            return (
                window.addEventListener("blur", e),
                window.addEventListener("pagehide", e),
                document.addEventListener("visibilitychange", t),
                () => {
                    (window.removeEventListener("blur", e),
                        window.removeEventListener("pagehide", e),
                        document.removeEventListener("visibilitychange", t));
                }
            );
        },
    };
var eD = n(385703),
    eq = n(448761),
    eN = n(73153),
    eP = n(966608),
    eU = n(152007),
    ex = n(734057),
    eG = n(596344),
    eV = n(287809),
    e$ = n(661191),
    ez = n(485389),
    eW = n(366984),
    eJ = n(855986),
    eB = n(952604),
    eH = n(183150),
    eK = n(706496),
    eF = n(681438);
let eZ = {};
function eX(e, t) {
    if (null == t) return eZ;
    let n = /^<@!?(\d+)> !cap-req v1 (r_[a-z2-7]{8}) (name-stack|status-icon)(?:\n|$)/.exec(e.content);
    if (n?.[1] === t) return { requestId: n[2], ...("status-icon" === n[3] ? { kind: "status-icon" } : {}) };
    if (e.author.id !== t) return eZ;
    let r = /^(?:-# )?!?cap-res v1 (r_[a-z2-7]{8}) \{.*\}\s*$/.exec(e.content);
    return null == r ? eZ : { responseId: r[1] };
}
class eY {
    classify;
    botId;
    messages = new WeakMap();
    threads = new Map();
    constructor(e = eX) {
        this.classify = e;
    }
    setBot(e) {
        e !== this.botId && ((this.botId = e), this.clear());
    }
    clear() {
        ((this.messages = new WeakMap()), this.threads.clear());
    }
    prepare(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            r = this.threads.get(e),
            s = n ? new Map() : (r ?? new Map());
        for (let e of t) {
            let t = this.messages.get(e);
            if (null == t) {
                let n = r?.get(e.id);
                ((t =
                    null != n &&
                    n.content === e.content &&
                    n.authorId === e.author.id &&
                    n.replyId === e.messageReference?.message_id
                        ? n
                        : {
                              content: e.content,
                              authorId: e.author.id,
                              replyId: e.messageReference?.message_id,
                              classification: this.classify(e, this.botId),
                          }),
                    this.messages.set(e, t));
            }
            s.set(e.id, t);
        }
        0 === s.size ? this.threads.delete(e) : this.threads.set(e, s);
    }
    get(e) {
        return this.messages.get(e)?.classification ?? eZ;
    }
}
let eQ = {},
    e0 = new Set(),
    e1 = new Map(),
    e6 = new (class {
        notify;
        iconRequestIds = new Set();
        requests = {};
        botId;
        expanded = new Set();
        runs = new WeakMap();
        channelRuns = new Map();
        streams = new WeakMap();
        messageInputs = new eY();
        knownByThread = new Map();
        channelVersions = new Map();
        inputVersions = new Map();
        botVersion = {};
        prepareMessages(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            this.messageInputs.prepare(e, t, n);
        }
        resetPresentationInputs() {
            (this.messageInputs.setBot(void 0),
                this.messageInputs.clear(),
                (this.requests = {}),
                this.iconRequestIds.clear(),
                (this.botId = void 0),
                this.knownByThread.clear(),
                this.channelVersions.clear(),
                this.inputVersions.clear(),
                (this.botVersion = {}),
                (this.runs = new WeakMap()),
                (this.streams = new WeakMap()),
                this.channelRuns.clear(),
                this.expanded.clear(),
                this.emit());
        }
        releaseChannel(e) {
            this.channelRuns.delete(e);
        }
        constructor(e) {
            this.notify = e;
        }
        getInputVersion(e) {
            return this.inputVersions.get(e) ?? this.botVersion;
        }
        emit(e) {
            this.notify(e);
        }
        publishCapRequestGroups(e, t) {
            if (this.requests === e && this.botId === t) return;
            let n = this.botId !== t;
            n && ((this.botVersion = {}), this.inputVersions.clear(), this.expanded.clear(), this.channelRuns.clear());
            let r = new Set();
            for (let t of new Set([...Object.keys(this.requests), ...Object.keys(e)])) {
                let n = this.requests[t],
                    s = e[t];
                if (n !== s) for (let e of [n, s]) null != e && r.add(e.channelId);
            }
            for (let [t, n] of (this.knownByThread.clear(), Object.entries(e))) {
                let e = this.knownByThread.get(n.channelId);
                (null == e && ((e = new Map()), this.knownByThread.set(n.channelId, e)), e.set(n.messageId, t));
            }
            for (let e of r)
                (this.channelVersions.set(e, (this.channelVersions.get(e) ?? 0) + 1), this.inputVersions.set(e, {}));
            for (let n of (this.messageInputs.setBot(t), (this.requests = e), (this.botId = t), r)) this.prepareRuns(n);
            this.emit(n ? void 0 : r);
        }
        connectedKeys(e) {
            let t,
                n = new Set(e.keys);
            do
                for (let r of ((t = n.size), this.channelRuns.get(e.channelId) ?? []))
                    if ([...r.keys].some((e) => n.has(e))) for (let e of r.keys) n.add(e);
            while (n.size !== t);
            return n;
        }
        isCapRequestRunExpanded(e) {
            let t = this.runs.get(e);
            return t?.expanded ?? !1;
        }
        setCapRequestRunExpanded(e, t) {
            let n = this.runs.get(e);
            if (null == n) return;
            let r = !1;
            for (let e of this.connectedKeys(n))
                this.expanded.has(e) !== t && (t ? this.expanded.add(e) : this.expanded.delete(e), (r = !0));
            r && (this.prepareRuns(n.channelId), this.emit(new Set([n.channelId])));
        }
        getCapRequestGroupLabel(e) {
            return this.runs.get(e)?.label;
        }
        getGroupVersion(e) {
            return this.runs.get(e)?.version ?? eQ;
        }
        prepareRun(e) {
            let t = this.prepareLabel(e),
                n = [...this.connectedKeys(e)].some((e) => this.expanded.has(e));
            (t !== e.label || n !== e.expanded) && ((e.label = t), (e.expanded = n), (e.version = {}));
        }
        prepareRuns(e) {
            for (let t of this.channelRuns.get(e) ?? []) this.prepareRun(t);
        }
        prepareGroupPresentations(e) {
            for (let t of e) {
                if (t.type !== eT.TZK.MESSAGE_GROUP_IGNORED) continue;
                let e = this.runs.get(t);
                null != e && this.prepareRun(e);
            }
        }
        prepareLabel(e) {
            let t = 1 === e.roles.size && e.roles.has("response") ? "response" : "request",
                n = `Cap ${t}`,
                r = 1 !== e.keys.size;
            if ((r && (n = `${e.keys.size} Cap ${t}s`), e.named)) {
                let t = new Set(
                    [...e.keys].map(
                        (t) =>
                            this.requests[t.slice(e.channelId.length + 1)]?.kind ??
                            (this.iconRequestIds.has(t) ? "status-icon" : "name-stack"),
                    ),
                );
                if (1 === t.size) {
                    let e;
                    (t.has("status-icon")
                        ? "" == (e = r ? "Status icons" : "Status icon") && (e = r ? "Status icons" : "Status icon")
                        : (e = r ? "Stack names" : "Stack name"),
                        (n += `: ${e}`));
                }
            }
            let s = new Set(
                [...e.keys].flatMap((t) => {
                    let n = this.requests[t.slice(e.channelId.length + 1)]?.status;
                    return null == n ? [] : [n];
                }),
            );
            if (1 !== s.size) return n;
            let a = s.values().next().value;
            return null == a
                ? n
                : `${n} \xb7 ${{ pending: "Waiting", answered: "Answered", timed_out: "Timed out", ignored: "Ignored" }[a]}`;
        }
        prepareRequests(e, t) {
            let n = new Map(this.knownByThread.get(t)),
                r = new Set(n.values()),
                s = new Map();
            for (let a of e) {
                if (a.type !== eT.TZK.MESSAGE) continue;
                let e = this.messageInputs.get(a.content),
                    i = e.requestId;
                null != i &&
                    ("status-icon" === e.kind
                        ? this.iconRequestIds.add(`${t}:${i}`)
                        : this.iconRequestIds.delete(`${t}:${i}`),
                    n.set(a.content.id, i),
                    s.set(a.content.id, i),
                    r.add(i));
            }
            return { known: n, named: r, requestMessages: s };
        }
        reuseUnchangedRuns(e, t, n) {
            if (null == n) return { result: e, runs: t };
            let r = new Map(n.flatMap((e) => (e.type === eT.TZK.MESSAGE_GROUP_IGNORED ? [[e.key, e]] : []))),
                s = new Map();
            for (let t = 0; t < e.length; t++) {
                let n = e[t];
                if (n.type !== eT.TZK.MESSAGE_GROUP_IGNORED) continue;
                let a = r.get(n.key),
                    i = this.runs.get(n),
                    l = null == a ? void 0 : this.runs.get(a);
                if (null == a || null == i || null == l) continue;
                let o = n.content.length === a.content.length && n.content.every((e, t) => e === a.content[t]),
                    u =
                        i.named === l.named &&
                        i.keys.size === l.keys.size &&
                        [...i.keys].every((e) => l.keys.has(e)) &&
                        i.roles.size === l.roles.size &&
                        [...i.roles].every((e) => l.roles.has(e));
                o && u && n.hasJumpTarget === a.hasJumpTarget && ((e[t] = a), s.set(i, l));
            }
            return {
                result: e.length === n.length && e.every((e, t) => e === n[t]) ? n : e,
                runs: t.map((e) => s.get(e) ?? e),
            };
        }
        groupCapClientRequestMessages(e, t) {
            let n;
            if (null == this.botId) return e;
            this.prepareMessages(
                t,
                e.flatMap((e) => (e.type === eT.TZK.MESSAGE ? [e.content] : [])),
            );
            let r = this.channelVersions.get(t) ?? 0,
                s = this.streams.get(e);
            if (s?.version === r && s.botId === this.botId && s.channelId === t)
                return (this.channelRuns.set(t, s.runs), this.prepareRuns(t), s.result);
            let { known: a, named: i, requestMessages: l } = this.prepareRequests(e, t),
                o = [],
                u = [];
            for (let r of e) {
                let e,
                    s = "request";
                if (
                    (r.type === eT.TZK.MESSAGE &&
                        null == (e = l.get(r.content.id)) &&
                        r.content.author.id === this.botId &&
                        ((s = "response"),
                        (e =
                            this.messageInputs.get(r.content).responseId ??
                            a.get(r.content.messageReference?.message_id))),
                    null == e || r.type !== eT.TZK.MESSAGE)
                ) {
                    ((n = void 0), o.push(r));
                    continue;
                }
                if (null == n) {
                    n = { type: eT.TZK.MESSAGE_GROUP_IGNORED, key: `cap-request:${r.content.id}`, content: [] };
                    let e = {
                        channelId: t,
                        keys: new Set(),
                        roles: new Set(),
                        named: !0,
                        label: void 0,
                        expanded: !1,
                        version: eQ,
                    };
                    (this.runs.set(n, e), u.push(e), o.push(n));
                }
                let c = this.runs.get(n);
                (c.keys.add(`${t}:${e}`),
                    c.roles.add(s),
                    c.named && (c.named = i.has(e)),
                    n.content.push(r),
                    r.jumpTarget && (n.hasJumpTarget = !0));
            }
            let c = this.reuseUnchangedRuns(o, u, s?.result);
            return (
                this.channelRuns.set(t, c.runs),
                this.prepareRuns(t),
                this.streams.set(e, { version: r, botId: this.botId, channelId: t, ...c }),
                c.result
            );
        }
    })(
        (0, S.N_)(
            "Cap request groups",
            function (e) {
                for (let e of e1.values()) {
                    let t = e6.getInputVersion(e.channelId);
                    t !== e.version && ((e.result = e2(e.input, e.channelId)), (e.version = t));
                }
                (e5(e), e7());
            },
            () => e1.clear(),
        ),
    );
function e3(e) {
    o = e;
}
function e2(e, t) {
    try {
        return e6.groupCapClientRequestMessages(e, t);
    } catch (t) {
        return (o?.(t), e);
    }
}
function e5(e) {
    for (let t of e1.values())
        if (null == e || e.has(t.channelId))
            try {
                e6.prepareGroupPresentations(t.result);
            } catch (e) {
                o?.(e);
            }
}
function e7() {
    for (let e of e0) (0, S.N_)("Cap request listener", e)();
}
function e4(e) {
    return (
        e0.add(e),
        () => {
            e0.delete(e);
        }
    );
}
function e8(e) {
    l !== e && ((l = e), e1.clear(), e6.resetPresentationInputs());
}
function e9(e, t) {
    e6.prepareMessages(e, t, !0);
}
function te(e, t, n, r) {
    if (r !== l) return;
    let s = e2(t, n);
    (e1.set(e, { input: t, channelId: n, result: s, version: e6.getInputVersion(n) }), e5(new Set([n])), e7());
}
function tt(e) {
    let t = e1.get(e);
    null != t &&
        (e1.delete(e), [...e1.values()].some((e) => e.channelId === t.channelId) || e6.releaseChannel(t.channelId));
}
function tn(e, t) {
    try {
        e6.publishCapRequestGroups(e, t);
    } catch (e) {
        (o?.(e), e1.clear(), e6.resetPresentationInputs());
    }
}
function tr(e) {
    return e6.isCapRequestRunExpanded(e);
}
function ts(e, t) {
    e6.setCapRequestRunExpanded(e, t);
}
function ta(e) {
    return e6.getCapRequestGroupLabel(e);
}
function ti(e, t) {
    return e6.groupCapClientRequestMessages(e, t);
}
function tl() {
    return l;
}
function to(e) {
    return e6.getGroupVersion(e);
}
function tu(e, t, n) {
    let r = e1.get(e);
    return r?.input === t && r.channelId === n ? r.result : t;
}
var tc = n(762230),
    td = n(973681);
function th(e, t) {
    return (
        e === t ||
        (null != e &&
            null != t &&
            e.guildId === t.guildId &&
            e.channelId === t.channelId &&
            e.messageId === t.messageId)
    );
}
class tp {
    viewPresentations = new WeakMap();
    viewSources = new WeakMap();
    parsedHeaders = new WeakMap();
    threads = new Map();
    collections = new WeakMap();
    update(e, t) {
        let n = this.threads.get(e);
        if (n?.collection === t) return !1;
        let r = this.captureInputs(t, n),
            s = this.prepareSources(r, n),
            a = this.prepareRows(r, s, n);
        return (
            this.collections.set(t, r),
            this.threads.set(e, { ...r, sources: s, presentations: a, version: (n?.version ?? 0) + 1 }),
            !0
        );
    }
    captureInputs(e, t) {
        let n = new Map(),
            r = new Map(),
            s = e.toArray(),
            a = null != t && t.records.size === s.length;
        for (let e of s)
            (n.set(e.id, e),
                r.set(e.id, this.parseHeader(e, t?.headers.get(e.id))),
                (a = a && t?.records.get(e.id)?.author.id === e.author.id));
        let { authors: i, followingIds: l } = a && null != t ? t : this.indexAuthors(s),
            o = new Map();
        for (let e of s) {
            let t = e.messageReference;
            if (t?.type !== tc.S.FORWARD) continue;
            let n = `${e.author.id}:${t.channel_id}:${t.message_id}`;
            o.has(n) || o.set(n, e.messageSnapshots[0]?.message.content);
        }
        return { collection: e, messages: s, records: n, headers: r, authors: i, followingIds: l, snapshots: o };
    }
    prepareSources(e, t) {
        let { messages: n, followingIds: r, records: s, headers: a } = e,
            i = new Map();
        for (let e of n) {
            let n = r.get(e.id),
                l = null == n ? void 0 : s.get(n),
                o = t?.followingIds.get(e.id),
                u = null == o ? void 0 : t?.headers.get(o),
                c = null == l ? void 0 : a.get(l.id),
                d = e.messageReference?.type === tc.S.FORWARD && (o !== n || u !== c);
            if (t?.records.get(e.id) === e && !d) {
                i.set(e.id, t.sources.get(e.id) ?? null);
                continue;
            }
            let h = this.resolve(e, a.get(e.id), l, a),
                p = t?.sources.get(e.id);
            i.set(e.id, th(p, h) ? (p ?? null) : h);
        }
        return i;
    }
    prepareRows(e, t, n) {
        let { messages: r, snapshots: s } = e,
            a = new Map();
        for (let e of r) {
            let r = t.get(e.id);
            if (null == r) continue;
            let i = `${e.author.id}:${r.channelId}:${r.messageId}`,
                l = s.get(i),
                o = n?.presentations.get(e.id);
            if (
                null != n &&
                n.records.get(e.id)?.content === e.content &&
                n.snapshots.get(i) === l &&
                o?.source === r &&
                null != o
            ) {
                a.set(e.id, o);
                continue;
            }
            let u = (0, td.Mg)(e.content, l),
                c = o?.source === r && o.preview === u ? o : { source: r, preview: u };
            a.set(e.id, c);
        }
        return a;
    }
    getPresentation(e, t) {
        return this.threads.get(e)?.presentations.get(t) ?? null;
    }
    preparePresentation(e) {
        let t = this.threads.get(e.channel_id);
        if (t?.records.get(e.id) === e) return t.presentations.get(e.id) ?? null;
        let n = this.prepareMessage(e);
        if (null == n) return null;
        let r = t?.snapshots.get(`${e.author.id}:${n.channelId}:${n.messageId}`),
            s = this.viewPresentations.get(e);
        if (s?.source === n && s.snapshotText === r) return s.presentation;
        let a = { source: n, preview: (0, td.Mg)(e.content, r) };
        return (this.viewPresentations.set(e, { source: n, snapshotText: r, presentation: a }), a);
    }
    hasMessage(e, t) {
        return this.threads.get(e)?.records.has(t) ?? !1;
    }
    hasLoadedMessage(e) {
        return this.threads.get(e.channel_id)?.records.get(e.id) === e;
    }
    prepareMessage(e) {
        let t = this.threads.get(e.channel_id);
        if (t?.records.get(e.id) === e) return t.sources.get(e.id) ?? null;
        let n = this.viewSources.get(e);
        if (null != n && n.collection === t?.collection) return n.source;
        let r = this.parseHeader(e, t?.headers.get(e.id)),
            s = null == t ? void 0 : this.getFollowing(t.collection, e),
            a = this.resolve(e, r, s, t?.headers ?? new Map()),
            i = th(n?.source, a) ? (n?.source ?? null) : a;
        return (this.viewSources.set(e, { collection: t?.collection, source: i }), i);
    }
    get(e, t) {
        return this.threads.get(e)?.sources.get(t) ?? null;
    }
    getVersion(e) {
        return this.threads.get(e)?.version ?? 0;
    }
    getFollowing(e, t) {
        let n = this.collections.get(e),
            r = n?.authors.get(t.author.id) ?? [],
            s = 0,
            a = r.length;
        for (; s < a;) {
            let e = Math.floor((s + a) / 2);
            0 >= e$.default.compare(r[e], t.id) ? (s = e + 1) : (a = e);
        }
        return n?.records.get(r[s]);
    }
    delete(e) {
        return this.threads.delete(e);
    }
    indexAuthors(e) {
        let t = new Map();
        for (let n of [...e].sort((e, t) => e$.default.compare(e.id, t.id))) {
            let e = t.get(n.author.id) ?? [];
            (e.push(n.id), t.set(n.author.id, e));
        }
        let n = new Map();
        for (let e of t.values()) for (let t = 1; t < e.length; t++) n.set(e[t - 1], e[t]);
        return { authors: t, followingIds: n };
    }
    parseHeader(e, t) {
        if (t?.content === e.content) return t;
        let n = this.parsedHeaders.get(e);
        if (null != n) return n;
        let r = e.content.startsWith("-# [Following up](") ? (0, td.fC)(e.content) : null,
            s = { content: e.content, source: r, headerOnly: null != r && e.content === (0, td.o6)(r) };
        return (this.parsedHeaders.set(e, s), s);
    }
    resolve(e, t, n, r) {
        if (e.type !== eq.l.DEFAULT || e.author.bot) return null;
        let s = t?.source ?? null,
            a = e.messageReference;
        if (a?.type === tc.S.FORWARD) {
            let e = null == n ? void 0 : r.get(n.id);
            s = e?.headerOnly === !0 ? e.source : null;
        }
        return null != s && null != a && (a.channel_id !== s.channelId || a.message_id !== s.messageId) ? null : s;
    }
}
let tg = new R.A("CapMessageContextPresentationStore");
class tf extends eJ.Ay.Store {
    static displayName = "CapMessageContextPresentationStore";
    initialize() {
        ((0, eH.T4)(h),
            (this.model = new tp()),
            (this.views = new Map()),
            (this.accountId = void 0),
            (this.allowed = !1),
            (0, eH.qj)((e) => tg.error("Unable to prepare request groups", e)),
            this.waitFor(v.default, eV.default, ex.A, eG.A, eD.A),
            this.syncWith(
                [v.default, eV.default, ex.A, eD.A],
                (0, S.N_)("CapMessageContextPresentationStore", () => this.synchronize()),
            ),
            this.synchronize());
    }
    currentAccountId() {
        let e = v.default.getId();
        return e === eV.default.getCurrentUser()?.id ? e : void 0;
    }
    isEligible(e) {
        let t = ex.A.getChannel(e);
        return this.allowed && this.accountId === this.currentAccountId() && (0, ez.L)() && null != t && (0, eF.ru)(t);
    }
    protect(e) {
        try {
            e();
        } catch (e) {
            for (let [e, t] of ((this.model = new tp()), this.views))
                null != t.presentation && ((t.presentation = null), (0, eK.Ai)(e));
            tg.error("Unable to prepare message context", e);
        }
    }
    synchronize() {
        let e = !1;
        return (
            this.protect(() => {
                let t = this.currentAccountId(),
                    n = null != t && (0, ez.L)(),
                    r = t !== this.accountId || n !== this.allowed;
                for (let [s, a] of (r &&
                    ((this.model = new tp()), (this.accountId = t), (this.allowed = n), (0, eH.O)(n ? t : void 0)),
                n && (0, eH.z3)(eD.A.getCapRequests(), (0, eB.mG)()),
                this.views)) {
                    let t = a.accountId === this.accountId && this.isEligible(a.message.channel_id);
                    if (r || t !== a.eligible) {
                        let t = a.presentation;
                        (this.prepareView(s, a), (e = t !== a.presentation || e));
                    }
                }
            }),
            e
        );
    }
    prepareThread(e) {
        let t = !1;
        return (
            this.protect(() => {
                if (!this.isEligible(e)) return;
                let n = eG.A.getMessages(e);
                if (((0, eH.PN)(e, n.toArray()), (t = this.model.update(e, n))))
                    for (let [t, n] of this.views) n.message.channel_id === e && this.publishView(t, n);
            }),
            t
        );
    }
    open(e, t) {
        (this.views.set(e, {
            accountId: this.currentAccountId(),
            message: t,
            presentation: null,
            eligible: !1,
            loaded: !1,
        }),
            this.setInput(e, t));
    }
    close(e) {
        this.views.delete(e);
    }
    setInput(e, t) {
        let n = this.views.get(e);
        null != n &&
            n.accountId === this.currentAccountId() &&
            this.protect(() => {
                ((n.message = t), this.prepareView(e, n));
            });
    }
    prepareView(e, t) {
        ((t.eligible = t.accountId === this.accountId && this.isEligible(t.message.channel_id)),
            t.eligible && this.model.update(t.message.channel_id, eG.A.getMessages(t.message.channel_id)),
            (t.loaded = this.model.hasLoadedMessage(t.message)),
            this.publishView(e, t));
    }
    publishView(e, t) {
        let n = null;
        t.eligible &&
            (n =
                t.loaded && this.model.hasMessage(t.message.channel_id, t.message.id)
                    ? this.model.getPresentation(t.message.channel_id, t.message.id)
                    : this.model.preparePresentation(t.message));
        let r = t.presentation;
        n !== r &&
            (null == n || null == r || n.source !== r.source || n.preview !== r.preview) &&
            ((t.presentation = n), (0, eK.Ai)(e));
    }
    get(e) {
        let t = this.views.get(e);
        return t?.accountId === this.currentAccountId() && (0, ez.L)() ? (t?.presentation ?? null) : null;
    }
    getFollowing(e, t) {
        if (this.accountId === this.currentAccountId() && (0, ez.L)()) return this.model.getFollowing(e, t);
    }
}
var tm = n(857529),
    tw = n(396055),
    tv = n(607525),
    ty = n(537595);
let tA = !1,
    tS = 0,
    tE = new ty.r(),
    tb = new Map(),
    tC = new Set(),
    tI = new Set(),
    tM = new Set(),
    tR = (0, eB.l3)(),
    t_ = new Set();
function tO(e) {
    let t = ex.A.getChannel(e);
    return (
        !tI.has(e) &&
        null != t &&
        (0, tm.r)(t) &&
        (eU.A.hasJoined(e) || (t.isArchivedThread() && null != eD.A.getRememberedThread(e)))
    );
}
function tT(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        r = arguments.length > 3 ? arguments[3] : void 0;
    if (!tA || !(0, ez.L)() || tI.has(e) || (tM.has(e) && !n)) return;
    (n && tM.delete(e),
        (0, eW.u)(
            e,
            t.flatMap((e) => (null == e.id ? [] : [{ ...e, id: e.id }])),
        ));
    let s = ex.A.getChannel(e),
        a = eV.default.getCurrentUser()?.id;
    if (null == a || null == s || !tO(e)) return;
    let i = (0, eB.l3)(),
        l = tb.get(e),
        o = t.flatMap((t) => {
            if (null == t.id) return [];
            let i = r?.id === t.id ? r : eG.A.getMessage(e, t.id),
                l = eD.A.getDerivedMessage(e, t.id),
                o = l?.summary.authorId ?? eD.A.getThreadDetails(e)?.messageAuthors?.[t.id],
                u = t.author ?? (null == o ? i?.author : { id: o, bot: l?.summary.authorKind === "bot" }),
                c = null != t.components || null != t.content || null != t.embeds || null != t.attachments;
            if (n && null == u && c)
                return (
                    !(async function (e, t) {
                        let n = eV.default.getCurrentUser()?.id,
                            r = `${n}:${e}:${t}`;
                        if (tC.has(r)) return;
                        tC.add(r);
                        let s = tb.get(e),
                            a = tS;
                        try {
                            let r = await eP.A.fetchMessage({ channelId: e, messageId: t });
                            tA &&
                                a === tS &&
                                null != r &&
                                eV.default.getCurrentUser()?.id === n &&
                                tb.get(e) === s &&
                                tT(e, [{ id: t }], !1, r);
                        } catch {
                        } finally {
                            tC.delete(r);
                        }
                    })(e, t.id),
                    []
                );
            let d = {
                    id: t.id,
                    channel_id: e,
                    type: t.type ?? i?.type,
                    author: u,
                    content: t.content ?? (n ? void 0 : i?.content),
                    components: t.components ?? (n ? void 0 : i?.components),
                    embeds: t.embeds ?? (n ? void 0 : i?.embeds),
                    attachments: t.attachments ?? (n ? void 0 : i?.attachments),
                    mentions: t.mentions ?? (n ? void 0 : i?.mentions),
                    timestamp: t.timestamp ?? l?.summary.createdAt ?? i?.timestamp,
                    edited_timestamp:
                        t.edited_timestamp ?? (n ? void 0 : i?.editedTimestamp) ?? (c ? void 0 : l?.summary.updatedAt),
                    observedUpdateAt: n && null == t.edited_timestamp && null == t.timestamp && c ? Date.now() : void 0,
                },
                h = s.totalMessageSent ?? s.messageCount,
                p = (0, tv.f)(d, {
                    threadId: e,
                    currentUserId: a,
                    capUserId: eB.CH,
                    previous: l,
                    authorId: o,
                    starter: String(t.id) === e || t.type === eq.l.THREAD_STARTER_MESSAGE || 1 === h,
                    componentsNormalized: null == t.components && i?.components != null,
                });
            return p === l ? [] : [p];
        });
    0 !== o.length &&
        eN.h.wait(
            (0, S.N_)("Cap deferred input", () => {
                tA &&
                    eV.default.getCurrentUser()?.id === a &&
                    (0, eB.l3)() === i &&
                    tb.get(e) === l &&
                    tO(e) &&
                    (0, tw.E4)(e, o);
            }),
        );
}
function tk(e, t) {
    let n = eV.default.getCurrentUser()?.id;
    (0, ez.L)() &&
        (null != eD.A.getThreadDetails(e) || null != eD.A.getThreadSummary(e)) &&
        eN.h.wait(
            (0, S.N_)("Cap deferred input", () => {
                eV.default.getCurrentUser()?.id === n && (0, tw.pb)(e, t);
            }),
        );
}
function tL() {
    if (!(0, ez.L)() || null == (0, eB.l3)()) {
        (t_.clear(), tI.clear(), tM.clear());
        return;
    }
    let e = eV.default.getCurrentUser()?.id,
        t = (0, eB.l3)(),
        n = eD.A.getChannels();
    e !== d && (tI.clear(), tM.clear());
    let r = e !== d || t !== tR || n !== c;
    ((d = e), (tR = t), (c = n));
    let s = new Set();
    for (let { channelId: e } of n)
        for (let t of ex.A.getAllThreadsForParent(e)) {
            if (!tO(t.id)) continue;
            s.add(t.id);
            let e = eG.A.getMessage(t.parent_id, e$.default.castChannelIdAsMessageId(t.id));
            if (
                (null != e &&
                    eD.A.getDerivedMessage(t.id, e.id)?.summary.hasBody !== !0 &&
                    ((0, eW.u)(t.parent_id, [e]), tT(t.id, [{ id: e.id }], !1, e)),
                r || !t_.has(t.id))
            ) {
                let e = [];
                (eG.A.getMessages(t.id).forEach((t) => {
                    e.push({ id: t.id });
                }),
                    tT(t.id, e));
            }
            let n = t.lastMessageId,
                a = eD.A.getStatusObservation(t.id)?.lastMessageId;
            null != n && (null == a || e$.default.compare(n, a) > 0) && tT(t.id, [{ id: n }]);
        }
    t_ = s;
}
function tj() {
    (t_.clear(), (d = void 0));
}
function tD(e, t) {
    t === eV.default.getCurrentUser()?.id && eU.A.hasJoined(e) && (tI.delete(e), t_.delete(e), tL());
}
var tq = n(881770),
    tN = n(560307);
function tP() {
    let e = !0;
    if (!tA) {
        for (let e of ((tA = !0),
        !(function () {
            let e;
            if (null != u) return;
            let t = (e = new tf(
                eN.h,
                (0, S.Lb)("CapMessageContextPresentationStore", {
                    MESSAGE_CREATE: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    MESSAGE_UPDATE: (t) => {
                        let { message: n } = t;
                        return null != n.channel_id && e.prepareThread(n.channel_id);
                    },
                    MESSAGE_DELETE: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    MESSAGE_DELETE_BULK: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    LOAD_MESSAGES_SUCCESS: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    LOAD_MESSAGES_AROUND_SUCCESS: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    LOAD_MESSAGES_SUCCESS_CACHED: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    TRUNCATE_MESSAGES: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    CLEAR_MESSAGES: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                    LOCAL_MESSAGES_LOADED: (t) => {
                        let { channelId: n } = t;
                        return e.prepareThread(n);
                    },
                }),
            ));
            ((u = t), (0, eK.Xe)(t));
        })(),
        tE.subscribe(
            "THREAD_CREATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { channel: t } = e;
                    return tD(t.id, eV.default.getCurrentUser()?.id);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "THREAD_MEMBER_LOCAL_UPDATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { id: t, userId: n } = e;
                    return tD(t, n);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "THREAD_MEMBER_UPDATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { id: t, userId: n } = e;
                    return tD(t, n);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "THREAD_MEMBERS_UPDATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { id: t, addedMembers: n } = e,
                        r = eV.default.getCurrentUser()?.id;
                    n?.some((e) => e.userId === r) && tD(t, r);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "MESSAGE_CREATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { message: t, channelId: n, optimistic: r } = e;
                    r || tT(n, [t], !0);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "MESSAGE_UPDATE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { message: t } = e;
                    null != t.channel_id && tT(t.channel_id, [t], !0);
                },
                tj,
            ),
        ),
        ["LOAD_MESSAGES_SUCCESS", "LOAD_MESSAGES_AROUND_SUCCESS", "LOCAL_MESSAGES_LOADED"]))
            tE.subscribe(
                e,
                (0, S.N_)(
                    "Cap message input",
                    (e) => {
                        let { channelId: t, messages: n } = e;
                        return tT(t, n);
                    },
                    tj,
                ),
            );
        for (let e of (tE.subscribe(
            "MESSAGE_DELETE",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { channelId: t, id: n } = e;
                    return tk(t, [n]);
                },
                tj,
            ),
        ),
        tE.subscribe(
            "MESSAGE_DELETE_BULK",
            (0, S.N_)(
                "Cap message input",
                (e) => {
                    let { channelId: t, ids: n } = e;
                    return tk(t, n);
                },
                tj,
            ),
        ),
        ["CAP_THREAD_REMOVE", "CAP_THREAD_DETAILS_CLEAR"]))
            tE.subscribe(
                e,
                (0, S.N_)(
                    "Cap message input",
                    (t) => {
                        let { threadId: n } = t;
                        (tb.set(n, (tb.get(n) ?? 0) + 1), ("CAP_THREAD_REMOVE" === e ? tI : tM).add(n));
                    },
                    tj,
                ),
            );
        (tE.subscribe(
            "CONNECTION_OPEN",
            (0, S.N_)(
                "Cap message input",
                () => {
                    (t_.clear(), tL());
                },
                tj,
            ),
        ),
            tE.subscribe(
                "LOGOUT",
                (0, S.N_)(
                    "Cap message input",
                    () => {
                        (t_.clear(), (d = void 0), tb.clear());
                    },
                    tj,
                ),
            ),
            tE.listen(eD.A, (0, S.N_)("Cap message sources", tL, tj)),
            tE.listen(ex.A, (0, S.N_)("Cap message sources", tL, tj)),
            tE.listen(eU.A, (0, S.N_)("Cap message sources", tL, tj)),
            tE.listen(eV.default, (0, S.N_)("Cap message sources", tL, tj)),
            tL());
    }
    let t = (0, g.VV)(() => f.A.emitChange()),
        n = (function () {
            function e() {
                try {
                    (0, tq.jL)();
                } finally {
                    (0, tN.NR)();
                }
            }
            return (window.addEventListener("pagehide", e), () => window.removeEventListener("pagehide", e));
        })();
    return (
        !(async function (e) {
            try {
                await (async function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
                    if (
                        ((0, B.BT)(K.z),
                        (0, H.Z1)(ek),
                        await (s ??= (async function () {
                            let e = E.A.beginIndexedHydration();
                            try {
                                let n,
                                    r = performance.now(),
                                    s = M.w.getRaw("CapLocalStore");
                                if (
                                    null == s ||
                                    (JSON.parse(s)?._state?.indexedDB === 1 && JSON.parse(s)?._state?.startup == null)
                                ) {
                                    let e = await x({
                                        settings: !0,
                                        requireExisting: null != s,
                                        initialize: null == s,
                                    });
                                    if (null != e.startup) {
                                        E.A.hydrateIndexedSettings(e.startup);
                                        try {
                                            M.w.setRaw("CapLocalStore", E.A.indexedHeader());
                                        } catch (e) {
                                            (0, S.f3)("Unable to cache Cap startup settings", e);
                                        }
                                    }
                                    N.verbose("Startup settings available", { durationMs: performance.now() - r });
                                }
                                if (null == s || JSON.parse(s)?._state?.indexedDB === 1) {
                                    let e = await x({
                                        read: "summary",
                                        requireExisting: !0,
                                        startup: null == s ? void 0 : (0, D.l0)(JSON.parse(s)._state),
                                    });
                                    (null != e.state && E.A.hydrateIndexedSummary(e.state),
                                        N.verbose("Thread headers available", { durationMs: performance.now() - r }));
                                }
                                let a = await V(e),
                                    i = new G(a);
                                (E.A.completeIndexedHydration(a, (e) => i.persist(e)),
                                    N.verbose("Account hydration complete", { durationMs: performance.now() - r }));
                                let l = !1;
                                function t(e) {
                                    (e?.key == null || e.key === q || P(e.key)) &&
                                        ((l = !0),
                                        null == n &&
                                            (n = (async function () {
                                                try {
                                                    for (
                                                        ;
                                                        (function () {
                                                            let e = l;
                                                            return ((l = !1), e);
                                                        })();
                                                    )
                                                        await (async function () {
                                                            try {
                                                                for (;;) {
                                                                    if (!(await E.A.flush())) return;
                                                                    let e = E.A.load(),
                                                                        t = await V();
                                                                    if (e === E.A.load()) {
                                                                        ((i = new G(t)),
                                                                            E.A.completeIndexedHydration(t, (e) =>
                                                                                i.persist(e),
                                                                            ));
                                                                        return;
                                                                    }
                                                                }
                                                            } catch (e) {
                                                                (0, S.f3)("Unable to refresh Cap account storage", e);
                                                            }
                                                        })();
                                                } finally {
                                                    n = void 0;
                                                }
                                            })()));
                                }
                                return (
                                    window.addEventListener("storage", t),
                                    window.addEventListener("focus", () => t()),
                                    !0
                                );
                            } catch (e) {
                                return (
                                    (0, S.km)(
                                        "storage",
                                        `Cap could not load its saved data: ${e instanceof Error ? e.message : "Storage unavailable"}. The saved copy was kept.`,
                                        e,
                                    ),
                                    E.A.restoreLegacyPersistence(),
                                    !1
                                );
                            }
                        })()),
                        !e())
                    )
                        return;
                    (0, p.sJ)(J, {
                        isFocused: () => y.A.isFocused(),
                        subscribe: (e) => (y.A.addChangeListener(e), () => y.A.removeChangeListener(e)),
                    });
                    let t = await eE();
                    if (e()) {
                        let e = v.default.getId();
                        if (t && null != e)
                            try {
                                if (
                                    (function (e, t) {
                                        let n = E.A.load(),
                                            r = n.users[e];
                                        if (r?.config != null || r?.configSavedAt != null || null == t) return !1;
                                        let s = {};
                                        for (let [e, n] of Object.entries(t.records))
                                            e === eh || e === eg || e.startsWith(ep)
                                                ? (s[e] = n)
                                                : e === ed &&
                                                  (n.deleted || !(0, X.n)(n.value)
                                                      ? (s[e] = n)
                                                      : (s[e] = {
                                                            ...n,
                                                            value: Object.fromEntries(
                                                                Object.entries(n.value).filter((e) => {
                                                                    let [t] = e;
                                                                    return "config" === t || "configSavedAt" === t;
                                                                }),
                                                            ),
                                                        }));
                                        if (0 === Object.keys(s).length) return !1;
                                        let a = (0, el.kE)(JSON.stringify({ ...t, records: s }), e),
                                            i = eu((0, el.El)(a).account);
                                        if (i?.config == null) return !1;
                                        let { config: l } = (0, F.RL)(i.config);
                                        if (null == l)
                                            throw Error(
                                                "Could not read the saved configuration in the local Cap sync checkpoint. The original copy was kept.",
                                            );
                                        return (
                                            !1 !==
                                            E.A.save({
                                                ...n,
                                                users: {
                                                    ...n.users,
                                                    [e]: {
                                                        ...(r ?? { ...Z.Jo, channels: l.channels }),
                                                        config: l,
                                                        configSavedAt: i.configSavedAt,
                                                    },
                                                },
                                            })
                                        );
                                    })(e, w.A.getAccount(e)?.document) &&
                                    !(await E.A.flush())
                                )
                                    throw Error("The recovered Cap configuration could not be saved.");
                            } catch (e) {
                                (0, S.km)(
                                    "sync",
                                    `Cap could not restore its saved configuration from the local sync checkpoint: ${e instanceof Error ? e.message : "Storage unavailable"}. Your saved data was kept.`,
                                    e,
                                );
                            }
                        (0, m.S1)(ej);
                    }
                })(e);
            } catch (e) {
                (0, S.km)(
                    "sync",
                    `Cap could not start sync: ${e instanceof Error ? e.message : "Sync unavailable"}.`,
                    e,
                );
            }
        })(() => e),
        () => {
            ((e = !1),
                (0, m.rU)(),
                (0, p.BP)(),
                (tA = !1),
                tS++,
                tE.clear(),
                tb.clear(),
                tC.clear(),
                tI.clear(),
                tM.clear(),
                tj(),
                (c = void 0),
                t(),
                n());
        }
    );
}
function tU() {
    let e = E.A.load();
    return {
        configVersion: eD.A.getConfig()?.version ?? null,
        configState: eD.A.getConfigState(),
        storageStatus: E.A.getStorageStatus(),
        syncReadOnly: w.A.isReadOnly(),
        syncMetrics: w.A.getMetrics(),
        accounts: Object.values(e.users).map((e) => ({
            configVersion: e.config?.version ?? null,
            threads: Object.keys(e.rememberedThreads).length,
            details: Object.keys(e.threadDetails).length,
            projects: e.projects.length,
        })),
    };
}
