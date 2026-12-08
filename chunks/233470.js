(n.d(t, {
    Ni: () => w,
    A5: () => eu,
    rj: () => eS,
    gA: () => ed,
    iR: () => ec,
    gg: () => B,
    xx: () => ep,
    K: () => em,
    l5: () => eI,
    $N: () => eE,
    b8: () => ee,
    U1: () => er,
    qQ: () => eT,
    GG: () => Q,
    su: () => q,
    a3: () => V,
    EY: () => x,
    listMyProjects: () => G,
    tF: () => J,
    kY: () => eg,
    tf: () => en,
    hy: () => k,
    GO: () => eC,
    _b: () => eA,
    xo: () => eh,
    dm: () => eO,
    CG: () => ei,
    tp: () => eN,
    CW: () => ef,
}),
    n(938796),
    n(321073),
    n(134528),
    n(947204));
var i = n(158390),
    r = n(991690),
    a = n(136722),
    s = n(620632),
    l = n(611599),
    o = n(499979),
    d = n(73153),
    c = n(803306),
    u = n(730602),
    _ = n(627363),
    E = n(71393),
    A = n(217366),
    f = n(287809),
    h = n(404373),
    I = n(382541),
    p = n(975189),
    m = n(639519),
    g = n(754027),
    T = n(869018),
    S = n(326843),
    N = n(457827),
    C = n(964404);
function O(e) {
    for (let t of (0, g.Mm)(e)) (0, S.A)(t, C.Ay) || (0, N.r)(t.id);
}
var R = n(880084),
    L = n(153207),
    y = n(260498),
    b = n(951178),
    D = n(426035),
    v = n(652215),
    P = n(790782);
let M = new l.Vy("ConjureActionCreators");
function U(e, t, n) {
    d.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function w(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = y.Ay.getProject(e);
    d.h.dispatch({
        type: "CONJURE_PROJECT_UPDATE_SUCCESS",
        project:
            null == s
                ? n
                : {
                      ...n,
                      name: s.name,
                      flags: s.flags,
                      collaborator_role_ids: s.collaborator_role_ids,
                      install_scope: s.install_scope,
                      guild_id: s.guild_id,
                  },
    });
    let l = y.Ay.getIntegrationStatus(e) ?? L.A.getIntegrationStatus(e);
    U(
        e,
        {
            owner_authorization_revoked: l?.owner_authorization_revoked ?? !1,
            test_app_authorization_missing: l?.test_app_authorization_missing ?? !1,
            ...(l?.preview_app_channels != null ? { preview_app_channels: l.preview_app_channels } : {}),
            ...(l?.approvable_bot_permissions != null
                ? { approvable_bot_permissions: l.approvable_bot_permissions }
                : {}),
            ...(l?.pending_bot_permissions != null ? { pending_bot_permissions: l.pending_bot_permissions } : {}),
            ...(l?.approved_bot_permissions != null ? { approved_bot_permissions: l.approved_bot_permissions } : {}),
            preview_ready: !0,
            has_activity: i,
            integration_installed: r,
            bot_permissions_changed: a,
        },
        !0,
    );
}
async function G() {
    if ("loading" === y.Ay.getOwnedProjectsFetchState()) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = y.Ay.getSavesCompleted();
    try {
        let { body: t } = await s.Bo.get({ url: v.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (d.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            F(t.map((e) => e.id)),
            (async function () {
                let e = B(),
                    { userId: t } = e;
                if (null != t && y.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (d.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    A.Ay.getResourceIds(P.P.CONJURING_PROJECT))) {
                        if (null != y.Ay.getProject(n)) continue;
                        if (!(0, h.tz)(n)) {
                            H(n);
                            continue;
                        }
                        if ((await (0, o.yy)(5e3 * Math.random()), !V(e))) return;
                        if (null != y.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await er(n, void 0, e);
                        } catch (e) {
                            t = (0, m.$k)(e);
                        }
                        if (!V(e)) return;
                        null == t ? F([n]) : (403 === t || 404 === t) && H(n);
                    }
            })());
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    y.Ay.isReconnectListPending() && G();
}
async function x(e) {
    if ("loading" === y.Ay.getGuildProjectsFetchState(e)) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = y.Ay.getSavesCompleted();
    try {
        let { body: n } = await s.Bo.get({ url: v.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            F(n.map((e) => e.id)));
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function k() {
    y.Ay.isReconnectListPending() && "loading" !== y.Ay.getOwnedProjectsFetchState() && G();
}
function F(e) {
    let t = new Set(A.Ay.getResourceIds(P.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && d.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function B() {
    return { userId: f.default.getCurrentUser()?.id ?? null, generation: y.Ay.getSessionGeneration() };
}
function V(e) {
    return e.generation === y.Ay.getSessionGeneration() && e.userId === (f.default.getCurrentUser()?.id ?? null);
}
function H(e) {
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let j = new i.A(3e4, 3e5),
    W = null,
    Y = new Set(),
    K = new Set(),
    $ = new Set(),
    z = !1,
    X = null;
function q(e) {
    return K.has(e) && null == y.Ay.getProject(e);
}
function Q(e) {
    return Y.has(e) && X !== e;
}
function J(e) {
    for (let t of ((null != W && V(W)) || ((W = B()), Y.clear(), K.clear(), $.clear(), j.cancel()), e))
        (Y.has(t) && !K.has(t) && X !== t && null == y.Ay.getProject(t) && Y.delete(t), Y.has(t) || $.add(t));
    z ||
        j.pending ||
        (async function e() {
            z = !0;
            let t = [];
            for (let e of $)
                ($.delete(e),
                    !Y.has(e) &&
                        (Y.add(e),
                        null == y.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = B();
                                X = e;
                                try {
                                    (await er(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, m.$k)(e);
                                }
                                return (
                                    (X = null),
                                    200 !== t &&
                                        !!V(n) &&
                                        (403 === t || 404 === t ? (K.add(e), H(e), !1) : (Y.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((z = !1), 0 === t.length)
                ? j.succeed()
                : j.fail(() => {
                      for (let e of t) $.add(e);
                      z || e();
                  });
        })();
}
let Z = null;
function ee() {
    let e = f.default.getCurrentUser()?.id ?? null;
    if (null == e || y.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (Z?.userId === e) return Z.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await s.Bo.get({ url: v.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (Z?.userId === e && (Z = null),
            f.default.getCurrentUser()?.id === e &&
                d.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((Z = { userId: e, settled: t }), t);
}
let et = new Map();
function en(e) {
    null == (0, p.KY)(e) && (0, I.Et)(e);
    let t = B(),
        n = er(e, void 0, t);
    (n.catch(() => void 0), et.set(e, { read: n, at: Date.now(), session: t }), (0, T.V)(e));
}
function ei(e) {
    let t = et.get(e);
    return (et.delete(e), null != t && V(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function er(e, t, n, i) {
    let r = es(e),
        a = y.Ay.getSavesCompleted(),
        l = await s.Bo.get({
            url: v.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || V(n)) && t?.aborted !== !0 && el(e, l.body, r, { savesCompletedAtRequest: a }), l);
}
let ea = new Map();
function es(e) {
    let t = ea.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), ea.set(e, t), t.started);
}
function el(e, t, n, i) {
    let r = ea.get(e);
    null == r ||
        n < r.applied ||
        ((r.applied = n),
        d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        U(e, {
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
        }));
}
function eo(e, t) {
    el(e, t, es(e), { saved: !0 });
}
async function ed(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await e_(e);
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function ec(e) {
    let t = await e_(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eu(e, t) {
    (d.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, u.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        U(e, {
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
async function e_(e) {
    try {
        let { body: t } = await s.Bo.post({
            url: v.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? b.Zh.GUILD_COLLABORATION | b.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, I.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new m.DS((0, m.hj)(e), (0, m.$k)(e));
    }
}
async function eE(e) {
    let { bot: t } = await (0, _.TA)(e);
    null != t && d.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function eA(e) {
    let t = y.Ay.getProject(e)?.preview_application_id;
    null != t && (await eE(t));
}
async function ef(e, t) {
    let n = y.Ay.getProject(e)?.preview_application_id,
        i = await (async function (e, t) {
            let n = await s.Bo.patch({ url: v.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = i.body.preview_application_id;
    return (
        null != n && n !== r && O(n),
        null != r &&
            (null != t.name || null != t.icon || null != t.description || "cover_image" in t) &&
            eE(r).catch(() => {}),
        i
    );
}
async function eh(e, t) {
    await ef(e, { guild_id: t, preview_guild_id: t });
    let n = ea.get(e);
    (null != n && (n.applied = es(e)), eC(e));
}
async function eI(e) {
    try {
        let { body: t } = await s.Bo.get({ url: v.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function ep(e) {
    let t;
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await s.Bo.del({ url: v.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    return (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }), (0, R.i3)(e), t);
}
function em(e, t) {
    ep(e).then(() => void 0, t);
}
async function eg(e) {
    let t = y.Ay.getProject(e)?.preview_application_id,
        { body: n } = await s.Bo.del({ url: `${v.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    (eo(e, n), null != t && t !== n.project.preview_application_id && O(t));
}
async function eT(e) {
    let { body: t } = await s.Bo.put({ url: `${v.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    eo(e, t);
}
function eS(e, t) {
    let n = y.Ay.getProject(e),
        i = n?.guild_id == null ? null : E.A.getGuild(n.guild_id);
    if (null == n || null == i) return eN(e, { allow: t });
    let r = (0, D.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eN(e, { allow: r });
}
async function eN(e, t) {
    let n = a.iu(y.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = a.iu(t.allow ?? "0"),
        r = a.iu(t.deny ?? "0");
    await s.Bo.patch({
        url: v.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: a.TF(a.WQ(n, i), r).toString() },
        rejectWithError: !0,
    });
    let l = ea.get(e);
    (null != l && (l.applied = es(e)), (0, R.z)(e, t));
    let { body: o } = await er(e);
    return o;
}
function eC(e) {
    let t = y.Ay.getProject(e);
    null != t &&
        (er(e).catch((t) => M.warn("project refresh failed", { projectId: e, err: t })),
        (0, c.eO)((0, D.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            M.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eO(e, t) {
    d.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
