t(321073);
var l = t(582128),
    r = t(855986),
    i = t(155718),
    a = t(861382),
    s = t(436283),
    o = t(337591),
    u = t(734057),
    c = t(31717),
    d = t(596344),
    m = t(741961),
    h = t(287809),
    p = t(652215);
let f = /^(?:ui:(?:@[^:]+:)?)?suggest:/,
    x = new Set(),
    g = new Map(),
    C = new Set();
function v() {
    for (let e of C) e();
}
function j(e) {
    return (
        C.add(e),
        () => {
            C.delete(e);
        }
    );
}
function I(e) {
    return `${e.id}:${e.editedTimestamp?.valueOf() ?? ""}`;
}
function y(e, n, t) {
    let l = g.get(e);
    if (null == l || l.messageKey !== n || (!l.checkedIds.has(t) && !l.collapsedIds.has(t))) return;
    let r = new Set(l.checkedIds),
        i = new Set(l.collapsedIds);
    (r.delete(t), i.delete(t), g.set(e, { messageKey: n, checkedIds: r, collapsedIds: i }), v());
}
function N(e) {
    return (
        e.type === i.I5.BUTTON &&
        e.style !== i.in.LINK &&
        e.style !== i.in.PREMIUM &&
        null != e.customId &&
        f.test(e.customId) &&
        null != e.label &&
        e.label.trim().length > 0
    );
}
function A(e) {
    return e.type === i.I5.ACTION_ROW && e.components.length > 0 && e.components.every(N);
}
let E = new Map(),
    S = !1;
function b() {
    0 === E.size && S && (s.Ay.removeChangeListener(L), (S = !1));
}
function T(e, n, t) {
    ((e.dispatching = !0),
        null != e.dispatchTimer && clearTimeout(e.dispatchTimer),
        (e.dispatchTimer = setTimeout(() => {
            if (((e.dispatchTimer = null), e.dispatching)) {
                if (((e.dispatching = !1), 0 === e.queue.length)) {
                    (E.delete(n), b());
                    return;
                }
                L();
            }
        }, 0)),
        t());
}
function L() {
    for (let [e, n] of E) {
        let t = s.Ay.getInteraction(n.message);
        if (null != t && t.state !== o.m.FAILED) {
            n.dispatching &&
                ((n.dispatching = !1),
                null != n.dispatchTimer && (clearTimeout(n.dispatchTimer), (n.dispatchTimer = null)));
            continue;
        }
        if (n.dispatching) continue;
        if (
            (t?.state === o.m.FAILED &&
                "componentId" in t.data &&
                y(n.message.channel_id, I(n.message), t.data.componentId),
            0 === n.queue.length)
        ) {
            E.delete(e);
            continue;
        }
        let l = n.queue.shift();
        T(n, e, l);
    }
    b();
}
t.d(
    n,
    {},
    {
        Nc: function (e) {
            return (0, r.bG)(
                [u.A, h.default],
                () => {
                    let n = u.A.getChannel(e);
                    if (null == n || n.type !== p.rbe.DM || n.isSystemDM()) return !1;
                    let t = h.default.getUser(n.getRecipientId());
                    return t?.bot === !0;
                },
                [e],
            );
        },
        h9: function (e) {
            let n = !1,
                t = [];
            for (let l of e) {
                if (A(l)) {
                    n = !0;
                    continue;
                }
                if (l.type === i.I5.CONTAINER) {
                    let e = (function (e) {
                        let n = !1,
                            t = [];
                        for (let l of e.components)
                            A(l)
                                ? ((n = !0), t.length > 0 && t[t.length - 1].type === i.I5.SEPARATOR && t.pop())
                                : t.push(l);
                        return n ? (0 === t.length ? null : { ...e, components: t }) : e;
                    })(l);
                    (e !== l && (n = !0), null != e && t.push(e));
                    continue;
                }
                t.push(l);
            }
            return n ? t : e;
        },
        mp: function (e) {
            let { suppressed: n = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                t = (0, r.bG)(
                    [h.default],
                    () => {
                        if (e.type !== p.rbe.DM || e.isSystemDM()) return null;
                        let n = h.default.getUser(e.getRecipientId());
                        return n?.bot === !0 ? n.id : null;
                    },
                    [e],
                ),
                u = l.useSyncExternalStore(
                    j,
                    () => g.get(e.id),
                    () => void 0,
                ),
                f = (0, r.bG)(
                    [d.A, c.A, a.A],
                    () => {
                        if (
                            n ||
                            null == t ||
                            null != a.A.getActiveCommand(e.id) ||
                            c.A.getDraft(e.id, c.C.ChannelMessage).trim().length > 0
                        )
                            return null;
                        let l = d.A.getMessages(e.id);
                        if (l.hasMoreAfter) return null;
                        let r = l.last();
                        return null == r || r.author?.id !== t ? null : r.components.length > 0 ? r : null;
                    },
                    [n, t, e.id],
                ),
                C = (0, r.bG)([m.A], () => null != t && m.A.isTyping(e.id, t), [e.id, t]),
                E = (0, r.bG)(
                    [s.Ay],
                    () => {
                        if (null == f) return null;
                        let e = s.Ay.getInteraction(f);
                        return e?.state !== o.m.FAILED ? null : "componentId" in e.data ? e.data.componentId : null;
                    },
                    [f],
                ),
                S = null != f ? I(f) : null;
            (l.useEffect(
                () => () => {
                    g.delete(e.id);
                },
                [e.id],
            ),
                l.useEffect(() => {
                    null != S && null != E && y(e.id, S, E);
                }, [e.id, S, E]));
            let b = l.useCallback(
                    (n) => {
                        null != S &&
                            (function (e, n, t) {
                                let l = g.get(e);
                                if (null != l && l.messageKey === n) {
                                    if (l.checkedIds.has(t)) return;
                                    let r = new Set(l.checkedIds);
                                    (r.add(t),
                                        g.set(e, { messageKey: n, checkedIds: r, collapsedIds: l.collapsedIds }));
                                } else g.set(e, { messageKey: n, checkedIds: new Set([t]), collapsedIds: new Set() });
                                v();
                            })(e.id, S, n);
                    },
                    [e.id, S],
                ),
                T = l.useCallback(
                    (n) => {
                        null != S &&
                            (function (e, n, t) {
                                let l = g.get(e);
                                if (null == l || l.messageKey !== n || !l.checkedIds.has(t) || l.collapsedIds.has(t))
                                    return;
                                let r = new Set(l.collapsedIds);
                                (r.add(t), g.set(e, { messageKey: n, checkedIds: l.checkedIds, collapsedIds: r }), v());
                            })(e.id, S, n);
                    },
                    [e.id, S],
                );
            return l.useMemo(() => {
                if (null == f || null == S) return null;
                let e = (function (e) {
                    let n = [];
                    for (let t of e)
                        if (A(t)) for (let e of t.components) N(e) && n.push(e);
                        else if (t.type === i.I5.CONTAINER) {
                            for (let e of t.components) if (A(e)) for (let t of e.components) N(t) && n.push(t);
                        }
                    return n;
                })(f.components);
                if (0 === e.length) return null;
                let n = u?.messageKey === S ? u.checkedIds : x,
                    t = u?.messageKey === S ? u.collapsedIds : x;
                if (C && 0 === n.size) return null;
                let l = t.size > 0 ? e.filter((e) => !t.has(e.id)) : e;
                return 0 === l.length
                    ? null
                    : { message: f, buttons: l, checkedIds: n, onTap: b, onCollapseComplete: T };
            }, [f, S, u, C, b, T]);
        },
        nh: function (e) {
            switch (e) {
                case i.in.PRIMARY:
                    return "primary";
                case i.in.SUCCESS:
                    return "active";
                case i.in.DESTRUCTIVE:
                    return "critical-primary";
                default:
                    return "secondary";
            }
        },
        vV: function (e) {
            let n = e.label?.trim() ?? "";
            return null != e.emoji && null == e.emoji.id && e.emoji.name.length > 0 ? `${e.emoji.name} ${n}` : n;
        },
        x2: function (e, n) {
            let t;
            S || (s.Ay.addChangeListener(L), (S = !0));
            let l = E.get(e.id);
            if (
                (null == (t = s.Ay.getInteraction(e)) || t.state === o.m.FAILED) &&
                l?.dispatching !== !0 &&
                (null == l || 0 === l.queue.length)
            ) {
                let t = l ?? { message: e, queue: [], dispatching: !1, dispatchTimer: null };
                ((t.message = e), E.set(e.id, t), T(t, e.id, n));
                return;
            }
            null != l
                ? ((l.message = e), l.queue.push(n))
                : E.set(e.id, { message: e, queue: [n], dispatching: !1, dispatchTimer: null });
        },
    },
);
