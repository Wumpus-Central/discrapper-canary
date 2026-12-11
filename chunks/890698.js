n.d(e, { wy: () => T, MF: () => G, $w: () => j, pL: () => M, PM: () => R, XY: () => U });
var l = n(582128),
    u = n(855986),
    i = n(73153),
    a = n(71393),
    r = n(287809),
    s = n(513425),
    o = n(722701),
    d = n(985751);
let c = { submittedAt: {} };
function p(t, e) {
    return `${t}:${e}`;
}
class f extends u.Ay.DeviceSettingsStore {
    static displayName = "ConjurePublishEvalCooldownStore";
    static persistKey = "ConjurePublishEvalCooldown";
    initialize(t) {
        c = { submittedAt: t?.submittedAt ?? {} };
    }
    getSubmittedAt(t, e) {
        return c.submittedAt[p(t, e)] ?? null;
    }
    getUserAgnosticState() {
        return c;
    }
}
let g = new f(i.h, {
    CONJURE_PUBLISH_EVAL_SUBMITTED: function (t) {
        let { userId: e, projectId: n, stored: l } = t;
        return !!l && ((c = { submittedAt: { ...c.submittedAt, [p(e, n)]: Date.now() } }), !0);
    },
    CONJURE_PUBLISH_EVAL_DISMISSED: function (t) {
        let { userId: e, projectId: n } = t;
        return ((c = { submittedAt: { ...c.submittedAt, [p(e, n)]: Date.now() } }), !0);
    },
});
var h = n(786986);
let A = { pending: null },
    b = A;
class _ extends u.Ay.PersistedStore {
    static displayName = "ConjurePublishEvalStore";
    static persistKey = "ConjurePublishEval";
    initialize(t) {
        let e = t?.pending ?? null;
        b = null == e || (0, h.tS)(e, Date.now()) ? A : { pending: e };
    }
    getState() {
        return b;
    }
    getPending() {
        return b.pending;
    }
}
function I(t) {
    let { projectId: e, publishTurnId: n } = t,
        { pending: l } = b;
    return null != l && l.projectId === e && l.publishTurnId === n && ((b = { pending: null }), !0);
}
function E(t) {
    let { projectId: e } = t;
    return b.pending?.projectId === e && ((b = { pending: null }), !0);
}
let S = new _(i.h, {
    CONJURE_PUBLISH_EVAL_PENDING: function (t) {
        let { pending: e } = t;
        return ((b = { pending: e }), !0);
    },
    CONJURE_PUBLISH_EVAL_SUBMITTED: I,
    CONJURE_PUBLISH_EVAL_DISMISSED: I,
    CONJURE_PROJECT_DELETE_SUCCESS: E,
    CONJURE_PUBLISH_EVAL_PROJECT_GONE: E,
});
var w = n(991238),
    m = n(722268),
    P = n(258576),
    y = n(146587);
function v(t) {
    return h.n_.some((e) => null != t.getGuild(e));
}
let C = 221552 == n.j ? [] : null;
function N(t, e) {
    let n = (0, u.bG)(
            [S, r.default, a.A],
            () => {
                let e = S.getPending();
                return e?.projectId === t && e.userId === r.default.getCurrentUser()?.id && v(a.A) ? e : null;
            },
            [t],
        ),
        i = null != n ? (0, h.YR)(n, e) : null,
        s = l.useMemo(() => (null != n && null != i ? [i - n.createdAt, h.LJ] : C), [n, i]),
        o = (0, d.r)(n?.createdAt ?? null, s);
    return null == n || null == i || (0, h.tS)(n, o) ? { active: null, soaked: !1 } : { active: n, soaked: o >= i };
}
function M(t) {
    return N(t, 0).active;
}
function U(t, e, n, u) {
    let i = (0, m.yE)(t, e),
        { active: a, soaked: r } = N(t, i?.openedAt ?? 0),
        s = null != a && i?.shownEvalId === a.publishTurnId,
        o = null != i && r && (s || (!n && !u)) ? a : null,
        d = o?.publishTurnId;
    return (
        l.useEffect(() => {
            null != t && null != d && (0, m.qr)(t, d);
        }, [t, d]),
        o
    );
}
function j(t) {
    let e = r.default.getCurrentUser()?.id;
    if (null == e || !v(a.A)) return;
    let n = g.getSubmittedAt(e, t);
    if (null != n && Date.now() - n < h.hr) return;
    let l = Date.now();
    i.h.dispatch({
        type: "CONJURE_PUBLISH_EVAL_PENDING",
        pending: {
            userId: e,
            projectId: t,
            publishTurnId: (function (t) {
                let e = s.A.getMessages(t);
                for (let t = e.length - 1; t >= 0; t--) {
                    let n = e[t];
                    if ("assistant" === n.role) return n.turn_id ?? n.id;
                }
                return e[e.length - 1]?.id ?? t;
            })(t),
            createdAt: l,
            showAfter: l + 12e4,
        },
    });
}
let D = 221552 == n.j ? { quality: null, metExpectations: null, speed: null } : null,
    L = { quality: P.default["N94/JU"], metExpectations: P.default["7mnit0"], speed: P.default["J/xftE"] };
function T(t) {
    return y.intl.string(L[t]);
}
function G(t, e) {
    return y.intl.formatToPlainString(P.default.fML8aJ, { score: e, dimension: T(t) });
}
function R(t) {
    let [e, n] = l.useState(D),
        [u, a] = l.useState(""),
        [r, s] = l.useState(!1),
        [d, c] = l.useState(!1),
        p = (function (t) {
            let { quality: e, metExpectations: n, speed: l } = t;
            return null != e && null != n && null != l ? { quality: e, metExpectations: n, speed: l } : null;
        })(e),
        f = l.useCallback((t, e) => {
            n((n) => ({ ...n, [t]: e }));
        }, []),
        g = l.useCallback(async () => {
            if (null != p && !r) {
                (s(!0), c(!1));
                try {
                    await (async function (t, e, n) {
                        let l = o.A.getPublishStatus(t.projectId)?.publishedRevision,
                            u = await (0, w.yD)(t.projectId, {
                                publish_turn_id: t.publishTurnId,
                                published_revision: l ?? null,
                                quality: e.quality,
                                met_expectations: e.metExpectations,
                                speed: e.speed,
                                feedback: n.trim().slice(0, 2e3),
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
        scores: e,
        setScore: f,
        feedback: u,
        setFeedback: a,
        canSubmit: null != p && !r,
        submitting: r,
        error: d ? y.intl.string(P.default.Nu6mEB) : null,
        submit: g,
        dismiss: A,
    };
}
