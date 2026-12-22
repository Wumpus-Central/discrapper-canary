l.d(n, { wy: () => G, MF: () => R, $w: () => D, pL: () => T, PM: () => x, XY: () => U });
var e = l(582128),
    u = l(855986),
    i = l(73153),
    a = l(71393),
    r = l(287809),
    s = l(513425),
    o = l(260498),
    d = l(722701),
    c = l(985751);
let p = { submittedAt: {} };
function f(t, n) {
    return `${t}:${n}`;
}
class g extends u.Ay.DeviceSettingsStore {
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
let h = new g(i.h, {
    CONJURE_PUBLISH_EVAL_SUBMITTED: function (t) {
        let { userId: n, projectId: l, stored: e } = t;
        return !!e && ((p = { submittedAt: { ...p.submittedAt, [f(n, l)]: Date.now() } }), !0);
    },
    CONJURE_PUBLISH_EVAL_DISMISSED: function (t) {
        let { userId: n, projectId: l } = t;
        return ((p = { submittedAt: { ...p.submittedAt, [f(n, l)]: Date.now() } }), !0);
    },
});
var A = l(786986);
let b = { pending: null },
    _ = b;
class m extends u.Ay.PersistedStore {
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
    let { projectId: n, publishTurnId: l } = t,
        { pending: e } = _;
    return null != e && e.projectId === n && e.publishTurnId === l && ((_ = { pending: null }), !0);
}
function E(t) {
    let { projectId: n } = t;
    return _.pending?.projectId === n && ((_ = { pending: null }), !0);
}
let P = new m(i.h, {
    CONJURE_PUBLISH_EVAL_PENDING: function (t) {
        let { pending: n } = t;
        return ((_ = { pending: n }), !0);
    },
    CONJURE_PUBLISH_EVAL_SUBMITTED: S,
    CONJURE_PUBLISH_EVAL_DISMISSED: S,
    CONJURE_PROJECT_DELETE_SUCCESS: E,
    CONJURE_PUBLISH_EVAL_PROJECT_GONE: E,
});
var I = l(991238),
    w = l(722268),
    y = l(652215),
    v = l(215380),
    C = l(146587);
let M = 221552 == l.j ? [] : null;
function N(t, n) {
    let l = (0, u.bG)(
            [P, r.default],
            () => {
                let n = P.getPending();
                return n?.projectId !== t || n.userId !== r.default.getCurrentUser()?.id ? null : n;
            },
            [t],
        ),
        i = null != l ? (0, A.YR)(l, n) : null,
        a = e.useMemo(() => (null != l && null != i ? [i - l.createdAt, A.LJ] : M), [l, i]),
        s = (0, c.r)(l?.createdAt ?? null, a);
    return null == l || null == i || (0, A.tS)(l, s) ? { active: null, soaked: !1 } : { active: l, soaked: s >= i };
}
function T(t) {
    return N(t, 0).active;
}
function U(t, n, l, u) {
    let i = (0, w.yE)(t, n),
        { active: a, soaked: r } = N(t, i?.openedAt ?? 0),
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
function D(t) {
    let n = r.default.getCurrentUser()?.id;
    if (null == n) return;
    let l = h.getSubmittedAt(n, t);
    if (null != l && Date.now() - l < A.hr) return;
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
let L = 221552 == l.j ? { quality: null, metExpectations: null, speed: null } : null,
    j = { quality: v.default["N94/JU"], metExpectations: v.default["7mnit0"], speed: v.default["J/xftE"] };
function G(t) {
    return C.intl.string(j[t]);
}
function R(t, n) {
    return C.intl.formatToPlainString(v.default.fML8aJ, { score: n, dimension: G(t) });
}
function x(t) {
    let [n, l] = e.useState(L),
        [u, r] = e.useState(""),
        [s, c] = e.useState(!1),
        [p, f] = e.useState(!1),
        g = (function (t) {
            let { quality: n, metExpectations: l, speed: e } = t;
            return null != n && null != l && null != e ? { quality: n, metExpectations: l, speed: e } : null;
        })(n),
        h = e.useCallback((t, n) => {
            l((l) => ({ ...l, [t]: n }));
        }, []),
        b = e.useCallback(async () => {
            if (null != g && !s) {
                (c(!0), f(!1));
                try {
                    await (async function (t, n, l) {
                        var e;
                        let u,
                            r = d.A.getPublishStatus(t.projectId)?.publishedRevision,
                            s = await (0, I.yD)(t.projectId, {
                                publish_turn_id: t.publishTurnId,
                                published_revision: r ?? null,
                                is_internal_employee_only_guild:
                                    ((e = t.projectId),
                                    (u = o.Ay.getProject(e)),
                                    null == u
                                        ? null
                                        : "user" !== u.install_scope &&
                                          null != u.guild_id &&
                                          (a.A.getGuild(u.guild_id)?.features.has(
                                              y.GuildFeatures.INTERNAL_EMPLOYEE_ONLY,
                                          ) ??
                                              null)),
                                quality: n.quality,
                                met_expectations: n.metExpectations,
                                speed: n.speed,
                                feedback: l.trim().slice(0, 2e3),
                            });
                        if (!s.ok && "gone" !== s.error && "forbidden" !== s.error) throw Error(s.error);
                        i.h.dispatch({
                            type: "CONJURE_PUBLISH_EVAL_SUBMITTED",
                            userId: t.userId,
                            projectId: t.projectId,
                            publishTurnId: t.publishTurnId,
                            stored: s.ok,
                        });
                    })(t, g, u);
                } catch {
                    (f(!0), c(!1));
                }
            }
        }, [g, u, t, s]),
        _ = e.useCallback(() => {
            i.h.dispatch({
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
        feedback: u,
        setFeedback: r,
        canSubmit: null != g && !s,
        submitting: s,
        error: p ? C.intl.string(v.default.Nu6mEB) : null,
        submit: b,
        dismiss: _,
    };
}
