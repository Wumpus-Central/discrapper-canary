e.d(n, { wy: () => j, MF: () => G, $w: () => U, pL: () => N, PM: () => R, XY: () => T });
var l = e(582128),
    u = e(855986),
    i = e(73153),
    a = e(71393),
    r = e(287809),
    s = e(513425),
    o = e(722701),
    d = e(985751);
let c = { submittedAt: {} };
function p(t, n) {
    return `${t}:${n}`;
}
class f extends u.Ay.DeviceSettingsStore {
    static displayName = "ConjurePublishEvalCooldownStore";
    static persistKey = "ConjurePublishEvalCooldown";
    initialize(t) {
        c = { submittedAt: t?.submittedAt ?? {} };
    }
    getSubmittedAt(t, n) {
        return c.submittedAt[p(t, n)] ?? null;
    }
    getUserAgnosticState() {
        return c;
    }
}
let g = new f(i.h, {
    CONJURE_PUBLISH_EVAL_SUBMITTED: function (t) {
        let { userId: n, projectId: e, stored: l } = t;
        return !!l && ((c = { submittedAt: { ...c.submittedAt, [p(n, e)]: Date.now() } }), !0);
    },
    CONJURE_PUBLISH_EVAL_DISMISSED: function (t) {
        let { userId: n, projectId: e } = t;
        return ((c = { submittedAt: { ...c.submittedAt, [p(n, e)]: Date.now() } }), !0);
    },
});
var h = e(786986);
let A = { pending: null },
    b = A;
class m extends u.Ay.PersistedStore {
    static displayName = "ConjurePublishEvalStore";
    static persistKey = "ConjurePublishEval";
    initialize(t) {
        let n = t?.pending ?? null;
        b = null == n || (0, h.tS)(n, Date.now()) ? A : { pending: n };
    }
    getState() {
        return b;
    }
    getPending() {
        return b.pending;
    }
}
function S(t) {
    let { projectId: n, publishTurnId: e } = t,
        { pending: l } = b;
    return null != l && l.projectId === n && l.publishTurnId === e && ((b = { pending: null }), !0);
}
function _(t) {
    let { projectId: n } = t;
    return b.pending?.projectId === n && ((b = { pending: null }), !0);
}
let P = new m(i.h, {
    CONJURE_PUBLISH_EVAL_PENDING: function (t) {
        let { pending: n } = t;
        return ((b = { pending: n }), !0);
    },
    CONJURE_PUBLISH_EVAL_SUBMITTED: S,
    CONJURE_PUBLISH_EVAL_DISMISSED: S,
    CONJURE_PROJECT_DELETE_SUCCESS: _,
    CONJURE_PUBLISH_EVAL_PROJECT_GONE: _,
});
var E = e(991238),
    I = e(722268),
    w = e(817784),
    v = e(146587);
function y(t) {
    return h.n_.some((n) => null != t.getGuild(n));
}
let C = 221552 == e.j ? [] : null;
function M(t, n) {
    let e = (0, u.bG)(
            [P, r.default, a.A],
            () => {
                let n = P.getPending();
                return n?.projectId === t && n.userId === r.default.getCurrentUser()?.id && y(a.A) ? n : null;
            },
            [t],
        ),
        i = null != e ? (0, h.YR)(e, n) : null,
        s = l.useMemo(() => (null != e && null != i ? [i - e.createdAt, h.LJ] : C), [e, i]),
        o = (0, d.r)(e?.createdAt ?? null, s);
    return null == e || null == i || (0, h.tS)(e, o) ? { active: null, soaked: !1 } : { active: e, soaked: o >= i };
}
function N(t) {
    return M(t, 0).active;
}
function T(t, n, e, u) {
    let i = (0, I.yE)(t, n),
        { active: a, soaked: r } = M(t, i?.openedAt ?? 0),
        s = null != a && i?.shownEvalId === a.publishTurnId,
        o = null != i && r && (s || (!e && !u)) ? a : null,
        d = o?.publishTurnId;
    return (
        l.useEffect(() => {
            null != t && null != d && (0, I.qr)(t, d);
        }, [t, d]),
        o
    );
}
function U(t) {
    let n = r.default.getCurrentUser()?.id;
    if (null == n || !y(a.A)) return;
    let e = g.getSubmittedAt(n, t);
    if (null != e && Date.now() - e < h.hr) return;
    let l = Date.now();
    i.h.dispatch({
        type: "CONJURE_PUBLISH_EVAL_PENDING",
        pending: {
            userId: n,
            projectId: t,
            publishTurnId: (function (t) {
                let n = s.A.getMessages(t);
                for (let t = n.length - 1; t >= 0; t--) {
                    let e = n[t];
                    if ("assistant" === e.role) return e.turn_id ?? e.id;
                }
                return n[n.length - 1]?.id ?? t;
            })(t),
            createdAt: l,
            showAfter: l + 12e4,
        },
    });
}
let D = 221552 == e.j ? { quality: null, metExpectations: null, speed: null } : null,
    L = { quality: w.default["N94/JU"], metExpectations: w.default["7mnit0"], speed: w.default["J/xftE"] };
function j(t) {
    return v.intl.string(L[t]);
}
function G(t, n) {
    return v.intl.formatToPlainString(w.default.fML8aJ, { score: n, dimension: j(t) });
}
function R(t) {
    let [n, e] = l.useState(D),
        [u, a] = l.useState(""),
        [r, s] = l.useState(!1),
        [d, c] = l.useState(!1),
        p = (function (t) {
            let { quality: n, metExpectations: e, speed: l } = t;
            return null != n && null != e && null != l ? { quality: n, metExpectations: e, speed: l } : null;
        })(n),
        f = l.useCallback((t, n) => {
            e((e) => ({ ...e, [t]: n }));
        }, []),
        g = l.useCallback(async () => {
            if (null != p && !r) {
                (s(!0), c(!1));
                try {
                    await (async function (t, n, e) {
                        let l = o.A.getPublishStatus(t.projectId)?.publishedRevision,
                            u = await (0, E.yD)(t.projectId, {
                                publish_turn_id: t.publishTurnId,
                                published_revision: l ?? null,
                                quality: n.quality,
                                met_expectations: n.metExpectations,
                                speed: n.speed,
                                feedback: e.trim().slice(0, 2e3),
                            });
                        if (!u.ok && "gone" !== u.error && "forbidden" !== u.error) throw Error(u.error);
                        i.h.dispatch({
                            type: "CONJURE_PUBLISH_EVAL_SUBMITTED",
                            userId: t.userId,
                            projectId: t.projectId,
                            publishTurnId: t.publishTurnId,
                            stored: u.ok,
                        });
                    })(t, p, u);
                } catch {
                    (c(!0), s(!1));
                }
            }
        }, [p, u, t, r]),
        A = l.useCallback(() => {
            i.h.dispatch({
                type: "CONJURE_PUBLISH_EVAL_DISMISSED",
                userId: t.userId,
                projectId: t.projectId,
                publishTurnId: t.publishTurnId,
            });
        }, [t]);
    return {
        dimensions: h.Wp,
        scores: n,
        setScore: f,
        feedback: u,
        setFeedback: a,
        canSubmit: null != p && !r,
        submitting: r,
        error: d ? v.intl.string(w.default.Nu6mEB) : null,
        submit: g,
        dismiss: A,
    };
}
