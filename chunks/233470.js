(n.d(t, {
    Ni: () => B,
    A5: () => eh,
    rj: () => eD,
    gA: () => ef,
    iR: () => eA,
    gg: () => Y,
    xx: () => eC,
    K: () => eO,
    l5: () => eN,
    $N: () => ep,
    b8: () => ea,
    U1: () => ed,
    r: () => eL,
    qQ: () => eb,
    GG: () => en,
    su: () => et,
    a3: () => K,
    EY: () => H,
    listMyProjects: () => V,
    tF: () => ei,
    kY: () => eR,
    tf: () => el,
    hy: () => j,
    GO: () => eP,
    _b: () => eg,
    xo: () => eS,
    dm: () => eM,
    CG: () => eo,
    tp: () => ev,
    CW: () => eT,
}),
    n(938796),
    n(321073),
    n(134528),
    n(947204));
var i = n(158390),
    r = n(136722),
    a = n(51906),
    s = n(620632),
    l = n(611599),
    o = n(499979),
    d = n(73153),
    u = n(803306),
    c = n(382483),
    _ = n(385113),
    E = n(627363),
    f = n(201718),
    A = n(71393),
    h = n(217366),
    I = n(287809),
    p = n(404373),
    m = n(382541),
    g = n(975189),
    T = n(639519),
    S = n(598750),
    N = n(869018),
    C = n(457827);
n(11678);
var O = n(754027);
let R = new Map(),
    y = new Set();
var L = n(880084),
    b = n(827813),
    D = n(331779),
    v = n(369851),
    P = n(153207),
    M = n(260498),
    U = n(951178),
    w = n(426035),
    G = n(652215),
    x = n(790782);
let k = new l.Vy("ConjureActionCreators");
function F(e, t, n) {
    d.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function B(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = M.Ay.getProject(e),
        l =
            null == s
                ? n
                : {
                      ...n,
                      name: s.name,
                      flags: s.flags,
                      collaborator_role_ids: s.collaborator_role_ids,
                      install_scope: s.install_scope,
                      guild_id: s.guild_id,
                  };
    d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: l });
    let o = eu.get(e);
    (null != o && (o.applied = ec(e)), ey(s, l));
    let u = M.Ay.getIntegrationStatus(e) ?? P.A.getIntegrationStatus(e);
    F(
        e,
        {
            ...u,
            owner_authorization_revoked: u?.owner_authorization_revoked ?? !1,
            test_app_authorization_missing: u?.test_app_authorization_missing ?? !1,
            preview_ready: !0,
            has_activity: i,
            integration_installed: r,
            bot_permissions_changed: a,
        },
        !0,
    );
}
async function V() {
    if ("loading" === M.Ay.getOwnedProjectsFetchState()) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = M.Ay.getSavesCompleted();
    try {
        let { body: t } = await s.Bo.get({ url: G.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (d.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            W(t.map((e) => e.id)),
            (async function () {
                let e = Y(),
                    { userId: t } = e;
                if (null != t && M.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (d.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    h.Ay.getResourceIds(x.P.CONJURING_PROJECT))) {
                        if (null != M.Ay.getProject(n)) continue;
                        if (!(0, p.tz)(n)) {
                            $(n);
                            continue;
                        }
                        if ((await (0, o.yy)(5e3 * Math.random()), !K(e))) return;
                        if (null != M.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await ed(n, void 0, e);
                        } catch (e) {
                            t = (0, T.$k)(e);
                        }
                        if (!K(e)) return;
                        null == t ? W([n]) : (403 === t || 404 === t) && $(n);
                    }
            })());
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    M.Ay.isReconnectListPending() && V();
}
async function H(e) {
    if ("loading" === M.Ay.getGuildProjectsFetchState(e)) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = M.Ay.getSavesCompleted();
    try {
        let { body: n } = await s.Bo.get({ url: G.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            W(n.map((e) => e.id)));
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function j() {
    M.Ay.isReconnectListPending() && "loading" !== M.Ay.getOwnedProjectsFetchState() && V();
}
function W(e) {
    let t = new Set(h.Ay.getResourceIds(x.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && d.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function Y() {
    return { userId: I.default.getCurrentUser()?.id ?? null, generation: M.Ay.getSessionGeneration() };
}
function K(e) {
    return e.generation === M.Ay.getSessionGeneration() && e.userId === (I.default.getCurrentUser()?.id ?? null);
}
function $(e) {
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e, forgotten: !0 });
}
let z = new i.A(3e4, 3e5),
    X = null,
    q = new Set(),
    Q = new Set(),
    J = new Set(),
    Z = !1,
    ee = null;
function et(e) {
    return Q.has(e) && null == M.Ay.getProject(e);
}
function en(e) {
    return q.has(e) && ee !== e;
}
function ei(e) {
    for (let t of ((null != X && K(X)) || ((X = Y()), q.clear(), Q.clear(), J.clear(), z.cancel()), e))
        (q.has(t) && !Q.has(t) && ee !== t && null == M.Ay.getProject(t) && q.delete(t), q.has(t) || J.add(t));
    Z ||
        z.pending ||
        (async function e() {
            Z = !0;
            let t = [];
            for (let e of J)
                (J.delete(e),
                    !q.has(e) &&
                        (q.add(e),
                        null == M.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = Y();
                                ee = e;
                                try {
                                    (await ed(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, T.$k)(e);
                                }
                                return (
                                    (ee = null),
                                    200 !== t &&
                                        !!K(n) &&
                                        (403 === t || 404 === t
                                            ? (Q.add(e), $(e), 404 === t && b.A.isPinned(e) && (0, D.Y4)(e), !1)
                                            : (q.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((Z = !1), 0 === t.length)
                ? z.succeed()
                : z.fail(() => {
                      for (let e of t) J.add(e);
                      Z || e();
                  });
        })();
}
let er = null;
function ea() {
    let e = I.default.getCurrentUser()?.id ?? null;
    if (null == e || M.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (er?.userId === e) return er.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await s.Bo.get({ url: G.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (er?.userId === e && (er = null),
            I.default.getCurrentUser()?.id === e &&
                d.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((er = { userId: e, settled: t }), t);
}
let es = new Map();
function el(e) {
    null == (0, g.KY)(e) && (0, m.Et)(e);
    let t = Y(),
        n = ed(e, void 0, t);
    (n.catch(() => void 0), es.set(e, { read: n, at: Date.now(), session: t }), (0, N.V)(e));
}
function eo(e) {
    let t = es.get(e);
    return (es.delete(e), null != t && K(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function ed(e, t, n, i) {
    let r = ec(e),
        a = M.Ay.getSavesCompleted(),
        l = await s.Bo.get({
            url: G.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || K(n)) && t?.aborted !== !0 && e_(e, l.body, r, { savesCompletedAtRequest: a }), l);
}
let eu = new Map();
function ec(e) {
    let t = eu.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), eu.set(e, t), t.started);
}
function e_(e, t, n, i) {
    let r = eu.get(e);
    if (null == r || n < r.applied) return;
    r.applied = n;
    let a = M.Ay.getProject(e);
    (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        ey(a, "saved" in i ? t.project : M.Ay.getProject(e)),
        F(e, {
            bot_permissions_changed: t.bot_permissions_changed,
            integration_installed: t.integration_installed,
            preview_ready: t.preview_ready,
            has_activity: t.has_activity,
            owner_authorization_revoked: t.owner_authorization_revoked,
            test_app_authorization_missing: !0 === t.test_app_authorization_missing,
            preview_app_channels: t.preview_app_channels,
            approvable_bot_permissions: t.approvable_bot_permissions,
            pending_bot_permissions: t.pending_bot_permissions,
            approved_bot_permissions: t.approved_bot_permissions,
            removed_bot_permissions: t.removed_bot_permissions,
            cover_image: t.cover_image,
            preview_cover_image: t.preview_cover_image,
        }));
}
function eE(e, t) {
    e_(e, t, ec(e), { saved: !0 });
}
async function ef(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await eI(e);
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function eA(e) {
    let t = await eI(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eh(e, t) {
    (d.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        F(e, {
            preview_ready: !0,
            has_activity: t.has_activity,
            preview_app_channels: t.preview_app_channels,
            integration_installed: !1,
            bot_permissions_changed: !1,
            owner_authorization_revoked: !1,
        }),
        d.h.dispatch({
            type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
            projectId: e,
            publishState: "not_live",
            surface: t.has_activity ? "activity" : null,
            previewAppChannels: t.preview_app_channels,
        }));
}
async function eI(e) {
    try {
        let { body: t } = await s.Bo.post({
            url: G.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? U.Zh.GUILD_COLLABORATION | U.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, m.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new T.DS((0, T.hj)(e), (0, T.$k)(e));
    }
}
async function ep(e) {
    let { bot: t } = await (0, E.TA)(e);
    null != t && d.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function em(e) {
    if (null == _.A.getConfig(e)) return;
    let t = I.default.getCurrentUser()?.id;
    await Promise.allSettled([
        (0, c.un)(e, { force: !0 }),
        ...(null != t ? [f.A.fetchUserApplicationIdentitiesWithProfiles(t)] : []),
    ]);
}
async function eg(e) {
    let t = M.Ay.getProject(e)?.preview_application_id;
    null != t && (await Promise.all([ep(t), em(t)]));
}
async function eT(e, t) {
    let n = M.Ay.getProject(e),
        i = await (async function (e, t) {
            let n = await s.Bo.patch({ url: G.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = null != t.flags && (0, U.XE)(i.body) && (null == n || !(0, U.XE)(n));
    i.ok && (r || !0 === t.share_links_enabled) && (0, v.g)(e);
    let l = i.body.preview_application_id;
    return (
        ey(n, i.body),
        null != l &&
            (null != t.name || "icon" in t || null != t.description || "cover_image" in t) &&
            (ep(l).catch(() => {}), (null != t.name || "icon" in t) && (0, a.yO)(em(l))),
        "cover_image" in t && ((0, a.yO)(ed(e, void 0, Y())), (0, a.yO)((0, S.A)(e, null === t.cover_image))),
        i
    );
}
async function eS(e, t) {
    await eT(e, { guild_id: t, preview_guild_id: t });
    let n = eu.get(e);
    (null != n && (n.applied = ec(e)), eP(e));
}
async function eN(e) {
    try {
        let { body: t } = await s.Bo.get({ url: G.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eC(e) {
    let t;
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await s.Bo.del({ url: G.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = eu.get(e);
    return (
        null != n && (n.applied = ec(e)),
        d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, L.i3)(e),
        t
    );
}
function eO(e, t) {
    eC(e).then(() => void 0, t);
}
async function eR(e) {
    let { body: t } = await s.Bo.del({ url: `${G.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    eE(e, t);
}
function ey(e, t) {
    if (null == e || null == t) return;
    let n = e.preview_application_id;
    if (null == n) return;
    let i = e.preview_guild_id ?? e.guild_id,
        r = t.preview_guild_id ?? t.guild_id;
    (n !== t.preview_application_id || i !== r) &&
        (function (e) {
            let t;
            for (let n of (null != (t = R.get(e)) && (clearTimeout(t), R.delete(e)), y.delete(e), (0, O.Mm)(e)))
                (0, C.r)(n.id);
        })(n);
}
async function eL(e) {
    let { body: t } = await s.Bo.put({ url: `${G.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    eE(e, t);
}
async function eb(e) {
    let { body: t } = await s.Bo.put({ url: `${G.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    eE(e, t);
}
function eD(e, t) {
    let n = M.Ay.getProject(e),
        i = n?.guild_id == null ? null : A.A.getGuild(n.guild_id);
    if (null == n || null == i) return ev(e, { allow: t });
    let r = (0, w.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : ev(e, { allow: r });
}
async function ev(e, t) {
    let n = r.iu(M.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = r.iu(t.allow ?? "0"),
        a = r.iu(t.deny ?? "0");
    await s.Bo.patch({
        url: G.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: r.TF(r.WQ(n, i), a).toString() },
        rejectWithError: !0,
    });
    let l = eu.get(e);
    (null != l && (l.applied = ec(e)), (0, L.z)(e, t));
    let { body: o } = await ed(e);
    return o;
}
function eP(e) {
    let t = M.Ay.getProject(e);
    null != t &&
        (ed(e).catch((t) => k.warn("project refresh failed", { projectId: e, err: t })),
        (0, u.eO)((0, w.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            k.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eM(e, t) {
    d.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
