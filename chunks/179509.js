(n.d(t, { A: () => ee, b: () => j }), n(30146), n(321073), n(134528), n(947204), n(667532), n(775443));
var i = n(855986),
    r = n(73153),
    a = n(260498),
    s = n(417461),
    l = n(187308),
    o = n(891784),
    d = n(886540),
    u = n(149987),
    c = n(215380),
    _ = n(146587);
let E = new Map(),
    f = new Map(),
    A = new Map(),
    h = [],
    I = new Map(),
    p = new Map(),
    m = new Map(),
    g = new Set(),
    T = new Map(),
    S = [],
    N = new Map();
function C(e) {
    let t = N.get(e);
    return (
        null == t &&
            ((t = {
                saving: !1,
                finishing: null,
                releasedTurnId: null,
                interruptedTurnIds: null,
                queued: S,
                heldIds: new Set(),
                queuedBehindTurnId: void 0,
            }),
            N.set(e, t)),
        t
    );
}
function O(e, t) {
    t.saving ||
        null != t.finishing ||
        null != t.releasedTurnId ||
        (null != t.interruptedTurnIds && 0 !== t.interruptedTurnIds.size) ||
        0 !== t.queued.length ||
        N.delete(e);
}
function R(e, t) {
    let n = N.get(e)?.queued;
    return null != n && 0 !== n.length && (null == t || n.some((e) => e.id === t));
}
function y(e, t, n) {
    let i = C(e);
    ((i.queued = [...i.queued, t]), n.held ? i.heldIds.add(t.id) : (i.queuedBehindTurnId = n.behindTurnId));
}
function L(e, t) {
    let n = N.get(e);
    if (null == n || 0 === n.queued.length) return null;
    let i = n.queued.find((e) => e.id === t);
    if (null == i) return null;
    n.heldIds.delete(t);
    let r = n.queued.filter((e) => e !== i);
    return (
        (n.queued = 0 === r.length ? S : r),
        (0 === r.length || r.every((e) => n.heldIds.has(e.id))) && (n.queuedBehindTurnId = void 0),
        O(e, n),
        i
    );
}
function b(e) {
    ((e.queued = S), e.heldIds.clear(), (e.queuedBehindTurnId = void 0));
}
function D(e) {
    if (null == e.disposition) return e;
    let { disposition: t, ...n } = e;
    return n;
}
function v(e) {
    let t = e.findLastIndex((e) => "assistant" !== e.role || !(0, d.B5)(e));
    return -1 !== t && Y(e[t]) ? t : -1;
}
function P(e, t) {
    let n = e.filter(
            (e) => !t.has(e.id) && !("queued" === e.acknowledges && null != e.in_reply_to && t.has(e.in_reply_to)),
        ),
        i = [];
    for (let e = 0; e < n.length; e++) {
        let t = n[e],
            r = e;
        for (; null != t.turn_id && !0 === n[e].continued && n[e + 1]?.turn_id === t.turn_id;) e++;
        if (r === e) i.push(t);
        else {
            let a = (0, u.Zu)(n.slice(r, e + 1).flatMap((e) => e.steps));
            i.push({ ...n[e], created_at: t.created_at, steps: a });
        }
    }
    return i;
}
function M(e) {
    let { at: t, keepTags: n = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        i = N.get(e);
    if (null == i || 0 === i.queued.length) return !1;
    let r = i.heldIds.size > 0 ? i.queued.filter((e) => i.heldIds.has(e.id)) : [],
        a = 0 === r.length ? i.queued : i.queued.filter((e) => !i.heldIds.has(e.id));
    if (0 === a.length) return !1;
    0 === r.length ? (b(i), O(e, i)) : ((i.queued = r), (i.queuedBehindTurnId = void 0));
    let s = E.get(e) ?? [],
        l = P(s, new Set(a.map((e) => e.id))),
        o = null == t ? v(l) : -1 === t ? -1 : l.indexOf(s[t]),
        d = -1 === o ? l.length : o,
        u = Date.now(),
        c = a.map((e) => ({ ...(n ? e : D(e)), created_at: u }));
    return (E.set(e, [...l.slice(0, d), ...c, ...l.slice(d)]), !0);
}
function U(e) {
    let t = N.get(e),
        n = (0, d.Ji)(E.get(e));
    return null != n
        ? !0 === n.stopRequested
            ? "stopping"
            : t?.saving === !0
              ? "saving"
              : Y(n)
                ? "starting"
                : "running"
        : t?.saving === !0
          ? "saving"
          : t?.finishing != null
            ? "finishing"
            : "idle";
}
function w(e) {
    return "idle" !== U(e);
}
function G(e, t, n) {
    let i = E.get(e);
    if (null == i) return;
    let r = (0, d.Si)(i, t),
        a = N.get(e),
        s = null != t && null != a && a.queued.length > 0 && a.queuedBehindTurnId !== t;
    if (-1 === r) {
        s && M(e, { at: -1 });
        let r = E.get(e) ?? i;
        E.set(e, [...r, n((0, o.iW)("assistant", "", null != t ? { turnId: t } : {}))]);
        return;
    }
    let l = i[r],
        u = null == t || null != l.turn_id || (0, d.s3)(l, t) ? l : { ...l, turn_id: t };
    if (u !== l && s) {
        M(e, { at: r });
        let t = E.get(e) ?? i,
            a = r + t.length - i.length;
        E.set(e, (0, d._D)(t, a, n(u)));
        return;
    }
    let c = n(u);
    c !== l && E.set(e, (0, d._D)(i, r, c));
}
function x(e) {
    return (0, d.q2)(E.get(e));
}
function k(e) {
    R(e) && !w(e) && M(e);
    let t = A.get(e) ?? !1,
        n = x(e);
    if (t === n) return;
    A.set(e, n);
    let i = h.indexOf(e);
    if ((-1 !== i && h.splice(i, 1), h.unshift(e), n)) f.delete(e);
    else {
        let t;
        (null !=
            (t = (function (e) {
                let t = E.get(e);
                if (null == t) return null;
                for (let e = t.length - 1; e >= 0; e--) if ("assistant" === t[e].role && !(0, d.B5)(t[e])) return t[e];
                return null;
            })(e)) &&
        ("" !== t.content.trim() ||
            null != t.proposal ||
            null != t.clarification ||
            t.steps.some((e) => u.Wq.has(e.kind) && "terminal_error" !== e.kind))
            ? f.set(e, Date.now())
            : f.delete(e),
            !(function (e) {
                let t = E.get(e);
                if (null != t)
                    for (let n = t.length - 1; n >= 0; n--) {
                        let i = t[n];
                        if ("assistant" === i.role) {
                            if (null != i.finished_at || !(0, d.BL)(i)) return;
                            E.set(e, [...t.slice(0, n), { ...i, finished_at: Date.now() }, ...t.slice(n + 1)]);
                            return;
                        }
                    }
            })(e));
    }
}
function F(e) {
    let t = E.delete(e),
        n = V.delete(e),
        i = H.delete(e),
        r = f.delete(e),
        a = A.delete(e),
        s = I.delete(e),
        l = p.delete(e),
        o = m.delete(e),
        d = g.delete(e),
        u = T.delete(e),
        c = N.get(e),
        _ = null != c && (c.saving || null != c.finishing || c.queued.length > 0);
    N.delete(e);
    let S = h.indexOf(e);
    return (-1 !== S && h.splice(S, 1), t || _ || n || i || r || a || s || l || o || d || u || -1 !== S);
}
class B extends i.Ay.Store {
    initialize() {
        this.waitFor(a.Ay);
    }
    getMessages(e) {
        return E.get(e) ?? S;
    }
    getQueuedMessages(e) {
        return N.get(e)?.queued ?? S;
    }
    hasPendingSettingsRequest(e) {
        let t = this.getMessages(e),
            n = t[t.length - 1];
        return null != n && "assistant" === n.role && null != n.settingsRequest && !n.setupRequestCanceled;
    }
    isThinking(e) {
        return x(e);
    }
    getTurnSlotPhase(e) {
        return U(e);
    }
    isStopping(e) {
        return (0, d.Ji)(E.get(e))?.stopRequested === !0;
    }
    hasLoadedHistory(e) {
        return V.has(e);
    }
    isHistoryUnavailable(e) {
        return H.has(e);
    }
    getFinishedAt(e) {
        return x(e) ? null : (f.get(e) ?? null);
    }
    getProjectUsage(e) {
        return I.get(e) ?? null;
    }
    getThinkingActivity(e) {
        return p.get(e) ?? null;
    }
    getTurnSummary(e) {
        return m.get(e) ?? null;
    }
    isCompacting(e) {
        return g.has(e);
    }
    getModelRetry(e) {
        return T.get(e) ?? null;
    }
    isSaving(e) {
        let t = N.get(e);
        return null != t && (t.saving || null != t.finishing);
    }
    getActivityOrderedProjectIds() {
        return h.slice();
    }
}
let V = new Map(),
    H = new Set();
function j(e) {
    return V.get(e) ?? null;
}
function W(e) {
    let t = new Map();
    for (let n of e)
        if ("assistant" === n.role)
            for (let e of n.steps) {
                if ("reaction" !== e.kind || null == e.message_id) continue;
                let n = (0, l.xN)(e);
                null != n && t.set(e.message_id, n);
            }
    return 0 === t.size
        ? e
        : e.map((e) => {
              let n = "user" === e.role ? t.get(e.id) : void 0;
              return null == n || (0, l.tH)(e.agentReaction, n) ? e : { ...e, agentReaction: n };
          });
}
function Y(e) {
    return (
        null != e &&
        "assistant" === e.role &&
        null == e.turn_id &&
        e.steps.every((e) => "preview_ready" === e.kind) &&
        !(0, d.B5)(e) &&
        !(0, d.BL)(e)
    );
}
function K(e, t) {
    for (; t + 1 < e.length && ("user" === e[t + 1].role || (0, d.B5)(e[t + 1]) || !0 === e[t + 1].continued);) t++;
    return t;
}
function $(e, t) {
    let n = K(e, t) + 1;
    return Y(e[n]) ? n : -1;
}
function z(e) {
    let t = { ...e, continued: !0, finished_at: e.finished_at ?? Date.now() },
        n = (0, o.iW)("assistant", "", { turnId: e.turn_id }),
        i = e.steps.findLast((e) => "assistant_delta" === e.kind && null == e.task_id);
    return (
        i?.kind !== "assistant_delta" ||
            null == i.segment ||
            i.message_finished ||
            ((t.steps = e.steps.filter(
                (e) => "assistant_delta" !== e.kind || null != e.task_id || e.segment !== i.segment,
            )),
            (n.steps = [i])),
        [t, n]
    );
}
function X(e, t, n) {
    let i = E.get(e),
        r = N.get(e);
    if (null == i || r?.finishing?.turnId === t || r?.releasedTurnId === t) return !1;
    let a = (0, d.gi)(i, t);
    return -1 !== a && !!(0, d.BL)(i[a]) && ((C(e).finishing = { turnId: t, replayed: n }), !0);
}
function q(e) {
    let t = E.get(e);
    !(null == t || w(e)) && Q(t, !1) && E.set(e, [...t, (0, o.iW)("assistant", "")]);
}
function Q(e, t) {
    for (let n = e.length - 1; n >= 0; n--) {
        let i = e[n];
        if ("user" === i.role) {
            if (null != i.disposition) return "queued" === i.disposition || "received" === i.disposition;
            return !t && !0 !== i.handledMidTurn && !(0, s.bc)(i.content);
        }
        if (!(0, d.B5)(i)) break;
    }
    return !1;
}
function J(e, t) {
    let n = E.get(e);
    if (null == n) return !1;
    if (null != t) {
        let i = C(e);
        if (i.interruptedTurnIds?.has(t) === !0 || n.some((e) => !0 === e.interrupted && (0, d.s3)(e, t)))
            return (O(e, i), !1);
        (i.interruptedTurnIds ??= new Set()).add(t);
    }
    let i = (0, o.iW)("assistant", "");
    ((i.finished = !0), (i.finished_at = Date.now()), (i.interrupted = !0));
    let r = null != t ? (0, d.gi)(n, t) : -1,
        a = -1 === r ? -1 : n.findIndex((e, t) => t > r && "user" === e.role),
        s = -1 === a ? n.length : a;
    return (E.set(e, [...n.slice(0, s), i, ...n.slice(s)]), !0);
}
function Z(e) {
    let { projectId: t, body: n, nonce: i } = e;
    if (null == i || i <= (m.get(t)?.nonce ?? 0)) return !1;
    m.set(t, { text: n, nonce: i });
}
let ee = new B(r.h, {
    LOGOUT: function () {
        if (
            0 === E.size &&
            0 === f.size &&
            0 === A.size &&
            0 === I.size &&
            0 === p.size &&
            0 === m.size &&
            0 === g.size &&
            0 === T.size &&
            0 === N.size &&
            0 === V.size &&
            0 === H.size &&
            0 === h.length
        )
            return !1;
        (E.clear(),
            f.clear(),
            A.clear(),
            I.clear(),
            p.clear(),
            m.clear(),
            g.clear(),
            T.clear(),
            N.clear(),
            V.clear(),
            H.clear(),
            (h.length = 0));
    },
    CONJURE_CHAT_HISTORY_SET: function (e) {
        let { projectId: t, entries: n, cursor: i, degraded: r, preserveOptimisticIds: a } = e,
            l = E.get(t) ?? [],
            u = V.get(t),
            c = V.has(t) ? l : [],
            _ = null != a && a.length > 0 ? new Set(a) : null,
            f = [],
            A = null;
        if (null != _) for (let e of l) _.has(e.id) ? f.push(e) : f.length > 0 && null == A && Y(e) && (A = e);
        (V.set(t, i ?? null), !0 === r ? H.add(t) : H.delete(t), p.delete(t), g.delete(t), T.delete(t));
        let h = N.get(t);
        null != h && ((h.saving = !1), (h.finishing = null), (h.interruptedTurnIds = null), b(h), O(t, h));
        let I = new Set(),
            m = n.filter((e) => null == e.id || (!I.has(e.id) && (I.add(e.id), !0))),
            S = (0, o.Bd)(m),
            C = null != i && !0 !== r ? S.findIndex((e) => null != e.id) : -1,
            R = -1 === C ? -1 : c.findIndex((e) => e.id === S[C].id);
        -1 !== R && V.set(t, u ?? null);
        let y = W(-1 === R ? S : [...c.slice(0, R), ...S.slice(C)]);
        if (f.length > 0) {
            let e = new Set(y.map((e) => e.id)),
                n = f.filter((t) => !e.has(t.id));
            if (n.length > 0) {
                let e = n.findIndex((e) => !(0, s.bc)(e.content));
                if ((0, d.q2)(y) || -1 === e) E.set(t, [...y, ...n]);
                else {
                    let i = A ?? (0, o.iW)("assistant", "", { ts: new Date(n[e].created_at).toISOString() });
                    E.set(t, [...y, ...n.slice(0, e + 1), i, ...n.slice(e + 1)]);
                }
            } else E.set(t, y);
        } else E.set(t, y);
        k(t);
    },
    CONJURE_CHAT_HISTORY_PREPEND: function (e) {
        let { projectId: t, entries: n, cursor: i } = e;
        if ((V.set(t, i), 0 === n.length)) return;
        let r = E.get(t) ?? [],
            a = (0, o.Bd)(n),
            s = new Set(r.flatMap((e) => (null == e.id ? [] : [e.id]))),
            l = a.filter((e) => null == e.id || !s.has(e.id));
        E.set(t, W([...l, ...r]));
    },
    CONJURE_CHAT_MESSAGE_APPEND: function (e) {
        let {
                projectId: t,
                content: n,
                id: i,
                optimisticId: r,
                userId: a,
                timestamp: l,
                inReplyTo: u,
                attachments: c,
            } = e,
            _ = E.get(t) ?? [];
        if (_.some((e) => e.id === i) || R(t, i)) {
            let e = null == r ? -1 : _.findIndex((e) => e.id === r);
            if (-1 === e) return !1;
            let n = -1;
            for (let t = e + 1; t < _.length; t++)
                if (!(0, d.B5)(_[t])) {
                    Y(_[t]) && (n = t);
                    break;
                }
            return (
                E.set(
                    t,
                    _.filter((t, i) => i !== e && i !== n),
                ),
                void k(t)
            );
        }
        let f = (0, o.iW)("user", n, { ts: l, id: i, userId: a, inReplyTo: u, attachments: c }),
            A = null == r ? -1 : _.findIndex((e) => e.id === r);
        if (-1 !== A) {
            ((f.render_id = _[A].render_id), E.set(t, [..._.slice(0, A), f, ..._.slice(A + 1)]), k(t));
            return;
        }
        let h = [..._, f];
        ((0, s.bc)(n) || w(t) || h.push((0, o.iW)("assistant", "", { ts: l })), E.set(t, h), k(t));
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        var t;
        let n,
            i,
            r,
            { projectId: a, id: l, activeTurnId: u, disposition: c, held: _, timestamp: f } = e,
            A = null != f ? Date.parse(f) : 0 / 0,
            h = Number.isFinite(A) ? A : void 0,
            I = N.get(a)?.queued.find((e) => e.id === l);
        if (null != I) {
            if ("queued" === c) {
                let e;
                if (
                    !0 !== _ ||
                    null == (e = N.get(a)) ||
                    e.heldIds.has(l) ||
                    (e.heldIds.add(l), e.queued.every((t) => e.heldIds.has(t.id)) && (e.queuedBehindTurnId = void 0), 0)
                )
                    return !1;
                let t = E.get(a);
                return void (null != t && E.set(a, P(t, new Set([l]))));
            }
            L(a, l);
            let e = U(a),
                t = P(E.get(a) ?? [], new Set([l])),
                n = D(I),
                i = "received" === c ? { ...n, created_at: h ?? Date.now() } : null != h ? { ...n, created_at: h } : n;
            if ("received" === c && ("idle" === e || "starting" === e)) {
                let e = v(t),
                    n =
                        -1 !== e
                            ? [...t.slice(0, e), i, ...t.slice(e)]
                            : (0, s.bc)(i.content)
                              ? [...t, i]
                              : [...t, i, (0, o.iW)("assistant", "", null != f ? { ts: f } : void 0)];
                (E.set(a, n), k(a));
                return;
            }
            E.set(a, [...t, i]);
        }
        let p = E.get(a);
        if (null == p) return !1;
        let m = p.findIndex((e) => e.id === l);
        if (-1 === m) return !1;
        let g = "queued" === c && !0 === _;
        if ("queued" === c && !g && ((t = m), -1 !== (n = (0, d.gi)(p, u)) && (0, d.BL)(p[n]) && -1 !== $(p, t)))
            return !1;
        let T =
                "queued" === c &&
                !g &&
                ((i = $(p, m)), (null != (r = (0, d.Ji)(p)) && r !== p[i]) || (-1 === i && w(a))),
            S = "queued" === c && null != u ? (0, d.gi)(p, u) : -1;
        if ("queued" === c && (g || (!T && null != u && -1 !== S && (0, d.BL)(p[S])))) {
            y(a, { ...p[m], disposition: c }, { held: !0 });
            let e = P(p, new Set([l])),
                t = $(p, m),
                n = -1 === t ? -1 : e.indexOf(p[t]);
            g && -1 !== n && !Q(e.slice(0, n), !1) ? (e.splice(n, 1), E.set(a, e), q(a), k(a)) : E.set(a, e);
            return;
        }
        if ("queued" === c && !T) return !1;
        if (T) {
            (y(a, { ...p[m], disposition: c }, { held: !1, behindTurnId: u }), E.set(a, P(p, new Set([l]))));
            return;
        }
        let C = p;
        if (
            ((p[m].disposition !== c || (null != h && p[m].created_at !== h)) &&
                (C = (0, d._D)(p, m, { ...p[m], disposition: c, ...(null != h ? { created_at: h } : {}) })),
            "received" === c && null != u)
        ) {
            let e = (0, d.gi)(C, u);
            if (-1 !== e && e > m && !(0, d.BL)(C[e])) {
                let t = C[m],
                    n = [...C.slice(0, m), ...C.slice(m + 1)];
                ((C = [...n.slice(0, e), t, ...n.slice(e)]), (m = e));
            }
        }
        "answered" === c && (m = K(C, m));
        let O = "steered" === c || "answered" === c,
            R = O ? (0, d.gi)(C, u) : -1;
        if (O && -1 === R && null != u) {
            let e = (0, d.Si)(C, u);
            if (-1 !== e && e < m) {
                let t = { ...C[e], turn_id: u };
                if (0 === t.steps.length) {
                    (E.set(a, [...C.slice(0, e), ...C.slice(e + 1, m + 1), t, ...C.slice(m + 1)]), k(a));
                    return;
                }
                ((C = [...C.slice(0, e), t, ...C.slice(e + 1)]), (R = e));
            }
        }
        if (-1 === R || R > m || ("steered" !== c && (0, d.BL)(C[R]))) return C !== p && void E.set(a, C);
        let b = Y(C[m + 1]) ? m + 2 : m + 1,
            [M, G] = z(C[R]);
        (E.set(a, [...C.slice(0, R), M, ...C.slice(R + 1, m + 1), G, ...C.slice(b)]), k(a));
    },
    CONJURE_CHAT_SETUP_REQUEST_CANCELED: function (e) {
        let { projectId: t, id: n } = e,
            i = E.get(t);
        if (null == i) return !1;
        let r = i.findLastIndex(
            (e) =>
                (0, d.MI)(e) === n &&
                (null != e.secretRequest || null != e.settingsRequest || e.projectEvent?.type === "remixed"),
        );
        if (-1 === r || i[r].setupRequestCanceled) return !1;
        E.set(t, (0, d._D)(i, r, { ...i[r], setupRequestCanceled: !0 }));
    },
    CONJURE_CHAT_MESSAGE_REACTION: function (e) {
        let { projectId: t, id: n, reaction: i } = e,
            r = E.get(t);
        if (null == r) return !1;
        let a = r.findIndex((e) => "user" === e.role && e.id === n);
        if (-1 === a || (0, l.tH)(r[a].agentReaction, i)) return !1;
        E.set(t, (0, d._D)(r, a, { ...r[a], agentReaction: i }));
    },
    CONJURE_CHAT_MESSAGE_CANCELLED: function (e) {
        let { projectId: t, id: n, withdrawn: i } = e,
            r = null != L(t, n),
            a = E.get(t);
        if (null == a) return !!r && void 0;
        if (r) return void E.set(t, P(a, new Set([n])));
        let s = !0 === i ? a[a.findIndex((e) => e.id === n) + 1] : void 0,
            l =
                null != s && "assistant" === s.role && "" === s.content && null == s.turn_id && 0 === s.steps.length
                    ? s.id
                    : null,
            o = a.filter((e) => e.id !== n && e.in_reply_to !== n && e.id !== l);
        if (o.length === a.length) return !1;
        (E.set(t, o), null != l && k(t));
    },
    CONJURE_CHAT_SIDE_REPLY: function (e) {
        let { projectId: t, id: n, inReplyTo: i, content: r, timestamp: a, attachments: s } = e,
            l = E.get(t);
        if (null == l || l.some((e) => e.id === n) || R(t, i)) return !1;
        let d = (0, o.iW)("assistant", r, { ts: a, id: n, attachments: s });
        ((d.kind = "side_reply"), (d.finished = !0), (d.in_reply_to = i));
        let u = l.findIndex((e) => e.id === i);
        if (-1 === u) return void E.set(t, [...l, d]);
        let { disposition: c } = l[u];
        null != c && (d.acknowledges = c);
        let _ = K(l, u) + 1,
            f = "answered" === c && Y(l[_]),
            A = [...l.slice(0, _), d, ...l.slice(f ? _ + 1 : _)];
        (E.set(t, A), f && k(t));
    },
    CONJURE_CHAT_PUBLISH_NOTICE: function (e) {
        let { projectId: t, id: n, content: i, timestamp: r, publishNotice: a } = e,
            s = E.get(t);
        if (null == s || s.some((e) => e.id === n)) return !1;
        let l = (0, o.iW)("assistant", i, { ts: r, id: n });
        ((l.kind = "publish_notice"), (l.publishNotice = a), (l.finished = !0));
        let u = s.findLastIndex((e) => "assistant" === e.role && !(0, d.B5)(e)),
            c = -1 === u || (0, d.BL)(s[u]) ? null : s[u];
        if (null == c) return void E.set(t, [...s, l]);
        if (0 === c.steps.length) return void E.set(t, [...s.slice(0, u), ...s.slice(u + 1), l, c]);
        let [_, f] = z(c);
        E.set(t, [...s.slice(0, u), _, ...s.slice(u + 1), l, f]);
    },
    CONJURE_CHAT_PROJECT_EVENT: function (e) {
        let { projectId: t, event: n } = e,
            i = E.get(t);
        if (null == i || i.some((e) => e.id === n.id)) return !1;
        let r = (0, o.iW)("assistant", "", { ts: n.ts, id: n.id });
        ((r.kind = "project_event"), (r.projectEvent = n), (r.finished = !0), E.set(t, [...i, r]));
    },
    CONJURE_CHAT_STEP_APPEND: function (e) {
        let { projectId: t, step: n, turnId: i } = e,
            r = E.get(t);
        return (
            ("preview_ready" !== n.kind || null != i || (null != r && -1 !== (0, d.Si)(r, void 0))) &&
            (G(t, i, (e) => {
                let t = (0, u.IC)(e.steps, n);
                return t === e.steps ? e : { ...e, steps: t };
            }),
            E.get(t) !== r && void k(t))
        );
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t, summary: n, turnId: i, awaitsRelease: r, discardSetupRequest: a, interrupted: s } = e,
            l = E.get(t);
        if (null != l && (a || l.some((e) => null != e.disposition))) {
            let e = (0, d.Si)(l, i),
                n = Date.now();
            E.set(
                t,
                l.map((t, r) => {
                    if (a && null != i && (0, d.s3)(t, i))
                        return { ...t, secretRequest: void 0, settingsRequest: void 0, awaitingUser: void 0 };
                    if (null == t.disposition) return t;
                    let { disposition: s, ...l } = t;
                    return "received" === s
                        ? -1 !== e && r > e
                            ? { ...l, created_at: n }
                            : l
                        : { ...l, handledMidTurn: !0 };
                }),
            );
        }
        (G(t, i, (e) => ({
            ...e,
            finished: !0,
            finished_at: Date.now(),
            settledAsIdle: void 0,
            provisionalTodo: void 0,
            content: "" !== e.content ? e.content : (n ?? ""),
        })),
            x(t) ? null != i && T.get(t)?.turnId === i && T.delete(t) : (p.delete(t), g.delete(t), T.delete(t)));
        let o = N.get(t);
        (null != o && o.saving && ((o.saving = !1), O(t, o)),
            !0 === r && null != i && X(t, i, !1),
            !0 === s && J(t, i) && q(t),
            k(t));
    },
    CONJURE_CHAT_TURN_FINISHING: function (e) {
        let { projectId: t, turnId: n, replayed: i = !1 } = e;
        return !!X(t, n, i) && void 0;
    },
    CONJURE_CHAT_TURN_RELEASED: function (e) {
        let { projectId: t, turnId: n } = e,
            i = C(t);
        i.releasedTurnId = n;
        let r = i.finishing;
        if (r?.turnId !== n) return !1;
        i.finishing = null;
        let a = new Set(i.queued.filter((e) => !i.heldIds.has(e.id)).map((e) => e.id));
        M(t, { keepTags: !0 });
        let s = E.get(t);
        if (null == s) return;
        let l = Q(s, r.replayed),
            u = (0, d.gi)(s, n),
            c = (e, t) =>
                a.has(e.id) ||
                ("user" === e.role &&
                    ("received" === e.disposition || "queued" === e.disposition) &&
                    (-1 === u || t > u)),
            _ = s.some(c) ? s.map((e, t) => (c(e, t) ? D(e) : e)) : s;
        (_ !== s || l) && (E.set(t, l ? [..._, (0, o.iW)("assistant", "")] : _), k(t));
    },
    CONJURE_CHAT_INTERRUPTED: function (e) {
        let { projectId: t } = e;
        if (!J(t)) return !1;
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e,
            i = N.get(t),
            r = null != n && i?.finishing != null && i.finishing.turnId !== n;
        r && null != i && ((i.finishing = null), O(t, i));
        let a = E.get(t);
        if (null == a) return !!r && void 0;
        let s = a.map((e, t) => {
            if (null != n && !0 === e.settledAsIdle && (0, d.s3)(e, n)) {
                let { finished: t, finished_at: n, settledAsIdle: i, ...r } = e;
                return r;
            }
            return "assistant" !== e.role ||
                (0, d.B5)(e) ||
                (0, d.BL)(e) ||
                (null != n && (0, d.s3)(e, n)) ||
                (function (e, t) {
                    let n = e[t];
                    if (null != n.turn_id || n.steps.length > 0) return !1;
                    for (let n = t - 1; n >= 0; n--) {
                        if ("user" === e[n].role) return !0;
                        if (!(0, d.B5)(e[n])) break;
                    }
                    return !1;
                })(a, t)
                ? e
                : { ...e, finished: !0, finished_at: Date.now(), provisionalTodo: void 0, settledAsIdle: !0 };
        });
        if (s.every((e, t) => e === a[t])) return !!r && void 0;
        (E.set(t, s), k(t));
    },
    CONJURE_CHAT_STOP_REQUESTED: function (e) {
        let { projectId: t } = e,
            n = E.get(t);
        if (null == n || !n.some(d.pZ)) return !1;
        E.set(
            t,
            n.map((e) => ((0, d.pZ)(e) ? { ...e, stopRequested: !0 } : e)),
        );
    },
    CONJURE_CHAT_PROVISIONAL_TODO: function (e) {
        let { projectId: t, turnId: n, text: i } = e;
        if (
            !(function (e, t, n) {
                let i = E.get(e);
                if (null == i) return !1;
                let r = (0, d.gi)(i, t);
                return -1 !== r && (E.set(e, (0, d._D)(i, r, n(i[r]))), !0);
            })(t, n, (e) => ({ ...e, provisionalTodo: i }))
        )
            return !1;
    },
    CONJURE_CHAT_SOURCE_CHECKPOINT: function (e) {
        let { projectId: t, turnId: n, sourceSha: i } = e,
            r = E.get(t);
        if (null == r) return !1;
        let a = r.map((e) =>
            "assistant" === e.role && e.sourceSha !== i && (0, d.s3)(e, n) ? { ...e, sourceSha: i } : e,
        );
        if (a.every((e, t) => e === r[t])) return !1;
        E.set(t, a);
    },
    CONJURE_CHAT_THINKING_SET: function (e) {
        let { projectId: t, activity: n } = e;
        if (null == n) return !!p.delete(t) && void 0;
        let i = p.get(t);
        if (null != i && n.session === i.session && n.seq <= i.seq) return !1;
        p.set(t, n);
    },
    CONJURE_CHAT_COMPACTING_SET: function (e) {
        let { projectId: t, compacting: n } = e;
        if (n === g.has(t)) return !1;
        n ? g.add(t) : g.delete(t);
    },
    CONJURE_CHAT_RETRY_SET: function (e) {
        let { projectId: t, retry: n, turnId: i, seq: r } = e,
            a = T.get(t),
            s = null != a && a.turnId === i,
            l = s ? a.seq : void 0;
        return (
            (null == r || null == l || !(r <= l)) &&
            (null == n
                ? null != a && !!s && void T.delete(t)
                : (null == i ||
                      !!(function (e, t) {
                          let n = E.get(e);
                          if (null == n) return !1;
                          let i = (0, d.gi)(n, t);
                          if (-1 !== i) return !(0, d.BL)(n[i]);
                          let r = (0, d.Ji)(n);
                          return null != r && null == r.turn_id && !r.id.startsWith("turn:");
                      })(t, i)) &&
                  (!s || (null != r && null != l) || a.attempt !== n.attempt) &&
                  void T.set(t, n))
        );
    },
    CONJURE_CHAT_SAVING_SET: function (e) {
        let { projectId: t, saving: n } = e,
            i = N.get(t);
        if (n === (i?.saving === !0)) return !1;
        n ? (C(t).saving = !0) : null != i && ((i.saving = !1), O(t, i));
    },
    CONJURE_CHAT_USAGE_SET: function (e) {
        let { projectId: t, project: n } = e;
        I.set(t, n);
    },
    CONJURE_CHAT_TURN_PATCH: function (e) {
        let { projectId: t, patch: n, turnId: i } = e;
        (G(t, i, (e) => {
            let t = { ...e, ...n };
            return (
                (null != n.secretRequest || null != n.settingsRequest) &&
                    ((t.secretRequest = n.secretRequest),
                    (t.settingsRequest = n.settingsRequest),
                    (t.setupRequestCanceled = void 0)),
                "todos" in n && (t.provisionalTodo = void 0),
                t
            );
        }),
            k(t));
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        if ("connecting" === n) return !!T.delete(t) && void 0;
        if ("closed" !== n && "failed" !== n) return !1;
        let i = N.get(t),
            r = !1,
            a = !1;
        null != i &&
            (i.heldIds.clear(), (r = i.saving), (a = null != i.finishing), (i.saving = !1), (i.finishing = null));
        let s = M(t);
        null != i && O(t, i);
        let l = g.delete(t),
            o = T.delete(t),
            u = p.delete(t),
            f = E.get(t);
        if (null == f || !f.some((e) => "assistant" === e.role && !(0, d.BL)(e)))
            return (!!u || !!l || !!o || !!r || !!a || !!s) && void 0;
        (E.set(
            t,
            f.map((e) => {
                if (null != e.disposition) {
                    let { disposition: t, ...n } = e;
                    return n;
                }
                return "assistant" !== e.role || (0, d.BL)(e)
                    ? e
                    : {
                          ...e,
                          provisionalTodo: void 0,
                          steps: [
                              ...e.steps,
                              { type: "step", kind: "terminal_error", message: _.intl.string(c.default.lmiuFX) },
                          ],
                      };
            }),
        ),
            k(t));
    },
    CONJURE_TURN_NOTIFICATION: Z,
    CONJURE_TURN_SETTLED: Z,
    CONJURE_PROJECT_CREATE_SUCCESS: function (e) {
        let { project: t } = e;
        if (V.has(t.id)) return !1;
        V.set(t.id, null);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        if (!F(t)) return !1;
    },
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let t = new Set([...E.keys(), ...V.keys(), ...f.keys(), ...A.keys(), ...I.keys(), ...m.keys()]),
            n = !1;
        for (let e of t) !e.startsWith("pending:") && null == a.Ay.getProject(e) && F(e) && (n = !0);
        if (!n) return !1;
    },
});
