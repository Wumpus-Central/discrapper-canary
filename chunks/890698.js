l.d(n, { wy: () => j, MF: () => G, $w: () => U, pL: () => N, PM: () => R, XY: () => T });
var e = l(582128),
    u = l(855986),
    i = l(73153),
    a = l(71393),
    r = l(287809),
    s = l(513425),
    o = l(722701),
    d = l(985751);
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
let h = new f(i.h, {
    CONJURE_PUBLISH_EVAL_SUBMITTED: function (t) {
        let { userId: n, projectId: l, stored: e } = t;
        return !!e && ((c = { submittedAt: { ...c.submittedAt, [p(n, l)]: Date.now() } }), !0);
    },
    CONJURE_PUBLISH_EVAL_DISMISSED: function (t) {
        let { userId: n, projectId: l } = t;
        return ((c = { submittedAt: { ...c.submittedAt, [p(n, l)]: Date.now() } }), !0);
    },
});
var g = l(786986);
let A = { pending: null },
    b = A;
class _ extends u.Ay.PersistedStore {
    static displayName = "ConjurePublishEvalStore";
    static persistKey = "ConjurePublishEval";
    initialize(t) {
        let n = t?.pending ?? null;
        b = null == n || (0, g.tS)(n, Date.now()) ? A : { pending: n };
    }
    getState() {
        return b;
    }
    getPending() {
        return b.pending;
    }
}
function S(t) {
    let { projectId: n, publishTurnId: l } = t,
        { pending: e } = b;
    return null != e && e.projectId === n && e.publishTurnId === l && ((b = { pending: null }), !0);
}
function m(t) {
    let { projectId: n } = t;
    return b.pending?.projectId === n && ((b = { pending: null }), !0);
}
let P = new _(i.h, {
    CONJURE_PUBLISH_EVAL_PENDING: function (t) {
        let { pending: n } = t;
        return ((b = { pending: n }), !0);
    },
    CONJURE_PUBLISH_EVAL_SUBMITTED: S,
    CONJURE_PUBLISH_EVAL_DISMISSED: S,
    CONJURE_PROJECT_DELETE_SUCCESS: m,
    CONJURE_PUBLISH_EVAL_PROJECT_GONE: m,
});
var I = l(991238),
    w = l(722268),
    E = l(258576),
    v = l(792996);
function C(t) {
    return g.n_.some((n) => null != t.getGuild(n));
}
let y = 221552 == l.j ? [] : null;
function M(t, n) {
    let l = (0, u.bG)(
            [P, r.default, a.A],
            () => {
                let n = P.getPending();
                return n?.projectId === t && n.userId === r.default.getCurrentUser()?.id && C(a.A) ? n : null;
            },
            [t],
        ),
        i = null != l ? (0, g.YR)(l, n) : null,
        s = e.useMemo(() => (null != l && null != i ? [i - l.createdAt, g.LJ] : y), [l, i]),
        o = (0, d.r)(l?.createdAt ?? null, s);
    return null == l || null == i || (0, g.tS)(l, o) ? { active: null, soaked: !1 } : { active: l, soaked: o >= i };
}
function N(t) {
    return M(t, 0).active;
}
function T(t, n, l, u) {
    let i = (0, w.yE)(t, n),
        { active: a, soaked: r } = M(t, i?.openedAt ?? 0),
        s = null != a && i?.shownEvalId === a.publishTurnId,
        o = null != i && r && (s || (!l && !u)) ? a : null,
        d = o?.publishTurnId;
    return (
        e.useEffect(() => {
            null != t && null != d && (0, w.qr)(t, d);
        }, [t, d]),
        o
    );
}
function U(t) {
    let n = r.default.getCurrentUser()?.id;
    if (null == n || !C(a.A)) return;
    let l = h.getSubmittedAt(n, t);
    if (null != l && Date.now() - l < g.hr) return;
    let e = Date.now();
    i.h.dispatch({
        type: "CONJURE_PUBLISH_EVAL_PENDING",
        pending: {
            userId: n,
            projectId: t,
            publishTurnId: (function (t) {
                let n = s.A.getMessages(t);
                for (let t = n.length - 1; t >= 0; t--) {
                    let l = n[t];
                    if ("assistant" === l.role) return l.turn_id ?? l.id;
                }
                return n[n.length - 1]?.id ?? t;
            })(t),
            createdAt: e,
            showAfter: e + 12e4,
        },
    });
}
let D = 221552 == l.j ? { quality: null, metExpectations: null, speed: null } : null,
    L = { quality: E.default["N94/JU"], metExpectations: E.default["7mnit0"], speed: E.default["J/xftE"] };
function j(t) {
    return v.intl.string(L[t]);
}
function G(t, n) {
    return v.intl.formatToPlainString(E.default.fML8aJ, { score: n, dimension: j(t) });
}
function R(t) {
    let [n, l] = e.useState(D),
        [u, a] = e.useState(""),
        [r, s] = e.useState(!1),
        [d, c] = e.useState(!1),
        p = (function (t) {
            let { quality: n, metExpectations: l, speed: e } = t;
            return null != n && null != l && null != e ? { quality: n, metExpectations: l, speed: e } : null;
        })(n),
        f = e.useCallback((t, n) => {
            l((l) => ({ ...l, [t]: n }));
        }, []),
        h = e.useCallback(async () => {
            if (null != p && !r) {
                (s(!0), c(!1));
                try {
                    await (async function (t, n, l) {
                        let e = o.A.getPublishStatus(t.projectId)?.publishedRevision,
                            u = await (0, I.yD)(t.projectId, {
                                publish_turn_id: t.publishTurnId,
                                published_revision: e ?? null,
                                quality: n.quality,
                                met_expectations: n.metExpectations,
                                speed: n.speed,
                                feedback: l.trim().slice(0, 2e3),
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
        A = e.useCallback(() => {
            i.h.dispatch({
                type: "CONJURE_PUBLISH_EVAL_DISMISSED",
                userId: t.userId,
                projectId: t.projectId,
                publishTurnId: t.publishTurnId,
            });
        }, [t]);
    return {
        dimensions: g.Wp,
        scores: n,
        setScore: f,
        feedback: u,
        setFeedback: a,
        canSubmit: null != p && !r,
        submitting: r,
        error: d ? v.intl.string(E.default.Nu6mEB) : null,
        submit: h,
        dismiss: A,
    };
}
