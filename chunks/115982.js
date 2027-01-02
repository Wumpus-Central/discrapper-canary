(n(321073), n(134528), n(947204));
var i = n(215380),
    r = n(146587);
function a(e) {
    return e?.label_key === "testing_app";
}
let s = {
    healthcheck_failed: i.default.iwOTgo,
    preview_ready: i.default.okkgSB,
    working: i.default.t8skVB,
    error: i.default.avt0ax,
    error_service_unavailable: i.default.yreXyD,
    error_rate_limited: i.default.d8lNBq,
    error_timeout: i.default.t1R7Rt,
    error_usage_limit: i.default["9zBM8L"],
    error_internal_error: i.default.ZnbiGS,
};
function l(e) {
    if ("running" === e.status && null != e.currentAction && "" !== e.currentAction) return e.currentAction;
    if (null != e.labelText && "" !== e.labelText) return e.labelText;
    let t = null != e.labelKey ? s[e.labelKey] : void 0;
    return r.intl.string(t ?? i.default.t8skVB);
}
function o(e, t, n) {
    return e.map((e, i) => {
        let r = t?.[i] ?? null,
            a = n?.[i] ?? null;
        return { text: e, ...(null != r ? { error: r } : {}), ...(null != a ? { driven_by: a } : {}) };
    });
}
function d(e) {
    let t;
    for (let n of e) (null == t || n.touched > t.touched) && (t = n);
    return t;
}
function u(e) {
    return (
        "node" === e.kind &&
        null != e.node &&
        null == e.task_id &&
        ("task" === e.node.node_kind || "task" === e.node.id)
    );
}
function c(e) {
    let t = [],
        n = [],
        i = null,
        r = null,
        a = 0;
    for (let [s, l] of e.entries()) {
        let e = l.segment;
        if ((n.push(e ?? a), "thinking" === l.kind || h(l))) {
            i = null;
            continue;
        }
        if ("todos" === l.kind) {
            if (null != l.task_id && "" !== l.task_id) continue;
            let n = l.items ?? [];
            if (0 === n.length) continue;
            null != r
                ? (r.todos = n)
                : ((r = { type: "todos", key: `todos-${s}`, segment: e ?? a, todos: n }), t.push(r));
            continue;
        }
        if ("assistant_delta" !== l.kind || (null != l.task_id && "" !== l.task_id)) continue;
        let o = l.message ?? "";
        if ("" !== o) {
            if (null == i) {
                a++;
                let r = e ?? a;
                ((n[s] = r),
                    (i = {
                        type: "message",
                        key: `message-${s}`,
                        segment: r,
                        content: o,
                        ...(null != l.ts ? { ts: l.ts } : {}),
                    }),
                    t.push(i));
            } else ((i.content = o), null != l.ts && (null == i.ts || !0 === l.message_finished) && (i.ts = l.ts));
            i.inReplyTo = l.in_reply_to;
        }
        !0 === l.message_finished && (null != i && null != l.ts && (i.ts = l.ts), (i = null));
    }
    return { items: t, segmentOf: n };
}
let _ = new WeakMap();
function E(e) {
    let t = _.get(e);
    return (null == t && ((t = c(e)), _.set(e, t)), t);
}
let f = new WeakMap();
function A(e, t) {
    let n = f.get(e);
    null == n && ((n = {}), f.set(e, n));
    let i = t ? "active" : "settled";
    return (n[i] ??= (function (e) {
        let t,
            { turnActive: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            i = [],
            r = new Map(),
            l = new Map(),
            d = 0,
            u = new Map(),
            _ = new Map(),
            { segmentOf: E } = c(e);
        function f(e, t, n) {
            return {
                id: e,
                kind: t,
                detail: [],
                detailDrivenBy: [],
                detailError: [],
                status: "running",
                screenshots: [],
                browserSessions: [],
                attachments: [],
                touched: 0,
                segment: n,
            };
        }
        function A(e, t) {
            let n = r.get(e);
            if (null != n) return n;
            let i = { taskId: e, task: f("task", "task", t), steps: [] };
            return (r.set(e, i), i);
        }
        function h(e, n, r, a) {
            if ("task" === r || "task" === n) return null != e ? A(e, a).task : (t = t ?? f("task", "task", a));
            let s = `${e ?? ""} ${n}`,
                o = l.get(s);
            if (null != o) return o;
            let d = f(n, "step", a);
            return (l.set(s, d), null != e ? A(e, a).steps.push(d) : i.push(d), d);
        }
        let I = (function (e) {
                let t = new Set();
                for (let n of e) {
                    if ("node" !== n.kind || null == n.node) continue;
                    let e = n.task_id;
                    null != e &&
                        "" !== e &&
                        ("task" === n.node.node_kind || "task" === n.node.id) &&
                        "cancelled" === n.node.status &&
                        t.add(e);
                }
                return t;
            })(e),
            p = (function (e) {
                let t = new Set();
                for (let n of e)
                    "node" === n.kind &&
                        null != n.node &&
                        (null == n.task_id || "" === n.task_id) &&
                        a(n.node) &&
                        t.add(n.node.id);
                return t;
            })(e);
        for (let [t, n] of e.entries()) {
            if (
                (0 !== I.size &&
                    "error" !== n.kind &&
                    "terminal_error" !== n.kind &&
                    null != n.task_id &&
                    "" !== n.task_id &&
                    I.has(n.task_id)) ||
                (0 !== p.size &&
                    "node" === n.kind &&
                    null != n.node &&
                    (null == n.task_id || "" === n.task_id) &&
                    p.has(n.node.id))
            )
                continue;
            let e = E[t] ?? 0;
            if ("node" === n.kind && null != n.node) {
                let t = n.node,
                    i = h(n.task_id, t.id, t.node_kind ?? "step", e);
                if (
                    ((i.touched = ++d),
                    null != t.label_key && (i.labelKey = t.label_key),
                    null != t.label_text && (i.labelText = t.label_text),
                    null != t.group_label && (i.groupLabel = t.group_label),
                    null != t.helper_name && (i.helperName = t.helper_name),
                    null != t.helper_mark && (i.helperMark = t.helper_mark),
                    null != t.todo_id && (i.todoId = t.todo_id),
                    null != t.current_action && (i.currentAction = t.current_action),
                    null != t.result_text && (i.resultText = t.result_text),
                    null != t.tier && (i.tier = t.tier),
                    null != t.detail && _.set(i, o(t.detail, t.detail_error, t.detail_driven_by)),
                    null != t.append_detail)
                ) {
                    let e = t.driven_by ?? null,
                        n = o(
                            t.append_detail,
                            t.append_detail_error,
                            t.append_detail.map(() => e),
                        );
                    _.set(i, [...(_.get(i) ?? []), ...n]);
                }
                if (null != t.lines) {
                    let e = u.get(i) ?? new Map();
                    for (let n of (u.set(i, e), t.lines)) {
                        let t = n.set ?? e.get(n.key) ?? [];
                        e.set(n.key, null != n.add ? [...t, ...n.add] : t);
                    }
                }
                (null != t.status && (i.status = t.status),
                    null != t.duration && (i.durationMs = t.duration),
                    null != t.screenshots && (i.screenshots = t.screenshots),
                    null != t.browser_sessions && (i.browserSessions = t.browser_sessions),
                    null != t.attachments && (i.attachments = t.attachments));
                continue;
            }
            if ("error" === n.kind || "terminal_error" === n.kind) {
                let i = h(void 0, `${n.kind}-${t}`, "step", e);
                ((i.touched = ++d),
                    (i.labelKey = (function (e) {
                        let t = "error" === e.kind ? e.failure_kind : void 0,
                            n = `error_${t ?? "unknown"}`;
                        return n in s ? n : "error";
                    })(n)),
                    (i.status = "failed"),
                    null != n.message && "" !== n.message && (i.detail = [n.message]));
            }
        }
        for (let e of new Set([..._.keys(), ...u.keys()])) {
            let t = [...(_.get(e) ?? []), ...[...(u.get(e)?.values() ?? [])].flat()];
            ((e.detail = t.map((e) => e.text)),
                (e.detailDrivenBy = t.map((e) => e.driven_by ?? null)),
                (e.detailError = t.map((e) => e.error ?? null)));
        }
        let m = [...r.values()];
        for (let e of m) n || "running" !== e.task.status || (e.task.status = "incomplete");
        return { steps: i, tasks: m, ...(null != t ? { turn: t } : {}) };
    })(e, { turnActive: t }));
}
function h(e) {
    return (
        (null == e.task_id || "" === e.task_id) &&
        ("error" === e.kind ||
            "terminal_error" === e.kind ||
            (!("node" !== e.kind || null == e.node || u(e)) && !a(e.node)))
    );
}
n.d(
    t,
    {},
    {
        B4: function (e) {
            return E(e).items;
        },
        C6: function (e) {
            let { turnActive: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { items: n } = E(e),
                i = A(e, t),
                r = (function (e) {
                    let t = new Map();
                    for (let n of e)
                        "segment_settled" === n.kind &&
                            (null == n.task_id || "" === n.task_id) &&
                            null != n.segment &&
                            null != n.duration &&
                            t.set(n.segment, n.duration);
                    return t;
                })(e),
                a = new Map();
            for (let e of n) "message" === e.type && a.set(e.segment, e);
            let s = new Set();
            for (let e of i.steps) s.add(e.segment);
            for (let e of i.tasks) s.add(e.task.segment);
            let l = n.find((e) => "todos" === e.type)?.segment,
                o = null == l ? void 0 : Math.max(l, ...s),
                d = Math.max(0, ...a.keys(), ...s, ...(null != o ? [o] : [])),
                u = [];
            for (let e = 0; e <= d; e++) {
                let t = a.get(e),
                    n = s.has(e),
                    i = o === e;
                (null != t || n || i) &&
                    u.push({
                        key: t?.key ?? `work-${e}`,
                        index: e,
                        ...(null != t ? { prose: t } : {}),
                        hasWork: n,
                        hasTodos: i,
                        ...(r.has(e) ? { durationMs: r.get(e) } : {}),
                    });
            }
            return u;
        },
        CT: function (e, t) {
            let { turnActive: n } = t,
                i = e.filter((e) => e.hasWork || e.hasTodos).at(-1)?.index,
                r = e.at(-1)?.index,
                a = n && null != i && i === r ? i : void 0;
            return { ...(null != i ? { lastWork: i } : {}), ...(null != a ? { open: a } : {}) };
        },
        Gs: h,
        Jf: A,
        L3: c,
        Lf: function (e) {
            for (let t = e.length - 1; t >= 0; t--) {
                let n = e[t];
                if (null != n) {
                    if ("assistant_delta" === n.kind && null != n.message && "" !== n.message) return !0;
                    if (
                        !(u(n) || ("node" === n.kind && a(n.node))) &&
                        ("node" === n.kind || "error" === n.kind || "terminal_error" === n.kind)
                    )
                        break;
                }
            }
            return !1;
        },
        SY: d,
        WQ: l,
        lt: function (e) {
            for (let t = e.length - 1; t >= 0; t--) {
                let n = e[t];
                if (
                    n?.kind === "todos" &&
                    (null == n.task_id || "" === n.task_id) &&
                    null != n.items &&
                    n.items.length > 0
                )
                    return n.items;
            }
            return null;
        },
        w: function (e) {
            let t = A(e, !0),
                n = d(t.steps);
            return null != n ? l(n) : (t.tasks.find((e) => null != e.task.groupLabel)?.task.groupLabel ?? null);
        },
    },
);
