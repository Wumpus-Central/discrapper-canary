(n.d(t, {
    Ni: () => G,
    A5: () => e_,
    rj: () => eC,
    gA: () => ec,
    iR: () => eu,
    gg: () => V,
    xx: () => em,
    K: () => eg,
    l5: () => ep,
    $N: () => eA,
    b8: () => et,
    U1: () => ea,
    r: () => eS,
    qQ: () => eN,
    GG: () => J,
    su: () => Q,
    a3: () => H,
    EY: () => k,
    listMyProjects: () => x,
    tF: () => Z,
    kY: () => eT,
    tf: () => ei,
    hy: () => F,
    GO: () => eR,
    _b: () => ef,
    xo: () => eI,
    dm: () => ey,
    CG: () => er,
    tp: () => eO,
    CW: () => eh,
}),
    n(938796),
    n(321073),
    n(134528),
    n(947204));
var i = n(158390),
    r = n(991690),
    a = n(136722),
    s = n(51906),
    l = n(620632),
    o = n(611599),
    d = n(499979),
    c = n(73153),
    u = n(803306),
    _ = n(730602),
    E = n(627363),
    A = n(71393),
    f = n(217366),
    h = n(287809),
    I = n(404373),
    p = n(382541),
    m = n(975189),
    g = n(639519),
    T = n(754027),
    S = n(869018),
    N = n(326843),
    C = n(457827),
    O = n(964404);
function R(e) {
    for (let t of (0, T.Mm)(e)) (0, N.A)(t, O.Ay) || (0, C.r)(t.id);
}
var y = n(880084),
    L = n(153207),
    b = n(260498),
    D = n(951178),
    v = n(426035),
    P = n(652215),
    M = n(790782);
let U = new o.Vy("ConjureActionCreators");
function w(e, t, n) {
    c.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function G(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = b.Ay.getProject(e);
    c.h.dispatch({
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
    let l = b.Ay.getIntegrationStatus(e) ?? L.A.getIntegrationStatus(e);
    w(
        e,
        {
            ...l,
            owner_authorization_revoked: l?.owner_authorization_revoked ?? !1,
            test_app_authorization_missing: l?.test_app_authorization_missing ?? !1,
            preview_ready: !0,
            has_activity: i,
            integration_installed: r,
            bot_permissions_changed: a,
        },
        !0,
    );
}
async function x() {
    if ("loading" === b.Ay.getOwnedProjectsFetchState()) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = b.Ay.getSavesCompleted();
    try {
        let { body: t } = await l.Bo.get({ url: P.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (c.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            B(t.map((e) => e.id)),
            (async function () {
                let e = V(),
                    { userId: t } = e;
                if (null != t && b.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (c.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    f.Ay.getResourceIds(M.P.CONJURING_PROJECT))) {
                        if (null != b.Ay.getProject(n)) continue;
                        if (!(0, I.tz)(n)) {
                            j(n);
                            continue;
                        }
                        if ((await (0, d.yy)(5e3 * Math.random()), !H(e))) return;
                        if (null != b.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await ea(n, void 0, e);
                        } catch (e) {
                            t = (0, g.$k)(e);
                        }
                        if (!H(e)) return;
                        null == t ? B([n]) : (403 === t || 404 === t) && j(n);
                    }
            })());
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    b.Ay.isReconnectListPending() && x();
}
async function k(e) {
    if ("loading" === b.Ay.getGuildProjectsFetchState(e)) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = b.Ay.getSavesCompleted();
    try {
        let { body: n } = await l.Bo.get({ url: P.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            B(n.map((e) => e.id)));
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function F() {
    b.Ay.isReconnectListPending() && "loading" !== b.Ay.getOwnedProjectsFetchState() && x();
}
function B(e) {
    let t = new Set(f.Ay.getResourceIds(M.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && c.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function V() {
    return { userId: h.default.getCurrentUser()?.id ?? null, generation: b.Ay.getSessionGeneration() };
}
function H(e) {
    return e.generation === b.Ay.getSessionGeneration() && e.userId === (h.default.getCurrentUser()?.id ?? null);
}
function j(e) {
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let W = new i.A(3e4, 3e5),
    Y = null,
    K = new Set(),
    $ = new Set(),
    z = new Set(),
    X = !1,
    q = null;
function Q(e) {
    return $.has(e) && null == b.Ay.getProject(e);
}
function J(e) {
    return K.has(e) && q !== e;
}
function Z(e) {
    for (let t of ((null != Y && H(Y)) || ((Y = V()), K.clear(), $.clear(), z.clear(), W.cancel()), e))
        (K.has(t) && !$.has(t) && q !== t && null == b.Ay.getProject(t) && K.delete(t), K.has(t) || z.add(t));
    X ||
        W.pending ||
        (async function e() {
            X = !0;
            let t = [];
            for (let e of z)
                (z.delete(e),
                    !K.has(e) &&
                        (K.add(e),
                        null == b.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = V();
                                q = e;
                                try {
                                    (await ea(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, g.$k)(e);
                                }
                                return (
                                    (q = null),
                                    200 !== t &&
                                        !!H(n) &&
                                        (403 === t || 404 === t ? ($.add(e), j(e), !1) : (K.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((X = !1), 0 === t.length)
                ? W.succeed()
                : W.fail(() => {
                      for (let e of t) z.add(e);
                      X || e();
                  });
        })();
}
let ee = null;
function et() {
    let e = h.default.getCurrentUser()?.id ?? null;
    if (null == e || b.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (ee?.userId === e) return ee.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await l.Bo.get({ url: P.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (ee?.userId === e && (ee = null),
            h.default.getCurrentUser()?.id === e &&
                c.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((ee = { userId: e, settled: t }), t);
}
let en = new Map();
function ei(e) {
    null == (0, m.KY)(e) && (0, p.Et)(e);
    let t = V(),
        n = ea(e, void 0, t);
    (n.catch(() => void 0), en.set(e, { read: n, at: Date.now(), session: t }), (0, S.V)(e));
}
function er(e) {
    let t = en.get(e);
    return (en.delete(e), null != t && H(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function ea(e, t, n, i) {
    let r = el(e),
        a = b.Ay.getSavesCompleted(),
        s = await l.Bo.get({
            url: P.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || H(n)) && t?.aborted !== !0 && eo(e, s.body, r, { savesCompletedAtRequest: a }), s);
}
let es = new Map();
function el(e) {
    let t = es.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), es.set(e, t), t.started);
}
function eo(e, t, n, i) {
    let r = es.get(e);
    null == r ||
        n < r.applied ||
        ((r.applied = n),
        c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        w(e, {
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
function ed(e, t) {
    eo(e, t, el(e), { saved: !0 });
}
async function ec(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await eE(e);
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function eu(e) {
    let t = await eE(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function e_(e, t) {
    (c.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, _.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        w(e, {
            preview_ready: !0,
            has_activity: t.has_activity,
            preview_app_channels: t.preview_app_channels,
            integration_installed: !1,
            bot_permissions_changed: !1,
            owner_authorization_revoked: !1,
        }),
        c.h.dispatch({
            type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
            projectId: e,
            publishState: "not_live",
            surface: t.has_activity ? "activity" : null,
            previewAppChannels: t.preview_app_channels,
        }));
}
async function eE(e) {
    try {
        let { body: t } = await l.Bo.post({
            url: P.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? D.Zh.GUILD_COLLABORATION | D.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, p.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new g.DS((0, g.hj)(e), (0, g.$k)(e));
    }
}
async function eA(e) {
    let { bot: t } = await (0, E.TA)(e);
    null != t && c.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function ef(e) {
    let t = b.Ay.getProject(e)?.preview_application_id;
    null != t && (await eA(t));
}
async function eh(e, t) {
    let n = b.Ay.getProject(e)?.preview_application_id,
        i = await (async function (e, t) {
            let n = await l.Bo.patch({ url: P.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = i.body.preview_application_id;
    return (
        null != n && n !== r && R(n),
        null != r &&
            (null != t.name || null != t.icon || null != t.description || "cover_image" in t) &&
            eA(r).catch(() => {}),
        "cover_image" in t && (0, s.yO)(ea(e, void 0, V())),
        i
    );
}
async function eI(e, t) {
    await eh(e, { guild_id: t, preview_guild_id: t });
    let n = es.get(e);
    (null != n && (n.applied = el(e)), eR(e));
}
async function ep(e) {
    try {
        let { body: t } = await l.Bo.get({ url: P.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function em(e) {
    let t;
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await l.Bo.del({ url: P.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = es.get(e);
    return (
        null != n && (n.applied = el(e)),
        c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, y.i3)(e),
        t
    );
}
function eg(e, t) {
    em(e).then(() => void 0, t);
}
async function eT(e) {
    let t = b.Ay.getProject(e)?.preview_application_id,
        { body: n } = await l.Bo.del({ url: `${P.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    (ed(e, n), null != t && t !== n.project.preview_application_id && R(t));
}
async function eS(e) {
    let { body: t } = await l.Bo.put({ url: `${P.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    ed(e, t);
}
async function eN(e) {
    let { body: t } = await l.Bo.put({ url: `${P.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    ed(e, t);
}
function eC(e, t) {
    let n = b.Ay.getProject(e),
        i = n?.guild_id == null ? null : A.A.getGuild(n.guild_id);
    if (null == n || null == i) return eO(e, { allow: t });
    let r = (0, v.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eO(e, { allow: r });
}
async function eO(e, t) {
    let n = a.iu(b.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = a.iu(t.allow ?? "0"),
        r = a.iu(t.deny ?? "0");
    await l.Bo.patch({
        url: P.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: a.TF(a.WQ(n, i), r).toString() },
        rejectWithError: !0,
    });
    let s = es.get(e);
    (null != s && (s.applied = el(e)), (0, y.z)(e, t));
    let { body: o } = await ea(e);
    return o;
}
function eR(e) {
    let t = b.Ay.getProject(e);
    null != t &&
        (ea(e).catch((t) => U.warn("project refresh failed", { projectId: e, err: t })),
        (0, u.eO)((0, v.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            U.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function ey(e, t) {
    c.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
