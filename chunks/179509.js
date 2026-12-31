(n.d(t, { A: () => X, b: () => F }), n(30146), n(321073), n(134528), n(947204), n(667532), n(775443));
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
    S = new Set(),
    N = new Map(),
    C = new Map(),
    O = new Map(),
    R = new Map(),
    y = [];
function L(e) {
    if (null == e.disposition) return e;
    let { disposition: t, ...n } = e;
    return n;
}
function b(e, t) {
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
function D(e) {
    let t,
        { at: n, keepTags: i = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        r = O.get(e);
    if (null == r) return !1;
    (O.delete(e), R.delete(e));
    let a = E.get(e) ?? [],
        s = b(a, new Set(r.map((e) => e.id))),
        l =
            null == n
                ? -1 !== (t = s.findLastIndex((e) => "assistant" !== e.role || !(0, d.B5)(e))) && H(s[t])
                    ? t
                    : -1
                : -1 === n
                  ? -1
                  : s.indexOf(a[n]),
        o = -1 === l ? s.length : l,
        u = i ? r : r.map(L);
    return (E.set(e, [...s.slice(0, o), ...u, ...s.slice(o)]), !0);
}
function v(e) {
    return (0, d.q2)(E.get(e)) || S.has(e) || N.has(e);
}
function P(e, t, n) {
    let i = E.get(e);
    if (null == i) return;
    let r = (0, d.Si)(i, t),
        a = null != t && O.has(e) && R.get(e) !== t;
    if (-1 === r) {
        a && D(e, { at: -1 });
        let r = E.get(e) ?? i;
        E.set(e, [...r, n((0, o.iW)("assistant", "", null != t ? { turnId: t } : {}))]);
        return;
    }
    let s = i[r],
        l = null == t || null != s.turn_id || (0, d.s3)(s, t) ? s : { ...s, turn_id: t };
    if (l !== s && a) {
        D(e, { at: r });
        let t = E.get(e) ?? i,
            a = r + t.length - i.length;
        E.set(e, (0, d._D)(t, a, n(l)));
        return;
    }
    let u = n(l);
    u !== s && E.set(e, (0, d._D)(i, r, u));
}
function M(e) {
    return (0, d.q2)(E.get(e));
}
function U(e) {
    O.has(e) && !v(e) && D(e);
    let t = A.get(e) ?? !1,
        n = M(e);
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
            null != t.intake ||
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
function w(e) {
    let t = E.delete(e),
        n = x.delete(e),
        i = k.delete(e),
        r = f.delete(e),
        a = A.delete(e),
        s = I.delete(e),
        l = p.delete(e),
        o = m.delete(e),
        d = g.delete(e),
        u = T.delete(e),
        c = S.delete(e),
        _ = N.delete(e);
    C.delete(e);
    let y = O.delete(e);
    R.delete(e);
    let L = h.indexOf(e);
    return (-1 !== L && h.splice(L, 1), t || y || n || i || r || a || s || l || o || d || u || c || _ || -1 !== L);
}
class G extends i.Ay.Store {
    initialize() {
        this.waitFor(a.Ay);
    }
    getMessages(e) {
        return E.get(e) ?? y;
    }
    getQueuedMessages(e) {
        return O.get(e) ?? y;
    }
    hasPendingSettingsRequest(e) {
        let t = this.getMessages(e),
            n = t[t.length - 1];
        return null != n && "assistant" === n.role && null != n.settingsRequest && !n.setupRequestCanceled;
    }
    isThinking(e) {
        return M(e);
    }
    hasLoadedHistory(e) {
        return x.has(e);
    }
    isHistoryUnavailable(e) {
        return k.has(e);
    }
    getFinishedAt(e) {
        return M(e) ? null : (f.get(e) ?? null);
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
        return S.has(e) || N.has(e);
    }
    getActivityOrderedProjectIds() {
        return h.slice();
    }
}
let x = new Map(),
    k = new Set();
function F(e) {
    return x.get(e) ?? null;
}
function B(e) {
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
function V(e) {
    return e.some((e) => "queued" === e.disposition)
        ? e.map((e) => {
              if ("queued" !== e.disposition) return e;
              let { disposition: t, ...n } = e;
              return n;
          })
        : e;
}
function H(e) {
    return (
        null != e &&
        "assistant" === e.role &&
        null == e.turn_id &&
        e.steps.every((e) => "preview_ready" === e.kind) &&
        !(0, d.B5)(e) &&
        !(0, d.BL)(e)
    );
}
function j(e, t) {
    for (; t + 1 < e.length && ("user" === e[t + 1].role || (0, d.B5)(e[t + 1]) || !0 === e[t + 1].continued);) t++;
    return t;
}
function W(e, t) {
    let n = j(e, t) + 1;
    return H(e[n]) ? n : -1;
}
function Y(e) {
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
function K(e, t, n) {
    let i = E.get(e);
    if (null == i || N.get(e)?.turnId === t || C.get(e) === t) return !1;
    let r = (0, d.gi)(i, t);
    return -1 !== r && !!(0, d.BL)(i[r]) && (N.set(e, { turnId: t, replayed: n }), !0);
}
function $(e) {
    let t = E.get(e);
    if (null == t) return !1;
    let n = (0, o.iW)("assistant", "");
    return ((n.finished = !0), (n.finished_at = Date.now()), (n.interrupted = !0), E.set(e, [...t, n]), !0);
}
function z(e) {
    let { projectId: t, body: n, nonce: i } = e;
    if (null == i || i <= (m.get(t)?.nonce ?? 0)) return !1;
    m.set(t, { text: n, nonce: i });
}
let X = new G(r.h, {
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
            0 === S.size &&
            0 === x.size &&
            0 === k.size &&
            0 === O.size &&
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
            S.clear(),
            N.clear(),
            C.clear(),
            x.clear(),
            k.clear(),
            O.clear(),
            R.clear(),
            (h.length = 0));
    },
    CONJURE_CHAT_HISTORY_SET: function (e) {
        let { projectId: t, entries: n, cursor: i, degraded: r, preserveOptimisticIds: a } = e,
            l = E.get(t) ?? [],
            u = x.get(t),
            c = x.has(t) ? l : [],
            _ = null != a && a.length > 0 ? new Set(a) : null,
            f = [],
            A = null;
        if (null != _) for (let e of l) _.has(e.id) ? f.push(e) : f.length > 0 && null == A && H(e) && (A = e);
        (x.set(t, i ?? null),
            !0 === r ? k.add(t) : k.delete(t),
            p.delete(t),
            g.delete(t),
            T.delete(t),
            S.delete(t),
            N.delete(t),
            O.delete(t),
            R.delete(t));
        let h = new Set(),
            I = n.filter((e) => null == e.id || (!h.has(e.id) && (h.add(e.id), !0))),
            m = (0, o.Bd)(I),
            C = null != i && !0 !== r ? m.findIndex((e) => null != e.id) : -1,
            y = -1 === C ? -1 : c.findIndex((e) => e.id === m[C].id);
        -1 !== y && x.set(t, u ?? null);
        let L = B(-1 === y ? m : [...c.slice(0, y), ...m.slice(C)]);
        if (f.length > 0) {
            let e = new Set(L.map((e) => e.id)),
                n = f.filter((t) => !e.has(t.id));
            if (n.length > 0) {
                let e = n.findIndex((e) => !(0, s.bc)(e.content));
                if ((0, d.q2)(L) || -1 === e) E.set(t, [...L, ...n]);
                else {
                    let i = A ?? (0, o.iW)("assistant", "", { ts: new Date(n[e].created_at).toISOString() });
                    E.set(t, [...L, ...n.slice(0, e + 1), i, ...n.slice(e + 1)]);
                }
            } else E.set(t, L);
        } else E.set(t, L);
        U(t);
    },
    CONJURE_CHAT_HISTORY_PREPEND: function (e) {
        let { projectId: t, entries: n, cursor: i } = e;
        if ((x.set(t, i), 0 === n.length)) return;
        let r = E.get(t) ?? [],
            a = (0, o.Bd)(n),
            s = new Set(r.flatMap((e) => (null == e.id ? [] : [e.id]))),
            l = a.filter((e) => null == e.id || !s.has(e.id));
        E.set(t, B([...l, ...r]));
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
        if (_.some((e) => e.id === i) || O.get(t)?.some((e) => e.id === i) === !0) {
            let e = null == r ? -1 : _.findIndex((e) => e.id === r);
            if (-1 === e) return !1;
            let n = -1;
            for (let t = e + 1; t < _.length; t++)
                if (!(0, d.B5)(_[t])) {
                    H(_[t]) && (n = t);
                    break;
                }
            return (
                E.set(
                    t,
                    _.filter((t, i) => i !== e && i !== n),
                ),
                void U(t)
            );
        }
        let f = (0, o.iW)("user", n, { ts: l, id: i, userId: a, inReplyTo: u, attachments: c }),
            A = null == r ? -1 : _.findIndex((e) => e.id === r);
        if (-1 !== A) {
            ((f.render_id = _[A].render_id), E.set(t, [..._.slice(0, A), f, ..._.slice(A + 1)]), U(t));
            return;
        }
        let h = [..._, f];
        ((0, s.bc)(n) || v(t) || (h = V(h)).push((0, o.iW)("assistant", "", { ts: l })), E.set(t, h), U(t));
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        var t;
        let n,
            i,
            r,
            { projectId: a, id: s, activeTurnId: l, disposition: u, queueReply: c } = e,
            _ = O.get(a),
            f = _?.find((e) => e.id === s);
        if (null != _ && null != f) {
            if ("queued" === u) return !1;
            let e = _.filter((e) => e !== f);
            0 === e.length ? (O.delete(a), R.delete(a)) : O.set(a, e);
            let t = E.get(a) ?? [],
                n = "received" === u ? { ...f, created_at: Date.now() } : f;
            E.set(a, [...b(t, new Set([s])), n]);
        }
        let A = E.get(a);
        if (null == A) return !1;
        let h = A.findIndex((e) => e.id === s);
        if (
            -1 === h ||
            ("queued" === u && ((t = h), -1 !== (n = (0, d.gi)(A, l)) && (0, d.BL)(A[n]) && -1 !== W(A, t)))
        )
            return !1;
        let I = "queued" === u && ((i = W(A, h)), (null != (r = (0, d.Ji)(A)) && r !== A[i]) || (-1 === i && v(a)));
        if (I) {
            let e = A[h];
            if ((O.set(a, [...(_ ?? []), { ...e, disposition: u }]), R.set(a, l), null == c))
                return void E.set(a, b(A, new Set([s])));
        }
        let p = "steered" === u ? A.filter((e, t) => t <= h || e.in_reply_to !== s || "queued" !== e.acknowledges) : A,
            m = p,
            g = I && null != c;
        if (g) {
            let e = (0, o.iW)("assistant", c, { id: `queue:${s}`, inReplyTo: s });
            ((e.kind = "side_reply"),
                (e.acknowledges = "queued"),
                (e.finished = !0),
                (h = j((m = (0, d._D)(p, h, L(p[h]))), h) + 1),
                m.splice(h, 0, e));
        } else p[h].disposition !== u && (m = (0, d._D)(p, h, { ...p[h], disposition: u }));
        "answered" === u && (h = j(m, h));
        let T = "received" === u || "steered" === u || "answered" === u || g,
            S = T ? (0, d.gi)(m, l) : -1;
        if (T && -1 === S && null != l) {
            let e = (0, d.Si)(m, l);
            if (-1 !== e && e < h) {
                let t = { ...m[e], turn_id: l };
                if (0 === t.steps.length) {
                    (E.set(a, [...m.slice(0, e), ...m.slice(e + 1, h + 1), t, ...m.slice(h + 1)]), U(a));
                    return;
                }
                ((m = [...m.slice(0, e), t, ...m.slice(e + 1)]), (S = e));
            }
        }
        if (-1 === S || S > h || ("steered" !== u && (0, d.BL)(m[S]))) return m !== A && void E.set(a, m);
        let N = H(m[h + 1]) ? h + 2 : h + 1,
            [C, y] = Y(m[S]);
        (E.set(a, [...m.slice(0, S), C, ...m.slice(S + 1, h + 1), y, ...m.slice(N)]), U(a));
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
            r = O.get(t),
            a = r?.filter((e) => e.id !== n),
            s = null != r && null != a && a.length !== r.length;
        s && (0 === a.length ? (O.delete(t), R.delete(t)) : O.set(t, a));
        let l = E.get(t);
        if (null == l) return !!s && void 0;
        if (s) return void E.set(t, b(l, new Set([n])));
        let o = !0 === i ? l[l.findIndex((e) => e.id === n) + 1] : void 0,
            d =
                null != o && "assistant" === o.role && "" === o.content && null == o.turn_id && 0 === o.steps.length
                    ? o.id
                    : null,
            u = l.filter((e) => e.id !== n && e.in_reply_to !== n && e.id !== d);
        if (u.length === l.length) return !1;
        (E.set(t, u), null != d && U(t));
    },
    CONJURE_CHAT_SIDE_REPLY: function (e) {
        let { projectId: t, id: n, inReplyTo: i, content: r, timestamp: a, attachments: s } = e,
            l = E.get(t);
        if (null == l || l.some((e) => e.id === n) || O.get(t)?.some((e) => e.id === i) === !0) return !1;
        let d = (0, o.iW)("assistant", r, { ts: a, id: n, attachments: s });
        ((d.kind = "side_reply"), (d.finished = !0), (d.in_reply_to = i));
        let u = l.findIndex((e) => e.id === i);
        if (-1 === u) return void E.set(t, [...l, d]);
        let { disposition: c } = l[u];
        null != c && (d.acknowledges = c);
        let _ = j(l, u) + 1,
            f = "answered" === c && H(l[_]),
            A = [...l.slice(0, _), d, ...l.slice(f ? _ + 1 : _)];
        (E.set(t, A), f && U(t));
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
        let [_, f] = Y(c);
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
            (P(t, i, (e) => {
                let t = (0, u.IC)(e.steps, n);
                return t === e.steps ? e : { ...e, steps: t };
            }),
            E.get(t) !== r && void U(t))
        );
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t, summary: n, turnId: i, awaitsRelease: r, discardSetupRequest: a, interrupted: s } = e,
            l = E.get(t);
        (null != l &&
            (a || l.some((e) => null != e.disposition)) &&
            E.set(
                t,
                l.map((e) => {
                    if (a && null != i && (0, d.s3)(e, i))
                        return { ...e, secretRequest: void 0, settingsRequest: void 0, awaitingUser: void 0 };
                    if (null == e.disposition) return e;
                    let { disposition: t, ...n } = e;
                    return "queued" === t || "received" === t ? n : { ...n, handledMidTurn: !0 };
                }),
            ),
            P(t, i, (e) => ({
                ...e,
                finished: !0,
                finished_at: Date.now(),
                settledAsIdle: void 0,
                provisionalTodo: void 0,
                content: "" !== e.content ? e.content : (n ?? ""),
            })),
            M(t) ? null != i && T.get(t)?.turnId === i && T.delete(t) : (p.delete(t), g.delete(t), T.delete(t)),
            S.delete(t),
            !0 === r && null != i && K(t, i, !1),
            !0 === s && $(t),
            U(t));
    },
    CONJURE_CHAT_TURN_FINISHING: function (e) {
        let { projectId: t, turnId: n, replayed: i = !1 } = e;
        return !!K(t, n, i) && void 0;
    },
    CONJURE_CHAT_TURN_RELEASED: function (e) {
        let { projectId: t, turnId: n } = e;
        C.set(t, n);
        let i = N.get(t);
        if (i?.turnId !== n) return !1;
        (N.delete(t), D(t, { keepTags: !0 }));
        let r = E.get(t);
        if (null == r) return;
        let a = (function (e, t) {
                for (let n = e.length - 1; n >= 0; n--) {
                    let i = e[n];
                    if ("user" === i.role) {
                        if (null != i.disposition) return "queued" === i.disposition || "received" === i.disposition;
                        return !t && !0 !== i.handledMidTurn && !(0, s.bc)(i.content);
                    }
                    if (!(0, d.B5)(i)) break;
                }
                return !1;
            })(r, i.replayed),
            l = V(r);
        (l !== r || a) && (E.set(t, a ? [...l, (0, o.iW)("assistant", "")] : l), U(t));
    },
    CONJURE_CHAT_INTERRUPTED: function (e) {
        let { projectId: t } = e;
        if (!$(t)) return !1;
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e,
            i = N.get(t),
            r = null != n && null != i && i.turnId !== n;
        r && N.delete(t);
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
        (E.set(t, s), U(t));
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
        let { projectId: t, saving: n } = e;
        if (n === S.has(t)) return !1;
        n ? S.add(t) : S.delete(t);
    },
    CONJURE_CHAT_USAGE_SET: function (e) {
        let { projectId: t, project: n } = e;
        I.set(t, n);
    },
    CONJURE_CHAT_TURN_PATCH: function (e) {
        let { projectId: t, patch: n, turnId: i } = e;
        (P(t, i, (e) => {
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
            U(t));
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        if ("connecting" === n) return !!T.delete(t) && void 0;
        if ("closed" !== n && "failed" !== n) return !1;
        let i = D(t),
            r = g.delete(t),
            a = T.delete(t),
            s = S.delete(t),
            l = N.delete(t),
            o = p.delete(t),
            u = E.get(t);
        if (null == u || !u.some((e) => "assistant" === e.role && !(0, d.BL)(e)))
            return (!!o || !!r || !!a || !!s || !!l || !!i) && void 0;
        (E.set(
            t,
            u.map((e) => {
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
            U(t));
    },
    CONJURE_TURN_NOTIFICATION: z,
    CONJURE_TURN_SETTLED: z,
    CONJURE_PROJECT_CREATE_SUCCESS: function (e) {
        let { project: t } = e;
        if (x.has(t.id)) return !1;
        x.set(t.id, null);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        if (!w(t)) return !1;
    },
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let t = new Set([...E.keys(), ...x.keys(), ...f.keys(), ...A.keys(), ...I.keys(), ...m.keys()]),
            n = !1;
        for (let e of t) !e.startsWith("pending:") && null == a.Ay.getProject(e) && w(e) && (n = !0);
        if (!n) return !1;
    },
});
