(n.d(t, { A: () => H, b: () => G }), n(30146), n(134528), n(947204), n(667532), n(321073));
var i = n(855986),
    r = n(73153),
    a = n(260498);
function s(e) {
    return e.trimStart().startsWith("!!");
}
var l = n(187308),
    o = n(891784),
    d = n(886540),
    c = n(149987),
    u = n(258576),
    _ = n(146587);
let E = new Map(),
    A = new Map(),
    f = new Map(),
    h = [],
    I = new Map(),
    p = new Map(),
    m = new Set(),
    g = new Set(),
    T = new Map(),
    S = new Map(),
    N = new Map(),
    C = new Map(),
    O = [];
function R(e) {
    if (null == e.disposition) return e;
    let { disposition: t, ...n } = e;
    return n;
}
function y(e) {
    let t,
        { at: n, keepTags: i = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        r = N.get(e);
    if (null == r) return !1;
    (N.delete(e), C.delete(e));
    let a = E.get(e) ?? [],
        s = n ?? (-1 !== (t = a.findLastIndex((e) => "assistant" !== e.role || !(0, d.B5)(e))) && F(a[t]) ? t : -1),
        l = -1 === s ? a.length : s,
        o = i ? r : r.map(R);
    return (E.set(e, [...a.slice(0, l), ...o, ...a.slice(l)]), !0);
}
function L(e) {
    return (0, d.q2)(E.get(e)) || g.has(e) || T.has(e);
}
function b(e, t, n) {
    let i = E.get(e);
    if (null == i) return;
    let r = (0, d.Si)(i, t),
        a = null != t && N.has(e) && C.get(e) !== t;
    if (-1 === r) {
        a && y(e, { at: -1 });
        let r = E.get(e) ?? i;
        E.set(e, [...r, n((0, o.iW)("assistant", "", null != t ? { turnId: t } : {}))]);
        return;
    }
    let s = i[r],
        l = null == t || null != s.turn_id || (0, d.s3)(s, t) ? s : { ...s, turn_id: t };
    if (l !== s && a) {
        y(e, { at: r });
        let t = E.get(e) ?? i,
            a = r + t.length - i.length;
        E.set(e, (0, d._D)(t, a, n(l)));
        return;
    }
    let c = n(l);
    c !== s && E.set(e, (0, d._D)(i, r, c));
}
function D(e) {
    return (0, d.q2)(E.get(e));
}
function v(e) {
    N.has(e) && !L(e) && y(e);
    let t = f.get(e) ?? !1,
        n = D(e);
    if (t === n) return;
    f.set(e, n);
    let i = h.indexOf(e);
    if ((-1 !== i && h.splice(i, 1), h.unshift(e), n)) A.delete(e);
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
            t.steps.some((e) => c.Wq.has(e.kind) && "terminal_error" !== e.kind))
            ? A.set(e, Date.now())
            : A.delete(e),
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
function P(e) {
    let t = E.delete(e),
        n = U.delete(e),
        i = w.delete(e),
        r = A.delete(e),
        a = f.delete(e),
        s = I.delete(e),
        l = p.delete(e),
        o = m.delete(e),
        d = g.delete(e),
        c = T.delete(e);
    S.delete(e);
    let u = N.delete(e);
    C.delete(e);
    let _ = h.indexOf(e);
    return (-1 !== _ && h.splice(_, 1), t || u || n || i || r || a || s || l || o || d || c || -1 !== _);
}
class M extends i.Ay.Store {
    initialize() {
        this.waitFor(a.Ay);
    }
    getMessages(e) {
        return E.get(e) ?? O;
    }
    getQueuedMessages(e) {
        return N.get(e) ?? O;
    }
    hasPendingSettingsRequest(e) {
        let t = this.getMessages(e),
            n = t[t.length - 1];
        return null != n && "assistant" === n.role && null != n.settingsRequest;
    }
    isThinking(e) {
        return D(e);
    }
    hasLoadedHistory(e) {
        return U.has(e);
    }
    isHistoryUnavailable(e) {
        return w.has(e);
    }
    getFinishedAt(e) {
        return D(e) ? null : (A.get(e) ?? null);
    }
    getProjectUsage(e) {
        return I.get(e) ?? null;
    }
    getThinkingActivity(e) {
        return p.get(e) ?? null;
    }
    isCompacting(e) {
        return m.has(e);
    }
    isSaving(e) {
        return g.has(e) || T.has(e);
    }
    getActivityOrderedProjectIds() {
        return h.slice();
    }
}
let U = new Map(),
    w = new Set();
function G(e) {
    return U.get(e) ?? null;
}
function x(e) {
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
function k(e) {
    return e.some((e) => "queued" === e.disposition)
        ? e.map((e) => {
              if ("queued" !== e.disposition) return e;
              let { disposition: t, ...n } = e;
              return n;
          })
        : e;
}
function F(e) {
    return (
        null != e &&
        "assistant" === e.role &&
        null == e.turn_id &&
        e.steps.every((e) => "preview_ready" === e.kind) &&
        !(0, d.B5)(e) &&
        !(0, d.BL)(e)
    );
}
function B(e, t) {
    for (let n = t + 1; n < e.length; n++) if (!("user" === e[n].role || (0, d.B5)(e[n]))) return F(e[n]) ? n : -1;
    return -1;
}
function V(e, t, n) {
    let i = E.get(e);
    if (null == i || T.get(e)?.turnId === t || S.get(e) === t) return !1;
    let r = (0, d.gi)(i, t);
    return -1 !== r && !!(0, d.BL)(i[r]) && (T.set(e, { turnId: t, replayed: n }), !0);
}
let H = new M(r.h, {
    LOGOUT: function () {
        if (
            0 === E.size &&
            0 === A.size &&
            0 === f.size &&
            0 === I.size &&
            0 === p.size &&
            0 === m.size &&
            0 === g.size &&
            0 === U.size &&
            0 === w.size &&
            0 === N.size &&
            0 === h.length
        )
            return !1;
        (E.clear(),
            A.clear(),
            f.clear(),
            I.clear(),
            p.clear(),
            m.clear(),
            g.clear(),
            T.clear(),
            S.clear(),
            U.clear(),
            w.clear(),
            N.clear(),
            C.clear(),
            (h.length = 0));
    },
    CONJURE_CHAT_HISTORY_SET: function (e) {
        let { projectId: t, entries: n, cursor: i, degraded: r } = e,
            a = U.get(t),
            s = U.has(t) ? (E.get(t) ?? []) : [];
        (U.set(t, i ?? null),
            !0 === r ? w.add(t) : w.delete(t),
            p.delete(t),
            m.delete(t),
            g.delete(t),
            T.delete(t),
            N.delete(t),
            C.delete(t));
        let l = new Set(),
            d = n.filter((e) => null == e.id || (!l.has(e.id) && (l.add(e.id), !0))),
            c = (0, o.Bd)(d),
            u = null != i && !0 !== r ? c.findIndex((e) => null != e.id) : -1,
            _ = -1 === u ? -1 : s.findIndex((e) => e.id === c[u].id);
        (-1 !== _ && U.set(t, a ?? null), E.set(t, x(-1 === _ ? c : [...s.slice(0, _), ...c.slice(u)])), v(t));
    },
    CONJURE_CHAT_HISTORY_PREPEND: function (e) {
        let { projectId: t, entries: n, cursor: i } = e;
        if ((U.set(t, i), 0 === n.length)) return;
        let r = E.get(t) ?? [],
            a = (0, o.Bd)(n),
            s = new Set(r.flatMap((e) => (null == e.id ? [] : [e.id]))),
            l = a.filter((e) => null == e.id || !s.has(e.id));
        E.set(t, x([...l, ...r]));
    },
    CONJURE_CHAT_MESSAGE_APPEND: function (e) {
        let { projectId: t, content: n, id: i, optimisticId: r, userId: a, timestamp: l, attachments: d } = e,
            c = E.get(t) ?? [];
        if (c.some((e) => e.id === i) || N.get(t)?.some((e) => e.id === i) === !0) return !1;
        let u = (0, o.iW)("user", n, { ts: l, id: i, userId: a, attachments: d }),
            _ = null == r ? -1 : c.findIndex((e) => e.id === r);
        if (-1 !== _) {
            ((u.render_id = c[_].render_id), E.set(t, [...c.slice(0, _), u, ...c.slice(_ + 1)]), v(t));
            return;
        }
        let A = [...c, u];
        (s(n) || L(t) || (A = k(A)).push((0, o.iW)("assistant", "")), E.set(t, A), v(t));
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        let { projectId: t, id: n, activeTurnId: i, disposition: r } = e,
            a = N.get(t),
            s = a?.find((e) => e.id === n);
        if (null != a && null != s) {
            if ("queued" === r) return !1;
            let e = a.filter((e) => e !== s);
            (0 === e.length ? (N.delete(t), C.delete(t)) : N.set(t, e), E.set(t, [...(E.get(t) ?? []), s]));
        }
        let l = E.get(t);
        if (null == l) return !1;
        let c = l.findIndex((e) => e.id === n);
        if (-1 === c) return !1;
        if ("queued" === r) {
            let e, n, a;
            if (-1 !== (e = (0, d.gi)(l, i)) && (0, d.BL)(l[e]) && -1 !== B(l, c)) return !1;
            if (((n = B(l, c)), (null != (a = (0, d.Ji)(l)) && a !== l[n]) || (-1 === n && L(t)))) {
                let e = l[c];
                (E.set(t, [...l.slice(0, c), ...l.slice(c + 1)]),
                    N.set(t, [...(N.get(t) ?? []), { ...e, disposition: r }]),
                    C.set(t, i));
                return;
            }
        }
        let u = "steered" === r ? l.filter((e, t) => t <= c || e.in_reply_to !== n || "queued" !== e.acknowledges) : l,
            _ = u[c].disposition === r ? u : [...u.slice(0, c), { ...u[c], disposition: r }, ...u.slice(c + 1)],
            A = "steered" === r ? (0, d.gi)(_, i) : -1;
        if ("steered" === r && -1 === A && null != i) {
            let e = (0, d.Si)(_, i);
            if (-1 !== e && e < c) {
                let n = { ..._[e], turn_id: i };
                if (0 === n.steps.length) {
                    (E.set(t, [..._.slice(0, e), ..._.slice(e + 1, c + 1), n, ..._.slice(c + 1)]), v(t));
                    return;
                }
                ((_ = [..._.slice(0, e), n, ..._.slice(e + 1)]), (A = e));
            }
        }
        if (-1 === A || A > c) return _ !== l && void E.set(t, _);
        let f = F(_[c + 1]) ? c + 2 : c + 1;
        (E.set(t, [
            ..._.slice(0, A),
            { ..._[A], continued: !0, finished_at: _[A].finished_at ?? Date.now() },
            ..._.slice(A + 1, c + 1),
            (0, o.iW)("assistant", "", { turnId: i }),
            ..._.slice(f),
        ]),
            v(t));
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
            r = N.get(t),
            a = r?.filter((e) => e.id !== n),
            s = null != r && null != a && a.length !== r.length;
        s && (0 === a.length ? (N.delete(t), C.delete(t)) : N.set(t, a));
        let l = E.get(t);
        if (null == l) return !!s && void 0;
        let o = !0 === i ? l[l.findIndex((e) => e.id === n) + 1] : void 0,
            d =
                null != o && "assistant" === o.role && "" === o.content && null == o.turn_id && 0 === o.steps.length
                    ? o.id
                    : null,
            c = l.filter((e) => e.id !== n && e.in_reply_to !== n && e.id !== d);
        if (c.length === l.length) return !!s && void 0;
        (E.set(t, c), null != d && v(t));
    },
    CONJURE_CHAT_SIDE_REPLY: function (e) {
        let { projectId: t, id: n, inReplyTo: i, content: r, timestamp: a, attachments: s } = e,
            l = E.get(t);
        if (null == l || l.some((e) => e.id === n) || N.get(t)?.some((e) => e.id === i) === !0) return !1;
        let c = (0, o.iW)("assistant", r, { ts: a, id: n, attachments: s });
        ((c.kind = "side_reply"), (c.in_reply_to = i));
        let u = l.findIndex((e) => e.id === i);
        if (-1 === u) return void E.set(t, [...l, c]);
        let { disposition: _ } = l[u];
        null != _ && (c.acknowledges = _);
        let A = "answered" === _ && F(l[u + 1]),
            f = [...l.slice(0, u + 1), c, ...l.slice(A ? u + 2 : u + 1)],
            h = f.findLastIndex((e) => "assistant" === e.role && !(0, d.B5)(e));
        if ("answered" === _ && -1 !== h && h < u && !(0, d.BL)(f[h])) {
            let [e] = f.splice(h, 1);
            f.splice(u + 1, 0, e);
        }
        (E.set(t, f), A && v(t));
    },
    CONJURE_CHAT_PUBLISH_NOTICE: function (e) {
        let { projectId: t, id: n, content: i, timestamp: r, publishNotice: a } = e,
            s = E.get(t);
        if (null == s || s.some((e) => e.id === n)) return !1;
        let l = (0, o.iW)("assistant", i, { ts: r, id: n });
        ((l.kind = "publish_notice"), (l.publishNotice = a), (l.finished = !0));
        let c = s.findLastIndex((e) => "assistant" === e.role && !(0, d.B5)(e)),
            u = -1 === c || (0, d.BL)(s[c]) ? null : s[c];
        null == u
            ? E.set(t, [...s, l])
            : 0 === u.steps.length
              ? E.set(t, [...s.slice(0, c), ...s.slice(c + 1), l, u])
              : E.set(t, [
                    ...s.slice(0, c),
                    { ...u, continued: !0, finished_at: u.finished_at ?? Date.now() },
                    ...s.slice(c + 1),
                    l,
                    (0, o.iW)("assistant", "", null != u.turn_id ? { turnId: u.turn_id } : {}),
                ]);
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
            (b(t, i, (e) => {
                let t = (0, c.IC)(e.steps, n);
                return t === e.steps ? e : { ...e, steps: t };
            }),
            E.get(t) !== r && void v(t))
        );
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t, summary: n, turnId: i, awaitsRelease: r } = e,
            a = E.get(t);
        (null != a &&
            a.some((e) => null != e.disposition) &&
            E.set(
                t,
                a.map((e) => {
                    if (null == e.disposition) return e;
                    let { disposition: t, ...n } = e;
                    return "queued" === t ? n : { ...n, handledMidTurn: !0 };
                }),
            ),
            b(t, i, (e) => ({
                ...e,
                finished: !0,
                finished_at: Date.now(),
                settledAsIdle: void 0,
                provisionalTodo: void 0,
                content: "" !== e.content ? e.content : (n ?? ""),
            })),
            D(t) || (p.delete(t), m.delete(t)),
            g.delete(t),
            !0 === r && null != i && V(t, i, !1),
            v(t));
    },
    CONJURE_CHAT_TURN_FINISHING: function (e) {
        let { projectId: t, turnId: n, replayed: i = !1 } = e;
        return !!V(t, n, i) && void 0;
    },
    CONJURE_CHAT_TURN_RELEASED: function (e) {
        let { projectId: t, turnId: n } = e;
        S.set(t, n);
        let i = T.get(t);
        if (i?.turnId !== n) return !1;
        (T.delete(t), y(t, { keepTags: !0 }));
        let r = E.get(t);
        if (null == r) return;
        let a = (function (e, t) {
                for (let n = e.length - 1; n >= 0; n--) {
                    let i = e[n];
                    if ("user" === i.role) {
                        if (null != i.disposition) return "queued" === i.disposition;
                        return !t && !0 !== i.handledMidTurn && !s(i.content);
                    }
                    if (!(0, d.B5)(i)) break;
                }
                return !1;
            })(r, i.replayed),
            l = k(r);
        (a && l.push((0, o.iW)("assistant", "")), (l !== r || a) && (E.set(t, l === r ? [...l] : l), v(t)));
    },
    CONJURE_CHAT_INTERRUPTED: function (e) {
        let { projectId: t } = e,
            n = E.get(t);
        if (null == n) return !1;
        let i = (0, o.iW)("assistant", "");
        ((i.finished = !0), (i.finished_at = Date.now()), (i.interrupted = !0), E.set(t, [...n, i]));
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e,
            i = T.get(t),
            r = null != n && null != i && i.turnId !== n;
        r && T.delete(t);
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
        (E.set(t, s), v(t));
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
        if (n === m.has(t)) return !1;
        n ? m.add(t) : m.delete(t);
    },
    CONJURE_CHAT_SAVING_SET: function (e) {
        let { projectId: t, saving: n } = e;
        if (n === g.has(t)) return !1;
        n ? g.add(t) : g.delete(t);
    },
    CONJURE_CHAT_USAGE_SET: function (e) {
        let { projectId: t, project: n } = e;
        I.set(t, n);
    },
    CONJURE_CHAT_TURN_PATCH: function (e) {
        let { projectId: t, patch: n, turnId: i } = e;
        (b(t, i, (e) => {
            let t = { ...e, ...n };
            return ("todos" in n && (t.provisionalTodo = void 0), t);
        }),
            v(t));
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        if ("closed" !== n && "failed" !== n) return !1;
        let i = y(t),
            r = m.delete(t),
            a = g.delete(t),
            s = T.delete(t),
            l = p.delete(t),
            o = E.get(t);
        if (null == o || !o.some((e) => "assistant" === e.role && !(0, d.BL)(e)))
            return (!!l || !!r || !!a || !!s || !!i) && void 0;
        (E.set(
            t,
            o.map((e) => {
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
                              { type: "step", kind: "terminal_error", message: _.intl.string(u.default.lmiuFX) },
                          ],
                      };
            }),
        ),
            v(t));
    },
    CONJURE_PROJECT_CREATE_SUCCESS: function (e) {
        let { project: t } = e;
        if (U.has(t.id)) return !1;
        U.set(t.id, null);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        if (!P(t)) return !1;
    },
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let t = new Set([...E.keys(), ...U.keys(), ...A.keys(), ...f.keys(), ...I.keys()]),
            n = !1;
        for (let e of t) null == a.Ay.getProject(e) && P(e) && (n = !0);
        if (!n) return !1;
    },
});
