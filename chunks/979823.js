let a, s, i, r, l, d, u, o;
n.d(t, { BP: () => er, sJ: () => en, Wp: () => et });
var c = n(620632),
    h = n(73153),
    m = n(966608),
    p = n(451909),
    f = n(195880),
    g = n(135621),
    y = n(152007),
    A = n(46653),
    k = n(734057),
    b = n(596344),
    v = n(576705),
    S = n(661191),
    I = n(952604),
    w = n(264880),
    C = n(857529),
    _ = n(610708),
    E = n(396055),
    K = n(385703),
    q = n(899073),
    M = n(485389),
    N = n(183150),
    O = n(941128),
    R = n(282418),
    T = n(765094);
n(321073);
var x = n(64732),
    j = n(976168);
class L {
    platform;
    waiting = new Map();
    candidates = new Map();
    sending = new Set();
    responses = new Map();
    parsedResponses = new Map();
    order = 0;
    nextDispatchAt = 0;
    constructor(e) {
        this.platform = e;
    }
    userNamed(e) {
        let t = this.platform.names()[e];
        return t?.source === "user" || (t?.source == null && t?.name != null);
    }
    nameChanged(e) {
        if (!0 !== e.manual) return !1;
        let t = this.platform.names()[e.candidate.payload.stackKey];
        return e.nameBasis?.name !== t?.name || e.nameBasis?.source !== t?.source;
    }
    sameStack(e, t, n) {
        if ("status-icon" === e.kind || "status-icon" === t.kind)
            return e.kind === t.kind && e.stackKey === t.payload.stackKey;
        if (e.channelId !== t.channelId) return !1;
        if (e.stackKey === t.payload.stackKey) return !0;
        let a = n ?? this.platform.requestMembers?.(e) ?? new Set(e.memberKeys ?? (0, x.o)(e.stackKey, e.signature));
        return t.memberKeys?.some((e) => a.has(e)) === !0;
    }
    autoBlocked(e) {
        return "status-icon" === e.kind
            ? this.platform.icons?.()[e.payload.stackKey.slice(12)] != null ||
                  Object.values(this.platform.requests()).some((t) => this.sameStack(t, e))
            : this.platform.automatic?.() === !1 ||
                  (0, O.dM)(this.platform.names()[e.payload.stackKey]) ||
                  Object.values(this.platform.requests()).some((t) => this.sameStack(t, e));
    }
    observe(e) {
        let t = this.platform;
        if (
            ((this.candidates = new Map(
                e.map((e) => {
                    let n = Object.values(t.requests()).find((t) => this.sameStack(t, e)),
                        a = n?.stackKey ?? e.payload.stackKey;
                    return (e.kind, [a, { ...e, payload: { ...e.payload, stackKey: a } }]);
                }),
            )),
            !t.enabled())
        ) {
            for (let [e, n] of (this.waiting.clear(), Object.entries(t.requests())))
                "pending" === n.status && t.save(e, { ...n, status: "ignored" });
            return;
        }
        for (let [e, t] of this.waiting) {
            let n = this.candidates.get(e);
            (null == n || this.nameChanged(t) || (!0 !== t.manual && this.autoBlocked(n))) && this.waiting.delete(e);
        }
        for (let [e, n] of Object.entries(t.requests()))
            "pending" === n.status &&
                this.userNamed(n.stackKey) &&
                (!0 !== n.manual || t.names()[n.stackKey]?.requestId !== e) &&
                t.save(e, { ...n, status: "ignored" });
        for (let [e, n] of this.candidates) {
            if (this.autoBlocked(n) || !t.canSend(n.channelId)) continue;
            let a = JSON.stringify([n.signature, n.payload]),
                s = this.waiting.get(e);
            s?.content !== a &&
                this.waiting.set(e, { candidate: n, content: a, due: t.now() + 18e4, order: ++this.order });
        }
    }
    pauseAutomatic(e) {
        for (let [t, n] of this.waiting)
            !0 !== n.manual && (null == e || (n.candidate.kind ?? "name-stack") === e) && this.waiting.delete(t);
        for (let [t, n] of Object.entries(this.platform.requests()))
            "pending" === n.status &&
                !0 !== n.manual &&
                (null == e || n.kind === e) &&
                this.platform.save(t, { ...n, status: "ignored" });
    }
    dispatchAt(e) {
        return !0 === e.manual || this.platform.focused?.() !== !1 ? e.due : e.due + 6e4;
    }
    async tick() {
        let e = this.platform;
        for (let [t, n] of ((this.nextDispatchAt = e.now() + 1e3), Object.entries(e.requests())))
            e.now() - n.createdAt >= T.cp
                ? e.save(t, void 0)
                : "pending" === n.status && e.now() - n.createdAt >= 18e4 && e.save(t, { ...n, status: "timed_out" });
        if (e.enabled())
            for (let [t, n] of [...this.waiting].sort((e, t) => e[1].order - t[1].order)) {
                if (this.waiting.get(t) !== n) continue;
                if (!e.enabled()) return;
                let { candidate: a } = n;
                if (
                    this.dispatchAt(n) > e.now() ||
                    this.sending.has(a.channelId) ||
                    Object.values(e.requests()).some((e) => e.channelId === a.channelId && "pending" === e.status)
                )
                    continue;
                if (
                    this.candidates.get(t)?.signature !== a.signature ||
                    this.nameChanged(n) ||
                    (!0 !== n.manual && this.autoBlocked(a)) ||
                    !e.canSend(a.channelId)
                ) {
                    this.waiting.delete(t);
                    continue;
                }
                let s = Object.values(e.requests()).filter((t) => e.now() - t.createdAt < T.cp);
                if (
                    s.length >= 30 ||
                    s.filter((t) => t.channelId === a.channelId && e.now() - t.createdAt < j.A).length >= 6
                )
                    continue;
                let i = e.botId();
                if (null == i) continue;
                let r = (0, T.nP)();
                for (; null != e.requests()[r];) r = (0, T.nP)();
                (this.waiting.delete(t), this.sending.add(a.channelId));
                let l = {
                    kind: a.kind ?? "name-stack",
                    ...("status-icon" === a.kind ? { icon: a.payload.icon } : {}),
                    ...(!0 === n.manual ? { manual: !0 } : {}),
                    ...(null == a.memberKeys ? {} : { memberKeys: a.memberKeys }),
                    ...(null == n.retryOf ? {} : { retryOf: n.retryOf }),
                    channelId: a.channelId,
                    messageId: "",
                    stackKey: t,
                    createdAt: e.now(),
                    status: "pending",
                    signature: a.signature,
                    botId: i,
                };
                try {
                    if (null != e.claim && !(await e.claim(r, l))) {
                        e.enabled() &&
                            this.candidates.get(t)?.signature === a.signature &&
                            !this.waiting.has(t) &&
                            this.waiting.set(t, { ...n, due: e.now() + 6e4 });
                        continue;
                    }
                    if (
                        !e.enabled() ||
                        this.nameChanged(n) ||
                        (!0 !== n.manual && this.autoBlocked(a)) ||
                        this.candidates.get(t)?.signature !== a.signature ||
                        !e.canSend(a.channelId)
                    ) {
                        e.save(r, { ...l, status: "ignored" });
                        continue;
                    }
                    e.save(r, l);
                    let s = await e.send(r, a),
                        i = e.requests()[r];
                    if (null != i) {
                        e.save(r, { ...i, messageId: s });
                        let t = this.responses.get(r);
                        null != t && (this.responses.delete(r), this.receive(t));
                    }
                } catch {
                    let t = e.requests()[r];
                    (null == t || "pending" === t.status) && e.save(r, { ...(t ?? l), status: "timed_out" });
                } finally {
                    this.sending.delete(a.channelId);
                }
            }
    }
    getNextTickAt() {
        let e = this.platform,
            t = e.now();
        if (!e.enabled()) return;
        let n = Object.values(e.requests()),
            a = n.map((e) => e.createdAt + ("pending" === e.status ? 18e4 : T.cp));
        if (e.enabled() && null != e.botId()) {
            let s = n.filter((e) => t - e.createdAt < T.cp);
            for (let i of this.waiting.values()) {
                let { candidate: r } = i;
                if (
                    this.sending.has(r.channelId) ||
                    (!0 !== i.manual && this.autoBlocked(r)) ||
                    !e.canSend(r.channelId) ||
                    null != n.find((e) => e.channelId === r.channelId && "pending" === e.status)
                )
                    continue;
                let l = this.dispatchAt(i);
                s.length >= 30 && (l = Math.max(l, Math.min(...s.map((e) => e.createdAt + T.cp))));
                let d = s.filter((e) => e.channelId === r.channelId && t - e.createdAt < j.A);
                (d.length >= 6 && (l = Math.max(l, Math.min(...d.map((e) => e.createdAt + j.A)))),
                    this.sending.size > 0 && (l = Math.max(l, this.nextDispatchAt)),
                    a.push(l));
            }
        }
        if (0 !== a.length) return Math.min(...a);
    }
    receive(e) {
        return this.receiveResponse(e, !1);
    }
    receiveLoadedResponse(e) {
        return this.receiveResponse(e, !0);
    }
    receiveResponse(e, t) {
        let n = this.platform,
            a = n.botId();
        if (!n.enabled() || null == a || e.authorId !== a) return !1;
        let s = n.requests(),
            i =
                [...this.candidates.values()].some((t) => t.channelId === e.channelId) ||
                n.hasThread?.(e.channelId) === !0;
        if (!i && !Object.values(s).some((t) => t.channelId === e.channelId)) return !1;
        let r = this.parsedResponses.get(e.id);
        r?.content !== e.content &&
            ((r = { content: e.content, envelope: (0, T.Bx)(e.content) }),
            this.parsedResponses.set(e.id, r),
            this.parsedResponses.size > 1e3 && this.parsedResponses.delete(this.parsedResponses.keys().next().value));
        let l = r.envelope;
        if (null == l) return !1;
        let d = s[l.id];
        if (d?.kind === "status-icon") {
            let t = (0, R.aW)(e.content, l);
            return null == (0, T.Io)(e, { id: l.id }, s, a, n.now())
                ? ("" === d.messageId && "pending" === d.status && this.responses.set(l.id, e), !1)
                : (n.save(l.id, {
                      ...d,
                      status: null == t ? "timed_out" : "answered",
                      responseMessageId: e.id,
                      ...(null == t ? {} : { iconResult: t.result }),
                  }),
                  null != t);
        }
        let u = (0, R.aW)(e.content, l);
        if (null != u && null == s[u.id])
            return (
                this.responses.set(u.id, e),
                this.responses.size > 100 && this.responses.delete(this.responses.keys().next().value),
                !1
            );
        let o = (0, T.WC)(e.content, l);
        if (null == o) return !1;
        let c = s[o.id],
            h = null == c ? void 0 : n.names()[c.stackKey];
        if (t && (0, O.dM)(h) && h?.requestId !== o.id) return !1;
        let m = t ? e.createdAt : n.now(),
            p = t ? (0, T.CH)(e, o, s, a) : (0, T.Io)(e, o, s, a, m);
        if (null == p) {
            if (i && (this.responses.set(o.id, e), this.responses.size > 100)) {
                let e = this.responses.keys().next().value;
                null != e && this.responses.delete(e);
            }
            return !1;
        }
        let { request: f } = p;
        return this.userNamed(f.stackKey) && (!0 !== f.manual || n.names()[f.stackKey]?.requestId !== o.id)
            ? (n.save(o.id, { ...f, status: "ignored" }), !1)
            : (n.save(o.id, { ...f, status: "answered", responseMessageId: e.id, name: o.name }),
              n.name(f.stackKey, o.name, o.id, m),
              !0);
    }
    receivePeerRequest(e) {
        let t = this.platform;
        if (!t.enabled() || e.authorId !== t.userId?.() || !t.canSend(e.channelId)) return !1;
        let n = (0, R.g9)(e.content),
            a =
                null == n
                    ? (0, T.a)(e.content)
                    : { ...n, stackKey: `status-icon:${(0, R.vy)(n.icon)}`, memberKeys: [] };
        if (null == a || a.botId !== t.botId() || null != t.requests()[a.id]) return !1;
        let s = {
                kind: null == n ? "name-stack" : "status-icon",
                ...(null == n ? {} : { icon: n.icon }),
                channelId: e.channelId,
                messageId: e.id,
                stackKey: a.stackKey,
                createdAt: e.createdAt,
                status: "pending",
                signature: "",
                botId: a.botId,
                memberKeys: a.memberKeys,
            },
            i = new Set(s.memberKeys ?? (0, x.o)(s.stackKey, s.signature)),
            r = [...this.candidates.values()].find((e) => this.sameStack(s, e, i));
        if ((null == r && (r = t.peerCandidates?.().find((e) => this.sameStack(s, e, i))), null == r)) return !1;
        let l = r.payload.stackKey,
            d = this.waiting.get(l);
        if (d?.manual === !0) return !1;
        this.waiting.delete(l);
        let u = t.names()[l],
            o = u?.source === "cap" && u.requestId === a.id,
            c = (0, O.dM)(u) && !o ? "ignored" : "pending";
        t.save(a.id, { ...s, stackKey: l, signature: r.signature, status: c });
        let h = this.responses.get(a.id);
        return (null != h && (this.responses.delete(a.id), this.receive(h)), !0);
    }
    async suggest(e) {
        let t = this.platform,
            n = this.candidates.get(e);
        if (null == n || !t.enabled() || !t.canSend(n.channelId)) return;
        let a = t.names()[e]?.requestId,
            s = Object.entries(t.requests())
                .filter((t) => {
                    let [, n] = t;
                    return n.stackKey === e;
                })
                .sort((e, t) => {
                    let [, n] = e,
                        [, a] = t;
                    return a.createdAt - n.createdAt;
                }),
            i =
                s.find((e) => {
                    let [t] = e;
                    return t === a;
                }) ?? s[0];
        if (i?.[1].status === "timed_out") return void (await this.retry(i[0]));
        for (let [n, a] of Object.entries(t.requests()))
            a.stackKey === e && "pending" === a.status && t.save(n, { ...a, status: "ignored" });
        (this.waiting.set(e, {
            candidate: n,
            manual: !0,
            nameBasis: t.names()[e],
            due: t.now(),
            order: ++this.order,
            content: JSON.stringify([n.signature, n.payload]),
        }),
            await this.tick());
    }
    async retry(e) {
        let t = this.platform,
            n = t.requests()[e];
        if (null == n || "timed_out" !== n.status || !t.enabled() || !t.canSend(n.channelId)) return;
        let a = this.candidates.get(n.stackKey);
        if (null != a) {
            if ((t.save(e, { ...n, status: "ignored" }), "" !== n.messageId))
                try {
                    await t.remove(n);
                } catch (a) {
                    throw (t.save(e, n), a);
                }
            t.enabled() &&
                (this.waiting.set(n.stackKey, {
                    candidate: a,
                    retryOf: e,
                    manual: !0,
                    nameBasis: t.names()[n.stackKey],
                    content: JSON.stringify([a.signature, a.payload]),
                    due: t.now(),
                    order: ++this.order,
                }),
                await this.tick());
        }
    }
}
var P = n(542674);
class D {
    titles = new Map();
    candidates = [];
    available(e) {
        return this.candidates.flatMap((t) => {
            let n = t.find((t) => e(t.channelId));
            return null == n ? [] : [n];
        });
    }
    prepare(e) {
        let t = new Map(),
            n = new Set();
        for (let a of e) {
            n.add(a.id);
            let e = this.titles.get(a.id);
            if (e?.name !== a.name) {
                let t = (0, P.lJ)(a.name).statusEmoji;
                ((e = { name: a.name, icon: t, key: null == t ? void 0 : `status-icon:${(0, R.vy)(t)}` }),
                    this.titles.set(a.id, e));
            }
            if (null == e.icon || null == e.key) continue;
            let s = e.key,
                i = t.get(s) ?? [];
            (i.push({ kind: "status-icon", channelId: a.id, payload: { stackKey: s, icon: e.icon }, signature: s }),
                t.set(s, i));
        }
        for (let e of this.titles.keys()) n.has(e) || this.titles.delete(e);
        return (
            (this.candidates = [...t.values()].map((e) => e.sort((e, t) => e.channelId.localeCompare(t.channelId)))),
            this.available(() => !0)
        );
    }
}
var B = n(652215),
    G = n(381941);
let U = new D(),
    z = !1,
    $ = 0,
    J = !1,
    W = () => !0,
    H = new WeakMap();
async function V() {
    ((u = void 0), (o = void 0));
    let e = s;
    if (null == e) return;
    let t = e.tick();
    Q();
    try {
        await t;
    } finally {
        s === e && Q();
    }
}
function F() {
    (clearTimeout(u), (u = void 0), (o = void 0));
}
function Q() {
    let e = s?.getNextTickAt();
    e === o || (F(), null != e && ((o = e), (u = setTimeout(V, Math.min(Math.max(0, e - Date.now()), 0x7fffffff)))));
}
function X(e) {
    let t = k.A.getChannel(e);
    return (
        (0, M.L)() &&
        null != t &&
        (0, C.r)(t) &&
        y.A.hasJoined(e) &&
        !t.isArchivedThread() &&
        !t.isLockedThread() &&
        v.A.can(B.xBc.VIEW_CHANNEL, t) &&
        v.A.can(B.xBc.SEND_MESSAGES_IN_THREADS, t)
    );
}
function Y() {
    let e = new Set(),
        t = K.A.getAutomations();
    return t.enabled
        ? [
              ...[
                  ...(t.nameStacks && (0, w.UR)("name-stack") ? K.A.getPreparedStackNamingCandidates() : new Map()),
              ].flatMap((t) => {
                  let [n, a] = t;
                  return X(n)
                      ? a.filter((t) => {
                            let n = t.payload.stackKey;
                            return !e.has(n) && (e.add(n), !0);
                        })
                      : [];
              }),
              ...(function () {
                  if (q.A.isReadOnly() || !(0, w.UR)("status-icon")) return [];
                  let e = K.A.getRememberedThreadRecords();
                  e !== a && ((a = e), U.prepare(Object.values(e)));
                  let t = K.A.getStatusIconMappings();
                  return U.available(X).filter((e) => null == t[e.payload.stackKey.slice(12)]);
              })(),
          ]
        : [];
}
function Z() {
    if (J) return;
    J = !0;
    let e = $;
    queueMicrotask(
        (0, _.N_)("Cap deferred input", () => {
            z &&
                e === $ &&
                (function () {
                    J = !1;
                    let e = A.default.getId();
                    if (!(0, M.L)() || null == e || "ready" !== K.A.getConfigState()) {
                        ((s = void 0), (i = void 0), F(), $++, (0, N.z3)({}));
                        return;
                    }
                    if (i !== e || null == s) {
                        i = e;
                        let t = ++$;
                        ((r = void 0),
                            (U = new D()),
                            (a = void 0),
                            (s = (function (e, t) {
                                function n() {
                                    return t === $ && i === e && A.default.getId() === e && (0, M.L)();
                                }
                                let a = l(e);
                                return new L({
                                    claim: (e, t) => a.claim(e, t),
                                    now: Date.now,
                                    focused: () => W(),
                                    userId: () => (n() ? e : void 0),
                                    botId: I.mG,
                                    enabled: () => n() && K.A.getAutomations().enabled,
                                    automatic: () =>
                                        K.A.getAutomations().nameStacks && !K.A.isStackNamingPreparationPending(),
                                    icons: () => K.A.getStatusIconMappings(),
                                    canSend: (e) => n() && X(e),
                                    requests: () => (n() ? K.A.getCapRequests() : {}),
                                    requestMembers: (e) => (n() ? K.A.getPreparedRequestMembers(e) : void 0),
                                    hasThread: (e) => n() && X(e),
                                    peerCandidates: () =>
                                        n()
                                            ? (K.A.getAutomations().nameStacks && K.A.prepareStackNamingCandidates(),
                                              Y())
                                            : [],
                                    names: () => (n() ? (K.A.getStackNames() ?? {}) : {}),
                                    save: async (e, t) => {
                                        if (n() && ((0, E.J3)(e, t), null != t))
                                            try {
                                                await a.update(e, t);
                                            } catch {}
                                    },
                                    name: (e, t, a, s) => {
                                        n() && (0, E.Ot)(e, t, a, s);
                                    },
                                    remove: async (e) => {
                                        if (n() && "" !== e.messageId)
                                            try {
                                                await c.Bo.del({
                                                    url: B.Rsh.MESSAGE(e.channelId, e.messageId),
                                                    rejectWithError: !0,
                                                });
                                            } catch (e) {
                                                if (404 !== e.status) throw e;
                                            }
                                    },
                                    send: (e, t) =>
                                        (async function (e, t, n) {
                                            let a,
                                                s = k.A.getChannel(n.channelId),
                                                i = (0, I.mG)();
                                            if (
                                                null == s ||
                                                null == i ||
                                                !e() ||
                                                !X(s.id) ||
                                                !K.A.getAutomations().enabled
                                            )
                                                throw Error("Cap requests are paused.");
                                            if ("status-icon" === n.kind) a = (0, R.J7)(t, i, n.payload.icon);
                                            else {
                                                let e = { ...n.payload, members: [...n.payload.members] };
                                                for (
                                                    a = (0, T.Po)(t, i, e);
                                                    a.length > (0, g.a)() && e.members.length > 0;
                                                )
                                                    (e.members.pop(), (a = (0, T.Po)(t, i, e)));
                                            }
                                            if (a.length > (0, g.a)()) throw Error("The Cap request is too long.");
                                            let r = p.Ay.parse(s, a);
                                            r.content = a;
                                            let l = await m.A.sendMessage(s.id, r, !1, {
                                                location: G.Hx.CHAT_INPUT,
                                                nonce: (0, f.m)(),
                                                allowedMentions: { parse: [], users: [i], roles: [], replied_user: !1 },
                                            });
                                            if (l?.ok !== !0 || l.body?.id == null)
                                                throw Error("Could not send the Cap request.");
                                            return l.body.id;
                                        })(n, e, t),
                                });
                            })(e, t)));
                    }
                    let t = K.A.getCapRequests();
                    t !== r && ((r = t), h.h.dispatch({ type: "CAP_STATUS_ICON_REQUESTS_OBSERVE", requests: t }));
                    let n = K.A.getAutomations(),
                        d = Y();
                    ((0, E.BA)(
                        d
                            .filter((e) => "status-icon" !== e.kind)
                            .map((e) => ({ key: e.payload.stackKey, members: e.memberKeys ?? [] })),
                    ),
                        s.observe(n.enabled ? d : []),
                        (!n.nameStacks || K.A.isStackNamingPreparationPending()) && s.pauseAutomatic("name-stack"),
                        (function (e, t) {
                            let n = s;
                            if (null == n || !K.A.getAutomations().enabled) return;
                            let a = Object.values(K.A.getCapRequests())
                                    .filter(
                                        (e) =>
                                            "pending" === e.status ||
                                            ("status-icon" !== e.kind && "timed_out" === e.status),
                                    )
                                    .map((e) => e.channelId),
                                i = t
                                    .filter(
                                        (e) =>
                                            "status-icon" === e.kind ||
                                            !(0, O.dM)(K.A.getStackNames()?.[e.payload.stackKey]),
                                    )
                                    .map((e) => e.channelId);
                            for (let t of new Set([...a, ...i]))
                                !(function (e, t, n) {
                                    let a = b.A.getMessages(t),
                                        s = K.A.getCapRequests(),
                                        i = K.A.getStackNames(),
                                        r = (0, I.mG)(),
                                        l = K.A.getPullRequestGraphInputVersion(t),
                                        d = K.A.getAutomations().nameStacks,
                                        u = H.get(a);
                                    (u?.queue !== n ||
                                        u.requests !== s ||
                                        u.names !== i ||
                                        u.botId !== r ||
                                        u.version !== l ||
                                        u.namingEnabled !== d) &&
                                        (a.forEach((a) => {
                                            a.author.id === e &&
                                                n.receivePeerRequest({
                                                    id: a.id,
                                                    channelId: t,
                                                    authorId: a.author.id,
                                                    content: a.content,
                                                    createdAt: S.default.extractTimestamp(a.id),
                                                });
                                        }),
                                        a.forEach((e) => {
                                            e.author.id === r &&
                                                n.receiveLoadedResponse({
                                                    id: e.id,
                                                    channelId: t,
                                                    authorId: e.author.id,
                                                    content: e.content,
                                                    replyTo: e.messageReference?.message_id,
                                                    createdAt: S.default.extractTimestamp(e.id),
                                                });
                                        }),
                                        H.set(a, {
                                            queue: n,
                                            requests: K.A.getCapRequests(),
                                            names: K.A.getStackNames(),
                                            botId: r,
                                            version: l,
                                            namingEnabled: d,
                                        }));
                                })(e, t, n);
                        })(e, d),
                        (0, N.z3)(K.A.getCapRequests(), (0, I.mG)()),
                        Q());
                })();
        }),
    );
}
function ee(e) {
    (s?.receivePeerRequest(e), s?.receive(e), Q());
}
async function et(e) {
    if (!(0, M.L)() || null == s) return;
    K.A.prepareStackNamingCandidates();
    let t = s;
    t.observe(Y());
    try {
        await t.suggest(e);
    } finally {
        s === t && Q();
    }
}
function en(e, t) {
    let n;
    if (z || !(0, M.L)()) return;
    ((z = !0), (l = e));
    let a = (0, _.N_)("Cap naming inputs", Z),
        s = (0, _.N_)("Cap naming focus", Q),
        i = (0, _.N_)("Cap naming request", es),
        r = (0, _.N_)("Cap naming response", ei),
        u = (0, _.N_)("Cap loaded requests", ea);
    null != t && ((W = t.isFocused), (n = t.subscribe(s) ?? void 0));
    let o = [q.A, K.A, A.default, k.A, y.A, v.A];
    for (let e of o) e.addChangeListener(a);
    for (let e of (h.h.subscribe("MESSAGE_CREATE", i),
    h.h.subscribe("MESSAGE_UPDATE", r),
    ["LOAD_MESSAGES_SUCCESS", "LOAD_MESSAGES_AROUND_SUCCESS", "LOCAL_MESSAGES_LOADED"]))
        h.h.subscribe(e, u);
    ((d = () => {
        for (let e of (n?.(), o)) e.removeChangeListener(a);
        for (let e of (h.h.unsubscribe("MESSAGE_CREATE", i),
        h.h.unsubscribe("MESSAGE_UPDATE", r),
        ["LOAD_MESSAGES_SUCCESS", "LOAD_MESSAGES_AROUND_SUCCESS", "LOCAL_MESSAGES_LOADED"]))
            h.h.unsubscribe(e, u);
    }),
        Z());
}
function ea(e) {
    let { channelId: t } = e;
    if (null == s || !(0, M.L)()) return;
    let n = k.A.getChannel(t);
    null != n && (0, C.r)(n) && Z();
}
function es(e) {
    let { message: t, channelId: n, optimistic: a } = e;
    if (a || null == t.author || null == t.content) return;
    let s = t.author.id;
    h.h.wait(
        (0, _.N_)("Cap deferred input", () =>
            ee({
                id: t.id,
                channelId: n,
                authorId: s,
                content: t.content,
                replyTo: t.message_reference?.message_id,
                createdAt: S.default.extractTimestamp(t.id),
            }),
        ),
    );
}
function ei(e) {
    let { message: t } = e;
    if (null == t.channel_id || null == t.id) return;
    let n = t.id,
        a = t.channel_id;
    h.h.wait(
        (0, _.N_)("Cap deferred input", () => {
            let e = b.A.getMessage(a, n);
            null != e &&
                ee({
                    id: e.id,
                    channelId: e.channel_id,
                    authorId: e.author.id,
                    content: e.content,
                    replyTo: e.messageReference?.message_id,
                    createdAt: S.default.extractTimestamp(e.id),
                });
        }),
    );
}
function er() {
    ((z = !1),
        $++,
        (J = !1),
        d?.(),
        (d = void 0),
        F(),
        (s = void 0),
        (H = new WeakMap()),
        (i = void 0),
        (W = () => !0),
        (0, N.z3)({}));
}
