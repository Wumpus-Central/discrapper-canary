let n, a, i;
r.d(t, { C6: () => en, My: () => ea, S1: () => et, qQ: () => Q, no: () => ee, Or: () => Z, rU: () => er });
var s = r(435558),
    o = r(46653);
r(34006);
var l = r(952604),
    c = r(385703),
    d = r(485389),
    u = r(390239),
    h = r(389986);
r(321073);
var f = r(287809),
    y = r(610708),
    p = r(537595),
    m = r(48396),
    g = r(493631),
    w = r(235412),
    v = r(115560);
function b() {
    return { terminal: !1, children: new Map() };
}
class E {
    root = b();
    paths = new Map();
    constructor(e) {
        for (let t of e) {
            let e = this.root;
            for (let r of this.parse(t)) {
                let t = e.children.get(r);
                (null == t && ((t = b()), e.children.set(r, t)), (e = t));
            }
            e.terminal = !0;
        }
    }
    parse(e) {
        let t = this.paths.get(e);
        return (null == t && ((t = JSON.parse(e)), this.paths.set(e, t)), t);
    }
    overlaps(e) {
        let t = this.root;
        if (t.terminal) return !0;
        for (let r of this.parse(e)) {
            let e = t.children.get(r);
            if (null == e) return !1;
            if ((t = e).terminal) return !0;
        }
        return t.children.size > 0;
    }
}
function A(e) {
    return JSON.stringify([e.messageId, e.rev, e.by, e.hash, e.attachment.serialized]);
}
function I(e, t) {
    let r = Date.parse(e.editedAt ?? "") - Date.parse(t.editedAt ?? "");
    return Number.isFinite(r) && 0 !== r
        ? r
        : null != e.editedAt && null != t.editedAt && e.editedAt !== t.editedAt
          ? e.editedAt.localeCompare(t.editedAt)
          : e.rev - t.rev;
}
class S {
    clientId;
    document;
    pending;
    lastMerged;
    confirmed;
    writerId;
    contextDirty = !1;
    bootstrapKeys;
    captureCache = new WeakMap();
    constructor(e, t, { pending: r = {}, lastMerged: n, confirmed: a, bootstrap: i = !1 } = {}) {
        ((this.clientId = e),
            (this.writerId = `cap-writer:${e.slice(0, 64)}:${(0, v.A)()}`),
            (this.document = t),
            (this.pending = { ...r }),
            (this.lastMerged = n),
            (this.confirmed = a),
            (this.bootstrapKeys = new Set(
                i
                    ? Object.entries(t.records)
                          .filter((t) => {
                              let [, r] = t;
                              return 1 === r.updatedAt && r.clientId === e;
                          })
                          .map((e) => {
                              let [t] = e;
                              return t;
                          })
                    : [],
            )));
    }
    capture(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
            r = (0, w.Y2)(this.document, e, this.writerId, t, this.captureCache);
        for (let [e, t] of Object.entries(r.records))
            (0, s.isEqual)(t, this.document.records[e]) || (this.pending[e] = t);
        let n = !(0, s.isEqual)(r.records, this.document.records) || !(0, s.isEqual)(r.context, this.document.context);
        return (
            (this.contextDirty ||= !(0, s.isEqual)(r.context, this.document.context)),
            (n || r.schemaVersion !== this.document.schemaVersion) && (this.document = r),
            n
        );
    }
    merge(e, t) {
        let r = null != this.lastMerged || this.hasPending(),
            n = { ...this.document.records };
        for (let t of Object.keys(e.records)) {
            if (!this.bootstrapKeys.delete(t)) continue;
            let e = n[t];
            e?.updatedAt === 1 && e.clientId === this.clientId && delete n[t];
        }
        ((this.document = (0, w.EP)({ ...this.document, records: n }, e)),
            r && this.retainMissing(e),
            (null == this.lastMerged || I(t, this.lastMerged) >= 0) && (this.lastMerged = t));
    }
    mergeLocal(e) {
        let t = this.document,
            r = { ...t.records };
        if (this.bootstrapKeys.size > 0) {
            let t = new E(Object.keys(e.records));
            for (let e of this.bootstrapKeys) t.overlaps(e) && (delete r[e], this.bootstrapKeys.delete(e));
        }
        let n = (0, w.EP)({ ...t, records: r }, e);
        if ((0, s.isEqual)(t.records, n.records) && (0, s.isEqual)(t.context, n.context)) return !1;
        for (let [e, r] of ((this.contextDirty ||= !(0, s.isEqual)(t.context, n.context)),
        (this.document = n),
        Object.entries(n.records)))
            (0, s.isEqual)(r, t.records[e]) || (this.pending[e] = r);
        return !0;
    }
    retainMissing(e) {
        for (let [t, r] of ((this.contextDirty ||= !(0, s.isEqual)(this.document.context, e.context)),
        Object.entries(this.document.records)))
            (0, s.isEqual)(r, e.records[t]) || (this.pending[t] = r);
    }
    markKnown(e) {
        (null == this.lastMerged || I(e, this.lastMerged) >= 0) && (this.lastMerged = e);
    }
    confirm(e, t) {
        let r = (0, w.EP)({ ...(0, w.z5)(e.accountId, e.configVersion), records: this.pending }, e);
        for (let t of Object.keys(this.pending)) (0, s.isEqual)(r.records[t], e.records[t]) && delete this.pending[t];
        ((this.contextDirty = !(0, s.isEqual)(this.document.context, e.context)),
            (this.confirmed = t),
            this.markKnown(t),
            this.bootstrapKeys.clear());
    }
    hasPending() {
        return this.contextDirty || Object.keys(this.pending).length > 0;
    }
    snapshot() {
        return (0, w.El)(this.document);
    }
}
var C = r(398207),
    O = r(334545);
function M(e) {
    return (0, w.Xl)({ ...e, rev: 0 });
}
function N(e) {
    let t = [...e].sort((e, t) => (BigInt(e.id) < BigInt(t.id) ? -1 : 1));
    return t.find((e) => (0, g.B2)(e)?.legacy !== !0) ?? t[0];
}
r(624323);
let R = {
        isOperationActive: j,
        mergeRemoteMessage: G,
        scheduleConflictRetry: U,
        persistSession: z,
        removeMigratedMessages: async function (e, t, r) {
            for (let [n, a] of e.extras) {
                let i;
                try {
                    i = await (0, g.xS)(e.channelId, n);
                } catch (t) {
                    if (404 !== t.status) throw t;
                    e.extras.delete(n);
                    continue;
                }
                if (!j(e, r)) return;
                if (A((0, g.zN)(i)) !== A((0, g.zN)(a))) {
                    (await G(e, i, !1, r), U(e));
                    return;
                }
                let s = await (0, g.xS)(e.channelId, t.messageId);
                if (!j(e, r)) return;
                if (!(0, C.Lb)((0, g.zN)(s), t)) {
                    (await G(e, s, !1, r), U(e));
                    return;
                }
                (await (0, g.wJ)(e.channelId, n), e.extras.delete(n));
            }
            ((e.migrationComplete = 0 === e.extras.size), z(e));
        },
        markDirty: B,
    },
    T = !1,
    x = new (class {
        prepared;
        async prepare(e, t) {
            let r = this.prepared,
                n = r?.document;
            (null == r ||
                n?.records !== e.records ||
                n.context !== e.context ||
                n.accountId !== e.accountId ||
                n.configVersion !== e.configVersion ||
                n.schemaVersion !== e.schemaVersion) &&
                ((r = { document: e, payload: t?.(e) ?? (0, O.Z)(M(e)) }), (this.prepared = r));
            try {
                return await r.payload;
            } catch (e) {
                throw (this.prepared === r && (this.prepared = void 0), e);
            }
        }
        clear() {
            this.prepared = void 0;
        }
    })(),
    k = new (class {
        validated = new WeakMap();
        validate(e, t, r) {
            let n = this.validated.get(t.records);
            null != r &&
                (n?.userId !== e || n.validate !== r) &&
                (r(e, (0, w.El)(t)), this.validated.set(t.records, { userId: e, validate: r }));
        }
        clear() {
            this.validated = new WeakMap();
        }
    })();
function D(e) {
    return (
        n === e &&
        (0, d.L)() &&
        o.default.getId() === e.userId &&
        (0, l.mG)() === e.botId &&
        "ready" === c.A.getConfigState()
    );
}
function j(e, t) {
    return D(e) && !e.readOnly && i.isReadOnly?.() !== !0 && m.A.isEnabled() && e.remoteGeneration === t;
}
function z(e) {
    if (D(e) && !e.readOnly && i.isReadOnly?.() !== !0) {
        var t;
        ((t = i),
            (0, u.SL)(e.userId, {
                document: e.replica.document,
                pending: e.replica.pending,
                lastMerged: e.replica.lastMerged,
                confirmed: e.replica.confirmed,
                channelId: e.channelId,
                messageId: e.messageId,
                firstDirtyAt: e.firstDirtyAt,
                lastWriteAt: e.lastWriteAt,
                retryAt: e.retryAt,
                migrationComplete: e.migrationComplete,
                legacyMessageIds: [...e.extras.keys()],
                resetRequested: e.resetRequested,
            }),
            null != t.persistLocal &&
                e.localReady &&
                (async function (e, t, r) {
                    let n = e.replica.document;
                    if (n !== e.persistedDocument) {
                        e.persistedDocument = n;
                        try {
                            let a = await t(e.userId, n);
                            a !== n && r.merge(e, a);
                        } catch (t) {
                            (e.persistedDocument === n && (e.persistedDocument = void 0),
                                r.isActive(e) &&
                                    r.reportError(
                                        t instanceof Error ? t.message : "Could not save Cap data in this browser.",
                                    ));
                        }
                    }
                })(e, t.persistLocal, { isActive: D, merge: _, reportError: (e) => (0, u.l1)({ error: e }) }));
    }
}
function L(e) {
    if (e.readOnly) return;
    W(e, e.replica.document);
    let t = e.replica.document.records;
    if (e.appliedRecords !== t) {
        e.applyingSnapshot = !0;
        try {
            (i.applySnapshot(e.userId, e.replica.snapshot()), (e.appliedRecords = t));
        } catch (t) {
            throw ((e.readOnly = !0), t);
        } finally {
            e.applyingSnapshot = !1;
        }
    }
}
function _(e, t) {
    if ((D(e) && null != e.captureTimer && $(), !D(e) || t.accountId !== e.userId || t === e.replica.document)) return;
    let r = i.isLocalDocumentValidated?.(t) ? t : (0, w.qy)(t, e.userId);
    (W(e, r), e.replica.mergeLocal(r) && (W(e, e.replica.document), L(e), B(e), V(e)));
}
function q(e) {
    (0, u.l1)({
        readOnly: e.readOnly,
        pending: null != e.firstDirtyAt,
        revision: e.replica.lastMerged?.rev ?? 0,
        lastWriter: e.replica.lastMerged?.by,
        attachmentDownloads: e.downloads,
    });
}
function B(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    ((e.firstDirtyAt ??= Date.now()), t && (e.flushRequested = !0), q(e), z(e));
}
function P(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    D(e) &&
        e.localReady &&
        m.A.isEnabled() &&
        !e.readOnly &&
        !e.recoveryBlocked &&
        (clearTimeout(e.readTimer),
        (e.readTimer = setTimeout(
            () => {
                K(e);
            },
            Math.max(t, e.retryAt - Date.now()),
        )));
}
function V(e) {
    if (
        (clearTimeout(e.writeTimer),
        !D(e) || !e.localReady || !m.A.isEnabled() || e.readOnly || e.recoveryBlocked || null == e.firstDirtyAt)
    )
        return;
    let { intervalMinutes: t } = m.A.getPreferences();
    if (!e.flushRequested && null == t) return;
    let r = (e.flushRequested ? e.firstDirtyAt : e.firstDirtyAt + 6e4 * t) + e.writeJitter;
    e.writeTimer = setTimeout(
        () => {
            K(e);
        },
        Math.max(0, r - Date.now(), e.lastWriteAt + 3e4 + e.writeJitter - Date.now(), e.retryAt - Date.now()),
    );
}
function $() {
    let e = n;
    if (null == e || !D(e) || e.applyingSnapshot || e.readOnly) return;
    (clearTimeout(e.captureTimer), (e.captureTimer = void 0));
    let t = e.captureStartedAt;
    if (((e.captureStartedAt = void 0), null != i.getSnapshotVersion)) {
        let t = i.getSnapshotVersion(e.userId);
        if (t === e.snapshotVersion) return;
        e.snapshotVersion = t;
    }
    e.replica.capture(i.getSnapshot(e.userId)) && ((e.firstDirtyAt ??= t), B(e), V(e));
}
function J(e) {
    if (
        null == e.firstDirtyAt ||
        Date.now() < Math.max(e.retryAt, e.lastWriteAt + 3e4 + e.writeJitter, e.firstDirtyAt + e.writeJitter)
    )
        return !1;
    let { intervalMinutes: t } = m.A.getPreferences();
    return e.flushRequested || (null != t && Date.now() >= e.firstDirtyAt + 6e4 * t + e.writeJitter);
}
function U(e) {
    (e.conflicts++, B(e, !0));
    let t = Math.floor(e.conflicts / 3);
    ((e.retryAt = Date.now() + Math.min(3e5, 0 === t ? 500 : 3e4 * 2 ** Math.min(t, 4)) + 1e3 * Math.random()),
        (0, u.sz)("Changes merged \xb7 retry queued"),
        z(e));
}
function W(e, t) {
    if (t.configVersion > 8) throw ((e.readOnly = !0), new w.w5(t.configVersion));
    let r = t.records[JSON.stringify(["account", "config", "botUserId"])];
    if (r?.value != null && r.value !== e.botId)
        throw ((e.readOnly = !0), Error("Remote config uses a different Cap bot. Sync is read-only."));
    try {
        k.validate(e.userId, t, i.validateSnapshot);
    } catch (t) {
        throw (
            (e.readOnly = !0),
            (0, u.l1)({ readOnly: !0, error: t instanceof Error ? t.message : "Could not validate Cap data." }),
            t
        );
    }
}
async function G(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e.remoteGeneration;
    if ((j(e, n) && null != e.captureTimer && $(), !j(e, n))) return;
    if (!(0, g.H4)(t, e.userId)) throw Error("Cap sync message is not owned by this account.");
    let a = (0, g.zN)(t);
    (0, u.l1)({
        remoteChecked: !0,
        remoteError: void 0,
        legacyRecovery: void 0,
        remote: {
            rev: a.rev,
            by: a.by,
            hash: a.hash,
            size:
                t.attachments.find((e) => e.filename.includes(a.hash) || e.filename.startsWith("cap-sync-"))?.size ?? 0,
            updatedAt: a.editedAt,
        },
    });
    let i = (0, C.$E)(a);
    if (e.known.has(i))
        return (
            r &&
                null != e.replica.lastMerged &&
                i !== (0, C.$E)(e.replica.lastMerged) &&
                (e.replica.retainMissing((0, w.z5)(e.userId, 8)), B(e, !0)),
            a
        );
    (e.downloads++, q(e));
    let o = await (async function (e, t, r, n) {
        let a,
            { session: i } = e;
        try {
            a = (0, w.kE)(await (0, g.vP)(t), i.userId);
        } catch (d) {
            let e = (0, g.B2)(t);
            if (d instanceof g.FA && !i.imported.has("" !== e.hash ? e.hash : JSON.stringify([e.rev, e.by]))) {
                let e = A(r);
                if (
                    !(
                        r.by === i.replica.clientId ||
                        (i.replica.lastMerged?.rev ?? -1) >= r.rev ||
                        i.replaceLegacy === e
                    )
                )
                    throw ((0, u.l1)({ legacyRecovery: e }), Object.assign(d, { syncBlocked: !0 }));
                n.markDirty(i, !0);
                return;
            }
            if (1 !== e.schema) throw d;
            let s = i.imported.get("" !== e.hash ? e.hash : JSON.stringify([e.rev, e.by]));
            if ("" === e.hash && null == s) throw d;
            let o = s ?? { ...i.replica.document, schemaVersion: 1, rev: 0 },
                l = M(o),
                c = e.legacy ? await (0, h.I)(l) : await (0, h.x7)((await (0, h.g$)(l)).bytes);
            if (null == s && c !== e.hash) throw d;
            a = o;
        }
        return a;
    })({ session: e, generation: n }, t, a, R);
    if (null == o) return a;
    if (j(e, n)) {
        if ((W(e, o), (0, g.B2)(t)?.legacy === !0 && "" !== a.hash && (await (0, h.I)(M(o))) !== a.hash))
            throw Error("The Cap sync attachment hash does not match its revision.");
        if (j(e, n)) {
            let t, r, n;
            return (
                null != e.captureTimer && $(),
                (t = e.replica.document),
                (n =
                    null != (r = e.replica.confirmed) &&
                    a.messageId === r.messageId &&
                    a.rev === r.rev &&
                    (a.by !== r.by || a.hash !== r.hash) &&
                    I(a, r) >= 0),
                e.replica.merge(o, a),
                W(e, e.replica.document),
                n && e.replica.retainMissing((0, w.z5)(e.userId, 8)),
                (0, s.isEqual)(t.records, e.replica.document.records) || L(e),
                e.known.add(i),
                e.known.size > 128 && e.known.delete(e.known.values().next().value),
                e.replica.hasPending() && B(e, n),
                q(e),
                z(e),
                a
            );
        }
    }
}
async function F(e, t) {
    let r;
    if (
        ((e.discoveryRequested || null == e.messageId) &&
            (await (async function (e, t) {
                let r = await (0, g.fn)(e.channelId, e.userId),
                    n = e.migrationComplete ? [] : await (0, g.MP)(e.channelId, e.userId);
                if (!j(e, t)) return;
                let a = new Map([...r, ...n].map((e) => [e.id, e]));
                for (let t of [e.messageId, ...e.extras.keys()])
                    if (!(null == t || a.has(t)))
                        try {
                            a.set(t, await (0, g.xS)(e.channelId, t));
                        } catch (e) {
                            if (404 !== e.status) throw e;
                        }
                if (!j(e, t)) return;
                for (let e of a.values()) (0, g.zN)(e);
                let i = N([...a.values()]);
                for (let r of (null == i && (0, u.l1)({ remoteChecked: !0, remote: void 0, remoteError: void 0 }),
                e.extras.clear(),
                a.values()))
                    (await G(e, r, !1, t), r.id !== i?.id && e.extras.set(r.id, r));
                j(e, t) &&
                    ((e.messageId = i?.id),
                    (e.discoveryRequested = !1),
                    (null == i || (0, g.B2)(i)?.legacy !== !0) && 0 === e.extras.size && (e.migrationComplete = !0),
                    null != i && ((0, g.B2)(i)?.legacy === !0 || (0, g.B2)(i).schema < 5 || e.extras.size > 0)
                        ? B(e, !0)
                        : null == i &&
                          null != e.replica.lastMerged &&
                          (e.replica.retainMissing((0, w.z5)(e.userId, 8)), B(e, !0)),
                    z(e));
            })(e, t)),
        j(e, t) && null != e.messageId)
    ) {
        try {
            r = await (0, g.xS)(e.channelId, e.messageId);
        } catch (t) {
            if (404 !== t.status) throw t;
            ((e.messageId = void 0),
                (e.discoveryRequested = !0),
                (e.readRequested = !0),
                e.replica.retainMissing((0, w.z5)(e.userId, 8)),
                B(e, !0),
                z(e));
            return;
        }
        return (await G(e, r, !0, t), r);
    }
}
async function K(e) {
    let t = e.remoteGeneration;
    if (!j(e, t) || !e.localReady || !m.A.isEnabled() || e.readOnly || e.recoveryBlocked) return;
    if (e.synchronizing) {
        e.readRequested = !0;
        return;
    }
    if (Date.now() < e.retryAt) return void P(e);
    (J(e) && null != e.captureTimer && $(), (e.synchronizing = !0));
    let r = "opening the Cap DM";
    try {
        if (((0, u.sz)("Syncing\u2026"), (e.channelId ??= await (0, g.ls)(e.botId)), !j(e, t))) return;
        let n = e.incoming.splice(0);
        r = "reading the sync message";
        let a = await F(e, t);
        for (let r of n) {
            let n = (0, g.zN)(r),
                a = e.replica.lastMerged;
            if (!(null != a && n.messageId === a.messageId && 0 > I(n, a)))
                try {
                    await G(e, r, !1, t);
                } catch (t) {
                    if (404 !== t.status) throw t;
                    e.readRequested = !0;
                }
        }
        if (!j(e, t)) return;
        if ((null == a || a.pinned || B(e, !0), J(e))) {
            let n = null == a ? void 0 : A((0, g.zN)(a));
            if (((a = await F(e, t)), !j(e, t))) return;
            if (null != a && A((0, g.zN)(a)) !== n) {
                e.readRequested = !0;
                return;
            }
            ((r = "uploading or verifying the sync message"),
                await (async function (e, t, r) {
                    if (
                        (null != i.persistLocal && _(e, await i.persistLocal(e.userId, e.replica.document)),
                        !j(e, r) || !m.A.isEnabled())
                    )
                        return;
                    let n = null == t ? void 0 : (0, g.zN)(t),
                        a = Math.max(n?.rev ?? 0, e.replica.lastMerged?.rev ?? 0) + 1;
                    e.replica.document = { ...e.replica.document, schemaVersion: 5 };
                    let o = { ...e.replica.document, rev: 0 },
                        l = await x.prepare(e.replica.document, i.prepareDocument);
                    (0, u.l1)({
                        rawBytes: l.rawBytes,
                        compressedBytes: l.compressedBytes,
                        recordCount: Object.keys(o.records).length,
                    });
                    let c = await (0, h.x7)(l.bytes);
                    if (!j(e, r)) return;
                    if (
                        ((0, u.l1)({
                            rawBytes: l.rawBytes,
                            compressedBytes: l.compressedBytes,
                            recordCount: Object.keys(o.records).length,
                        }),
                        null != n &&
                            (0, g.B2)(t)?.legacy !== !0 &&
                            (0, g.B2)(t)?.schema === 5 &&
                            n.hash === c &&
                            0 === e.extras.size &&
                            !e.resetRequested)
                    ) {
                        (t.pinned || (await (0, g.SX)(e.channelId, t.id)),
                            e.replica.confirm(o, n),
                            e.replica.hasPending() || (e.firstDirtyAt = void 0),
                            (e.flushRequested = !1),
                            z(e));
                        return;
                    }
                    if (e.resetRequested && null != t) {
                        if ((await (0, g.wJ)(e.channelId, t.id), !j(e, r))) return;
                        ((e.messageId = void 0), z(e));
                    }
                    ((e.lastWriteAt = Date.now()), z(e));
                    let d = null == e.messageId;
                    if (!j(e, r)) return;
                    let f = await (0, g.Wx)(e.channelId, e.messageId, (0, w.Xl)(o), {
                        rev: a,
                        by: e.replica.clientId,
                        hash: c,
                        payload: l,
                    });
                    if (!j(e, r)) return;
                    let y = (0, g.zN)(f);
                    if (y.rev !== a || y.by !== e.replica.clientId || y.hash !== c) {
                        (await G(e, f, !1, r), U(e));
                        return;
                    }
                    return (
                        (e.messageId = f.id),
                        e.replica.markKnown(y),
                        e.known.add((0, C.$E)(y)),
                        z(e),
                        (async function (e, t, r) {
                            let { session: n, generation: a } = e,
                                { created: i, response: o, written: l, sent: c } = t;
                            if (
                                (o.pinned || (await (0, g.SX)(n.channelId, o.id)),
                                await new Promise((e) => setTimeout(e, 1500)),
                                !r.isOperationActive(n, a))
                            )
                                return;
                            let d = await (0, g.xS)(n.channelId, o.id);
                            if (!r.isOperationActive(n, a)) return;
                            let h = (0, g.zN)(d);
                            if (!d.pinned || !(0, C.Lb)(h, l)) {
                                (await r.mergeRemoteMessage(n, d, !1, a), r.scheduleConflictRetry(n));
                                return;
                            }
                            if (i) {
                                let e = await (0, g.fn)(n.channelId, n.userId);
                                if (!r.isOperationActive(n, a)) return;
                                let t = N(e);
                                if (null != t && t.id !== o.id) {
                                    (n.extras.set(o.id, d),
                                        (n.messageId = t.id),
                                        await r.mergeRemoteMessage(n, t, !1, a),
                                        r.scheduleConflictRetry(n));
                                    return;
                                }
                                for (let t of e)
                                    t.id !== o.id && (await r.mergeRemoteMessage(n, t, !1, a), n.extras.set(t.id, t));
                                if (!(0, s.isEqual)(c.records, n.replica.document.records))
                                    return void r.scheduleConflictRetry(n);
                            }
                            (n.replica.confirm(c, h),
                                n.known.add((0, C.$E)(h)),
                                await r.mergeRemoteMessage(n, d, !0, a),
                                (n.resetRequested = !1),
                                (n.replaceLegacy = void 0),
                                (0, u.l1)({ legacyRecovery: void 0 }),
                                n.replica.hasPending() || (n.firstDirtyAt = void 0),
                                (n.flushRequested = !1),
                                (n.conflicts = 0),
                                await r.removeMigratedMessages(n, h, a),
                                r.persistSession(n));
                        })({ session: e, generation: r }, { created: d, response: f, written: y, sent: o }, R)
                    );
                })(e, a, t));
        }
        if (!j(e, t)) return;
        ((e.failures = 0),
            0 === e.conflicts && (e.retryAt = 0),
            q(e),
            (0, u.l1)({ error: void 0, readOnly: !1, lastSyncedAt: Date.now() }),
            0 === e.conflicts && (0, u.sz)("OK"),
            z(e));
    } catch (a) {
        if (!j(e, t)) return;
        if (
            (a instanceof w.w5 && (e.readOnly = !0),
            (0, u.sz)(e.readOnly ? "Read-only" : "Error"),
            (0, u.l1)({
                error:
                    a instanceof g.FA
                        ? a.message
                        : `${r}: ${a instanceof Error ? a.message : "Request failed"}. Your local Cap data is unchanged.`,
                readOnly: e.readOnly,
                remoteError:
                    "reading the sync message" === r || "opening the Cap DM" === r
                        ? a instanceof g.FA
                            ? void 0
                            : `${r}: ${a instanceof Error ? a.message : "Request failed"}`
                        : void 0,
            }),
            a?.syncBlocked === !0 && (e.recoveryBlocked = !0),
            !e.readOnly && !e.recoveryBlocked)
        ) {
            var n;
            let t;
            ((e.retryAt =
                Date.now() +
                ((n = e.failures++),
                Math.max(
                    Number.isFinite(
                        (t = Number(a?.body?.retry_after ?? a?.retry_after ?? a?.headers?.get?.("retry-after"))),
                    ) && t > 0
                        ? 1e3 * t
                        : 0,
                    Math.min(3e5, 2e3 * 2 ** Math.min(n, 8)) * (1 + 0.2 * Math.random()),
                ))),
                429 === a.status && z(e),
                P(e));
        }
    } finally {
        ((e.synchronizing = !1), V(e), e.readRequested && D(e) && ((e.readRequested = !1), P(e)));
    }
}
function Y() {
    null != n &&
        (n.unsubscribeRemote?.(),
        clearTimeout(n.captureTimer),
        clearTimeout(n.readTimer),
        clearTimeout(n.writeTimer),
        (n = void 0),
        x.clear(),
        k.clear());
}
function X() {
    let e = o.default.getId(),
        t = (0, l.mG)();
    if (!(0, d.L)() || null == e || null == t || "ready" !== c.A.getConfigState()) return void Y();
    if (n?.userId === e && n.botId === t) {
        (i.isReadOnly?.() === !0 && (n.readOnly = !0),
            n.remoteEnabled !== m.A.isEnabled() &&
                ((n.remoteEnabled = m.A.isEnabled()),
                n.remoteGeneration++,
                (n.discoveryRequested = !0),
                (n.incoming = []),
                clearTimeout(n.readTimer),
                clearTimeout(n.writeTimer),
                n.remoteEnabled && P(n)),
            V(n));
        return;
    }
    Y();
    let r = m.A.getAccount(e),
        a = (n = (function (e, t, r) {
            let n = m.A.getClientId(),
                a = r?.document ?? (0, w.Y2)((0, w.z5)(e, 8), i.getSnapshot(e), n, 1),
                s = new S(n, a, {
                    pending: r?.pending,
                    lastMerged: r?.lastMerged,
                    confirmed: r?.confirmed,
                    bootstrap: r?.lastMerged == null && !r?.hasPublishedLegacy,
                });
            r?.firstDirtyAt == null || s.hasPending() || s.retainMissing((0, w.z5)(e, 8));
            let o = {
                userId: e,
                botId: t,
                replica: s,
                applyingSnapshot: !1,
                localReady: null == i.loadLocal,
                remoteEnabled: m.A.isEnabled(),
                remoteGeneration: 0,
                synchronizing: !1,
                readRequested: !1,
                flushRequested: !1,
                readOnly: i.isReadOnly?.() === !0,
                recoveryBlocked: !1,
                discoveryRequested: !0,
                migrationComplete: r?.migrationComplete === !0,
                resetRequested: r?.resetRequested === !0,
                incoming: [],
                extras: new Map(),
                known: new Set(),
                imported: new Map(),
                channelId: r?.channelId,
                messageId: r?.messageId,
                firstDirtyAt: r?.firstDirtyAt ?? (s.hasPending() ? Date.now() : void 0),
                lastWriteAt: r?.lastWriteAt ?? 0,
                retryAt: r?.retryAt ?? 0,
                failures: 0,
                conflicts: 0,
                downloads: 0,
                writeJitter: Math.floor(3e3 * Math.random()),
            };
            for (let e of (r?.lastMerged != null && o.known.add((0, C.$E)(r.lastMerged)), r?.legacyMessageIds ?? []))
                o.extras.set(e, { id: e });
            return o;
        })(e, t, r));
    if (r?.document != null) {
        let t = i.getLocalUpdatedAt?.(e) ?? 0;
        (t > Math.max(0, ...Object.values(a.replica.document.records).map((e) => e.updatedAt)) &&
            a.replica.capture(i.getSnapshot(e), t),
            L(a));
    }
    (q(a),
        (a.snapshotVersion = i.getSnapshotVersion?.(e)),
        (a.unsubscribeRemote = i.subscribeRemote?.(e, (e) => {
            try {
                _(a, e);
            } catch (e) {
                (e instanceof w.w5 && (a.readOnly = !0),
                    (0, u.l1)({
                        readOnly: a.readOnly,
                        error: e instanceof Error ? e.message : "Could not merge another window\u2019s Cap data.",
                    }));
            }
        })),
        null == i.loadLocal
            ? (z(a), P(a), V(a))
            : (async function (e) {
                  try {
                      let t = await i.loadLocal(e.userId);
                      if (!D(e)) return;
                      (null != t && _(e, t),
                          D(e) && null != e.captureTimer && $(),
                          L(e),
                          (e.localReady = !0),
                          z(e),
                          P(e),
                          V(e));
                  } catch (t) {
                      (t instanceof w.w5 && (e.readOnly = !0),
                          D(e) &&
                              (0, u.l1)({
                                  readOnly: e.readOnly,
                                  error: t instanceof Error ? t.message : "Could not restore Cap data in this browser.",
                              }));
                  }
              })(a));
}
function H() {
    $();
    let e = n;
    null != e && null != e.firstDirtyAt && ((e.flushRequested = !0), V(e));
}
function Z() {
    $();
    let e = n;
    null == e || e.readOnly || ((e.recoveryBlocked = !1), B(e, !0), (0, u.sz)("Sync queued\u2026"), V(e));
}
function Q(e) {
    let t = n;
    null != t && D(t) && !t.readOnly && m.A.isEnabled() && ((t.replaceLegacy = e), Z());
}
function ee() {
    let e = n;
    null != e &&
        D(e) &&
        !e.readOnly &&
        ((e.resetRequested = !0),
        e.replica.retainMissing((0, w.z5)(e.userId, 8)),
        B(e, !0),
        (0, u.sz)("Reset queued\u2026"),
        V(e));
}
function et(e) {
    !T &&
        (0, d.L)() &&
        ((T = !0),
        (i = e),
        (a = (function (e, t) {
            let { getSession: r, refreshSession: n, captureLocal: a, flushCapSync: i, scheduleRead: s } = t,
                l = new p.r(),
                d = !0;
            function u() {
                let e = r();
                null == e ||
                    e.applyingSnapshot ||
                    e.readOnly ||
                    ((e.captureStartedAt ??= Date.now()),
                    clearTimeout(e.captureTimer),
                    (e.captureTimer = setTimeout(
                        (0, y.N_)("Cap sync input", () => {
                            r() === e && a();
                        }),
                        1e3,
                    )));
            }
            function h(e) {
                let { message: t } = e,
                    n = r();
                if (null == n || !m.A.isEnabled() || t.channel_id !== n.channelId) return;
                let a = t.author?.id === n.userId && null != t.content && (0, g.H4)(t, n.userId);
                (t.id === n.messageId || n.extras.has(t.id) || a) &&
                    (a && null != t.attachments && n.incoming.push(t),
                    t.id !== n.messageId && (n.discoveryRequested = !0),
                    s(n, 100));
            }
            for (let t of (l.listen(m.A, (0, y.N_)("Cap sync input", n)),
            l.listen(o.default, (0, y.N_)("Cap sync input", n)),
            l.listen(f.default, (0, y.N_)("Cap sync input", n)),
            l.listen(
                c.A,
                (0, y.N_)("Cap sync input", () => {
                    (n(), u());
                }),
            ),
            l.add(e.subscribeLocal((0, y.N_)("Cap sync input", u))),
            l.subscribe("MESSAGE_CREATE", (0, y.N_)("Cap sync input", h)),
            l.subscribe("MESSAGE_UPDATE", (0, y.N_)("Cap sync input", h)),
            l.subscribe(
                "MESSAGE_DELETE",
                (0, y.N_)("Cap sync input", (e) => {
                    let t = r();
                    null != t &&
                        t.channelId === e.channelId &&
                        (t.messageId === e.id || t.extras.has(e.id)) &&
                        ((t.discoveryRequested = !0), s(t, 500));
                }),
            ),
            ["CONNECTION_OPEN", "CONNECTION_RESUMED"]))
                l.subscribe(
                    t,
                    (0, y.N_)("Cap sync input", () => {
                        queueMicrotask(() => {
                            if (!d) return;
                            n();
                            let e = r();
                            null != e && ((e.discoveryRequested = !0), s(e));
                        });
                    }),
                );
            for (let e of ["CAP_PROJECT_DELETE", "CAP_THREAD_REMOVE"])
                l.subscribe(
                    e,
                    (0, y.N_)("Cap sync input", () => {
                        queueMicrotask(() => {
                            d && i();
                        });
                    }),
                );
            return (
                l.add(
                    e.subscribeUnfocus(
                        (0, y.N_)("Cap sync input", () => {
                            m.A.getPreferences().syncOnBlur || null == m.A.getPreferences().intervalMinutes ? i() : a();
                        }),
                    ),
                ),
                (0, y.N_)("Cap sync initialization", n)(),
                () => {
                    ((d = !1), l.clear());
                }
            );
        })(e, { getSession: () => n, refreshSession: X, captureLocal: $, flushCapSync: H, scheduleRead: P })));
}
function er() {
    (a?.(), (a = void 0), (T = !1), Y());
}
function en() {
    $();
    let e = n;
    if (null == e || !D(e)) throw Error("Set up Cap before exporting or importing data.");
    return e.replica.document;
}
async function ea(e, t) {
    let r = n;
    if (null == r || !D(r)) throw Error("Set up Cap before importing data.");
    let a = i.isLocalDocumentValidated?.(e) ? e : (0, w.qy)(e, r.userId);
    if ((W(r, a), null != t)) {
        r.imported.set(t, a);
        let e = m.A.getMetrics().remote;
        for (
            e?.hash === "" && e.rev === a.rev && r.imported.set(JSON.stringify([e.rev, e.by]), a);
            r.imported.size > 2;
        )
            r.imported.delete(r.imported.keys().next().value);
    }
    (_(r, a),
        null != i.persistLocal && _(r, await i.persistLocal(r.userId, r.replica.document)),
        z(r),
        null != t && r.recoveryBlocked && null != m.A.getMetrics().legacyRecovery && Z());
}
