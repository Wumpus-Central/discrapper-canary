n(321073);
var i = n(855986),
    r = n(73153),
    a = n(287809),
    s = n(951178);
function l(e) {
    return e.owner_user_id === a.default.getCurrentUser()?.id;
}
function o(e) {
    return (0, s.pL)(e) && null != e.guild_id && (0, s.O8)(e);
}
let d = new Map(),
    u = new Map(),
    c = new Map(),
    _ = null,
    E = new Map(),
    f = new Set(),
    A = new Set(),
    h = new Set(),
    I = new Set(),
    p = !1,
    m = null,
    g = 0,
    T = new Map(),
    S = new Map();
function N(e, t) {
    return null != t && t < (T.get(e) ?? 0);
}
function C(e, t) {
    return null != t && t < (S.get(e) ?? 0);
}
let O = 0,
    R = !1,
    y = null,
    L = !1,
    b = null,
    D = new Set(),
    v = new Map(),
    P = "unattempted";
function M(e) {
    return l(e) || h.has(e.id);
}
class U extends i.Ay.Store {
    initialize() {
        this.waitFor(a.default);
    }
    getOwnedProjects() {
        return Array.from(d.values()).filter(l);
    }
    getRailProjects() {
        return Array.from(d.values()).filter(M);
    }
    isRailProject(e) {
        return M(e);
    }
    getUnloadedParticipatingProjectIds() {
        return Array.from(h).filter((e) => !d.has(e));
    }
    isProjectRunning(e) {
        return I.has(e);
    }
    hasFetchedOwnedProjects() {
        return R;
    }
    isReconnectListPending() {
        return p;
    }
    getSessionGeneration() {
        return O;
    }
    getSavesCompleted() {
        return g;
    }
    getMissingProjectsCheckedUserId() {
        return m;
    }
    getMaxProjects() {
        return y;
    }
    hasFetchedProjectLimit() {
        return L;
    }
    getProject(e) {
        return d.get(e) ?? null;
    }
    findProjectByApplicationId(e) {
        for (let t of d.values()) if (t.application_id === e || t.preview_application_id === e) return t;
        return null;
    }
    getSharedProjects(e) {
        let t = [];
        for (let n of d.values()) !l(n) && n.guild_id === e && o(n) && t.push(n);
        return t;
    }
    getSharedWithMeProjects() {
        return Array.from(d.values()).filter((e) => !l(e) && o(e));
    }
    getIntegrationStatus(e) {
        return u.get(e) ?? null;
    }
    isCreatedProjectPendingList(e) {
        return A.has(e);
    }
    isProjectDeleting(e) {
        return f.has(e);
    }
    getSelectedProjectId(e) {
        return c.get(e) ?? null;
    }
    getGlobalSelectedProjectId() {
        return _;
    }
    getProjectLoadStatus(e) {
        return E.get(e) ?? null;
    }
    getProjectsFetchState() {
        return b;
    }
    hasFetchedGuildProjects(e) {
        return D.has(e);
    }
    getGuildProjectsFetchState(e) {
        return v.get(e) ?? "unattempted";
    }
    getOwnedProjectsFetchState() {
        return P;
    }
    isConjureProjectApplication(e) {
        return null != e && null != this.findProjectByApplicationId(e);
    }
}
function w(e, t) {
    if (null == t) return e;
    let n = Date.parse(t);
    if (Number.isNaN(n)) return e;
    let i = null != e.updated_at ? Date.parse(e.updated_at) : 0 / 0;
    return !Number.isNaN(i) && n <= i ? e : { ...e, updated_at: t };
}
let G = new U(r.h, {
    LOGOUT: function () {
        if (
            (O++,
            0 === d.size &&
                0 === u.size &&
                0 === c.size &&
                null == _ &&
                0 === E.size &&
                0 === f.size &&
                0 === h.size &&
                0 === I.size &&
                !p &&
                null == m &&
                0 === D.size &&
                null == b &&
                null == y &&
                !L &&
                0 === T.size &&
                0 === S.size)
        )
            return !1;
        (d.clear(),
            u.clear(),
            c.clear(),
            (_ = null),
            E.clear(),
            f.clear(),
            A.clear(),
            h.clear(),
            I.clear(),
            (p = !1),
            (m = null),
            D.clear(),
            v.clear(),
            (b = null),
            (R = !1),
            (P = "unattempted"),
            (y = null),
            (L = !1),
            T.clear(),
            S.clear());
    },
    CONJURE_PROJECTS_FETCH_START: function (e) {
        let { guildId: t } = e;
        null != t ? v.set(t, "loading") : ((P = "loading"), (p = !1), (b = { type: "loading" }));
    },
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let { projects: t, guildId: n, savesCompletedAtRequest: i } = e,
            r = new Set(t.map((e) => e.id));
        for (let [e, t] of d)
            !(r.has(e) || A.has(e)) && (l(t) || (null != n && t.guild_id === n)) && (d.delete(e), I.delete(e));
        for (let e of t) {
            if (C(e.id, i)) continue;
            let t = d.get(e.id);
            ((null != t && N(e.id, i)) || d.set(e.id, w(e, t?.updated_at)), A.delete(e.id));
        }
        for (let e of ((function (e) {
            for (let t of e) !0 === t.running ? I.add(t.id) : I.delete(t.id);
        })(t),
        u.keys()))
            d.has(e) || u.delete(e);
        for (let [e, t] of c) d.has(t) || c.delete(e);
        if (null != n) {
            (D.add(n), v.set(n, "success"));
            return;
        }
        ((R = !0), (P = "success"), (b = { type: "success", fetchedAt: Date.now() }));
    },
    CONJURE_PROJECTS_FETCH_FAIL: function (e) {
        let { guildId: t } = e;
        null != t ? v.set(t, "error") : ((P = "error"), (b = { type: "error", fetchedAt: Date.now() }));
    },
    CONJURE_PARTICIPATING_PROJECTS_MARK: function (e) {
        let { projectIds: t } = e,
            n = !1;
        for (let e of t) {
            let t = d.get(e);
            null == t || l(t) || h.has(e) || (h.add(e), (n = !0));
        }
        return n;
    },
    CONJURE_MISSING_PROJECTS_CHECK_START: function (e) {
        let { userId: t } = e;
        if (m === t) return !1;
        m = t;
    },
    CONJURE_PROJECT_UPDATE: function (e) {
        let { projectId: t, running: n, project: i, removed: r, updatedAt: a } = e;
        if (r) return !1;
        let s = !1;
        if (null != i) {
            let e = d.get(i.id);
            (d.set(i.id, w(i, e?.updated_at)), (s = !0));
        } else {
            let e = d.get(t);
            if (null != e) {
                let n = w(e, a);
                n !== e && (d.set(t, n), (s = !0));
            }
        }
        if (!s && h.has(t) && I.has(t) === n) return !1;
        (h.add(t), n ? I.add(t) : I.delete(t));
    },
    CONJURE_TURN_SETTLED: function (e) {
        let { projectId: t, updatedAt: n } = e,
            i = !1;
        h.has(t) || (h.add(t), (i = !0));
        let r = d.get(t);
        if (null != r) {
            let e = w(r, n);
            e !== r && (d.set(t, e), (i = !0));
        }
        return i;
    },
    CONNECTION_OPEN: function () {
        if (0 === I.size) return !1;
        (I.clear(), R && (p = !0));
    },
    CONJURE_PROJECT_LIMIT_FETCH_SETTLE: function (e) {
        let { maxProjects: t } = e;
        ((y = t), (L = !0));
    },
    CONJURE_PROJECT_CREATE_SUCCESS: function (e) {
        let { project: t } = e;
        (S.delete(t.id), d.set(t.id, t), A.add(t.id));
    },
    CONJURE_PROJECT_UPDATE_SUCCESS: function (e) {
        let { project: t, saved: n, savesCompletedAtRequest: i } = e;
        if (C(t.id, i) || N(t.id, i)) return !1;
        let r = d.get(t.id);
        (d.set(t.id, w(t, r?.updated_at)), !0 === n && T.set(t.id, ++g));
    },
    CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function (e) {
        let { projectId: t, integrationStatus: n } = e;
        u.set(t, n);
    },
    CONJURE_PROJECT_DELETE_START: function (e) {
        let { projectId: t } = e;
        f.add(t);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t, forgotten: n } = e;
        for (let [e, i] of (!0 !== n && S.set(t, ++g), f.delete(t), d.delete(t), A.delete(t), u.delete(t), c))
            i === t && c.delete(e);
        (_ === t && (_ = null), E.delete(t), h.delete(t), I.delete(t));
    },
    CONJURE_PROJECT_DELETE_FAIL: function (e) {
        let { projectId: t } = e;
        return f.delete(t);
    },
    CONJURE_PROJECT_ACCESS_REFUSED: function (e) {
        let { projectId: t } = e,
            n = d.get(t);
        if (null == n || l(n)) return !1;
        (d.delete(t), I.delete(t), u.delete(t));
    },
    CONJURE_PROJECT_SELECT: function (e) {
        let { guildId: t, projectId: n } = e;
        if ((c.get(t) ?? null) === n) return !1;
        null == n ? c.delete(t) : c.set(t, n);
    },
    CONJURE_PROJECT_GLOBAL_SELECT: function (e) {
        let { projectId: t } = e;
        if (_ === t) return !1;
        _ = t;
    },
    CONJURE_PROJECT_GLOBAL_CLEAR: function (e) {
        let { projectId: t } = e;
        if (_ !== t) return !1;
        _ = null;
    },
    CONJURE_PROJECT_LOAD_STATUS: function (e) {
        let { projectId: t, status: n } = e;
        if ((E.get(t) ?? null) === n) return !1;
        null == n ? E.delete(t) : E.set(t, n);
    },
});
n.d(
    t,
    {},
    {
        Ay: G,
        H_: function (e) {
            return !(0, s.Um)(e) && (l(e) || o(e) || (0, s.XE)(e));
        },
        PV: l,
        jf: function (e) {
            return l(e) || o(e);
        },
    },
);
