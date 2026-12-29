e.d(n, { wy: () => j, MF: () => R, $w: () => D, pL: () => T, PM: () => x, XY: () => U });
var l = e(582128),
    i = e(855986),
    u = e(73153),
    a = e(71393),
    r = e(287809),
    s = e(245179),
    o = e(260498),
    d = e(722701),
    c = e(985751);
let p = { submittedAt: {} };
function f(t, n) {
    return `${t}:${n}`;
}
class g extends i.Ay.DeviceSettingsStore {
    static displayName = "ConjurePublishEvalCooldownStore";
    static persistKey = "ConjurePublishEvalCooldown";
    initialize(t) {
        p = { submittedAt: t?.submittedAt ?? {} };
    }
    getSubmittedAt(t, n) {
        return p.submittedAt[f(t, n)] ?? null;
    }
    getUserAgnosticState() {
        return p;
    }
}
let h = new g(u.h, {
    CONJURE_PUBLISH_EVAL_SUBMITTED: function (t) {
        let { userId: n, projectId: e, stored: l } = t;
        return !!l && ((p = { submittedAt: { ...p.submittedAt, [f(n, e)]: Date.now() } }), !0);
    },
    CONJURE_PUBLISH_EVAL_DISMISSED: function (t) {
        let { userId: n, projectId: e } = t;
        return ((p = { submittedAt: { ...p.submittedAt, [f(n, e)]: Date.now() } }), !0);
    },
});
var A = e(786986);
let b = { pending: null },
    _ = b;
class m extends i.Ay.PersistedStore {
    static displayName = "ConjurePublishEvalStore";
    static persistKey = "ConjurePublishEval";
    initialize(t) {
        let n = t?.pending ?? null;
        _ = null == n || (0, A.tS)(n, Date.now()) ? b : { pending: n };
    }
    getState() {
        return _;
    }
    getPending() {
        return _.pending;
    }
}
function S(t) {
    let { projectId: n, publishTurnId: e } = t,
        { pending: l } = _;
    return null != l && l.projectId === n && l.publishTurnId === e && ((_ = { pending: null }), !0);
}
function P(t) {
    let { projectId: n } = t;
    return _.pending?.projectId === n && ((_ = { pending: null }), !0);
}
let I = new m(u.h, {
    CONJURE_PUBLISH_EVAL_PENDING: function (t) {
        let { pending: n } = t;
        return ((_ = { pending: n }), !0);
    },
    CONJURE_PUBLISH_EVAL_SUBMITTED: S,
    CONJURE_PUBLISH_EVAL_DISMISSED: S,
    CONJURE_PROJECT_DELETE_SUCCESS: P,
    CONJURE_PUBLISH_EVAL_PROJECT_GONE: P,
});
var w = e(991238),
    E = e(722268),
    v = e(652215),
    y = e(215380),
    C = e(146587);
let M = [];
function N(t, n) {
    let e = (0, i.bG)(
            [I, r.default],
            () => {
                let n = I.getPending();
                return n?.projectId !== t || n.userId !== r.default.getCurrentUser()?.id ? null : n;
            },
            [t],
        ),
        u = null != e ? (0, A.YR)(e, n) : null,
        a = l.useMemo(() => (null != e && null != u ? [u - e.createdAt, A.LJ] : M), [e, u]),
        s = (0, c.r)(e?.createdAt ?? null, a);
    return null == e || null == u || (0, A.tS)(e, s) ? { active: null, soaked: !1 } : { active: e, soaked: s >= u };
}
function T(t) {
    return N(t, 0).active;
}
function U(t, n, e, i) {
    let u = (0, E.yE)(t, n),
        { active: a, soaked: r } = N(t, u?.openedAt ?? 0),
        s = null != a && u?.shownEvalId === a.publishTurnId,
        o = null != u && r && (s || (!e && !i)) ? a : null,
        d = o?.publishTurnId;
    return (
        l.useEffect(() => {
            null != t && null != d && (0, E.qr)(t, d);
        }, [t, d]),
        o
    );
}
function D(t) {
    let n = r.default.getCurrentUser()?.id;
    if (null == n) return;
    let e = h.getSubmittedAt(n, t);
    if (null != e && Date.now() - e < A.hr) return;
    let l = Date.now();
    u.h.dispatch({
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
let L = { quality: null, metExpectations: null, speed: null },
    G = { quality: y.default["N94/JU"], metExpectations: y.default["7mnit0"], speed: y.default["J/xftE"] };
function j(t) {
    return C.intl.string(G[t]);
}
function R(t, n) {
    return C.intl.formatToPlainString(y.default.fML8aJ, { score: n, dimension: j(t) });
}
function x(t) {
    let [n, e] = l.useState(L),
        [i, r] = l.useState(""),
        [s, c] = l.useState(!1),
        [p, f] = l.useState(!1),
        g = (function (t) {
            let { quality: n, metExpectations: e, speed: l } = t;
            return null != n && null != e && null != l ? { quality: n, metExpectations: e, speed: l } : null;
        })(n),
        h = l.useCallback((t, n) => {
            e((e) => ({ ...e, [t]: n }));
        }, []),
        b = l.useCallback(async () => {
            if (null != g && !s) {
                (c(!0), f(!1));
                try {
                    await (async function (t, n, e) {
                        var l;
                        let i,
                            r = d.A.getPublishStatus(t.projectId)?.publishedRevision,
                            s = await (0, w.yD)(t.projectId, {
                                publish_turn_id: t.publishTurnId,
                                published_revision: r ?? null,
                                is_internal_employee_only_guild:
                                    ((l = t.projectId),
                                    (i = o.Ay.getProject(l)),
                                    null == i
                                        ? null
                                        : "user" !== i.install_scope &&
                                          null != i.guild_id &&
                                          (a.A.getGuild(i.guild_id)?.features.has(
                                              v.GuildFeatures.INTERNAL_EMPLOYEE_ONLY,
                                          ) ??
                                              null)),
                                quality: n.quality,
                                met_expectations: n.metExpectations,
                                speed: n.speed,
                                feedback: e.trim().slice(0, 2e3),
                            });
                        if (!s.ok && "gone" !== s.error && "forbidden" !== s.error) throw Error(s.error);
                        u.h.dispatch({
                            type: "CONJURE_PUBLISH_EVAL_SUBMITTED",
                            userId: t.userId,
                            projectId: t.projectId,
                            publishTurnId: t.publishTurnId,
                            stored: s.ok,
                        });
                    })(t, g, i);
                } catch {
                    (f(!0), c(!1));
                }
            }
        }, [g, i, t, s]),
        _ = l.useCallback(() => {
            u.h.dispatch({
                type: "CONJURE_PUBLISH_EVAL_DISMISSED",
                userId: t.userId,
                projectId: t.projectId,
                publishTurnId: t.publishTurnId,
            });
        }, [t]);
    return {
        dimensions: A.Wp,
        scores: n,
        setScore: h,
        feedback: i,
        setFeedback: r,
        canSubmit: null != g && !s,
        submitting: s,
        error: p ? C.intl.string(y.default.Nu6mEB) : null,
        submit: b,
        dismiss: _,
    };
}
