(n.d(t, {
    Ni: () => k,
    A5: () => eA,
    rj: () => eL,
    gA: () => e_,
    iR: () => eE,
    gg: () => j,
    xx: () => eS,
    K: () => eN,
    l5: () => eT,
    $N: () => eh,
    b8: () => ei,
    U1: () => el,
    r: () => eR,
    qQ: () => ey,
    GG: () => ee,
    su: () => Z,
    a3: () => W,
    EY: () => B,
    listMyProjects: () => F,
    tF: () => et,
    kY: () => eC,
    tf: () => ea,
    hy: () => V,
    GO: () => eD,
    _b: () => ep,
    xo: () => eg,
    dm: () => ev,
    CG: () => es,
    tp: () => eb,
    CW: () => em,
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
    E = n(382483),
    A = n(385113),
    f = n(627363),
    h = n(201718),
    I = n(71393),
    p = n(217366),
    m = n(287809),
    g = n(404373),
    T = n(382541),
    S = n(975189),
    N = n(639519),
    C = n(754027),
    O = n(869018),
    R = n(326843),
    y = n(457827),
    L = n(964404),
    b = n(880084),
    D = n(153207),
    v = n(260498),
    P = n(951178),
    M = n(426035),
    U = n(652215),
    w = n(790782);
let G = new o.Vy("ConjureActionCreators");
function x(e, t, n) {
    c.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function k(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = v.Ay.getProject(e),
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
    c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: l });
    let o = eo.get(e);
    (null != o && (o.applied = ed(e)), eO(s, l));
    let d = v.Ay.getIntegrationStatus(e) ?? D.A.getIntegrationStatus(e);
    x(
        e,
        {
            ...d,
            owner_authorization_revoked: d?.owner_authorization_revoked ?? !1,
            test_app_authorization_missing: d?.test_app_authorization_missing ?? !1,
            preview_ready: !0,
            has_activity: i,
            integration_installed: r,
            bot_permissions_changed: a,
        },
        !0,
    );
}
async function F() {
    if ("loading" === v.Ay.getOwnedProjectsFetchState()) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = v.Ay.getSavesCompleted();
    try {
        let { body: t } = await l.Bo.get({ url: U.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (c.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            H(t.map((e) => e.id)),
            (async function () {
                let e = j(),
                    { userId: t } = e;
                if (null != t && v.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (c.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    p.Ay.getResourceIds(w.P.CONJURING_PROJECT))) {
                        if (null != v.Ay.getProject(n)) continue;
                        if (!(0, g.tz)(n)) {
                            Y(n);
                            continue;
                        }
                        if ((await (0, d.yy)(5e3 * Math.random()), !W(e))) return;
                        if (null != v.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await el(n, void 0, e);
                        } catch (e) {
                            t = (0, N.$k)(e);
                        }
                        if (!W(e)) return;
                        null == t ? H([n]) : (403 === t || 404 === t) && Y(n);
                    }
            })());
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    v.Ay.isReconnectListPending() && F();
}
async function B(e) {
    if ("loading" === v.Ay.getGuildProjectsFetchState(e)) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = v.Ay.getSavesCompleted();
    try {
        let { body: n } = await l.Bo.get({ url: U.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            H(n.map((e) => e.id)));
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function V() {
    v.Ay.isReconnectListPending() && "loading" !== v.Ay.getOwnedProjectsFetchState() && F();
}
function H(e) {
    let t = new Set(p.Ay.getResourceIds(w.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && c.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function j() {
    return { userId: m.default.getCurrentUser()?.id ?? null, generation: v.Ay.getSessionGeneration() };
}
function W(e) {
    return e.generation === v.Ay.getSessionGeneration() && e.userId === (m.default.getCurrentUser()?.id ?? null);
}
function Y(e) {
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let K = new i.A(3e4, 3e5),
    $ = null,
    z = new Set(),
    X = new Set(),
    q = new Set(),
    Q = !1,
    J = null;
function Z(e) {
    return X.has(e) && null == v.Ay.getProject(e);
}
function ee(e) {
    return z.has(e) && J !== e;
}
function et(e) {
    for (let t of ((null != $ && W($)) || (($ = j()), z.clear(), X.clear(), q.clear(), K.cancel()), e))
        (z.has(t) && !X.has(t) && J !== t && null == v.Ay.getProject(t) && z.delete(t), z.has(t) || q.add(t));
    Q ||
        K.pending ||
        (async function e() {
            Q = !0;
            let t = [];
            for (let e of q)
                (q.delete(e),
                    !z.has(e) &&
                        (z.add(e),
                        null == v.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = j();
                                J = e;
                                try {
                                    (await el(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, N.$k)(e);
                                }
                                return (
                                    (J = null),
                                    200 !== t &&
                                        !!W(n) &&
                                        (403 === t || 404 === t ? (X.add(e), Y(e), !1) : (z.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((Q = !1), 0 === t.length)
                ? K.succeed()
                : K.fail(() => {
                      for (let e of t) q.add(e);
                      Q || e();
                  });
        })();
}
let en = null;
function ei() {
    let e = m.default.getCurrentUser()?.id ?? null;
    if (null == e || v.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (en?.userId === e) return en.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await l.Bo.get({ url: U.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (en?.userId === e && (en = null),
            m.default.getCurrentUser()?.id === e &&
                c.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((en = { userId: e, settled: t }), t);
}
let er = new Map();
function ea(e) {
    null == (0, S.KY)(e) && (0, T.Et)(e);
    let t = j(),
        n = el(e, void 0, t);
    (n.catch(() => void 0), er.set(e, { read: n, at: Date.now(), session: t }), (0, O.V)(e));
}
function es(e) {
    let t = er.get(e);
    return (er.delete(e), null != t && W(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function el(e, t, n, i) {
    let r = ed(e),
        a = v.Ay.getSavesCompleted(),
        s = await l.Bo.get({
            url: U.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || W(n)) && t?.aborted !== !0 && ec(e, s.body, r, { savesCompletedAtRequest: a }), s);
}
let eo = new Map();
function ed(e) {
    let t = eo.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), eo.set(e, t), t.started);
}
function ec(e, t, n, i) {
    let r = eo.get(e);
    if (null == r || n < r.applied) return;
    r.applied = n;
    let a = v.Ay.getProject(e);
    (c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        eO(a, "saved" in i ? t.project : v.Ay.getProject(e)),
        x(e, {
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
function eu(e, t) {
    ec(e, t, ed(e), { saved: !0 });
}
async function e_(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await ef(e);
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function eE(e) {
    let t = await ef(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eA(e, t) {
    (c.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, _.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        x(e, {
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
async function ef(e) {
    try {
        let { body: t } = await l.Bo.post({
            url: U.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? P.Zh.GUILD_COLLABORATION | P.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, T.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new N.DS((0, N.hj)(e), (0, N.$k)(e));
    }
}
async function eh(e) {
    let { bot: t } = await (0, f.TA)(e);
    null != t && c.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function eI(e) {
    if (null == A.A.getConfig(e)) return;
    let t = m.default.getCurrentUser()?.id;
    await Promise.allSettled([
        (0, E.un)(e, { force: !0 }),
        ...(null != t ? [h.A.fetchUserApplicationIdentitiesWithProfiles(t)] : []),
    ]);
}
async function ep(e) {
    let t = v.Ay.getProject(e)?.preview_application_id;
    null != t && (await Promise.all([eh(t), eI(t)]));
}
async function em(e, t) {
    let n = v.Ay.getProject(e),
        i = await (async function (e, t) {
            let n = await l.Bo.patch({ url: U.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = i.body.preview_application_id;
    return (
        eO(n, i.body),
        null != r &&
            (null != t.name || null != t.icon || null != t.description || "cover_image" in t) &&
            (eh(r).catch(() => {}), (null != t.name || null != t.icon) && (0, s.yO)(eI(r))),
        "cover_image" in t && (0, s.yO)(el(e, void 0, j())),
        i
    );
}
async function eg(e, t) {
    await em(e, { guild_id: t, preview_guild_id: t });
    let n = eo.get(e);
    (null != n && (n.applied = ed(e)), eD(e));
}
async function eT(e) {
    try {
        let { body: t } = await l.Bo.get({ url: U.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eS(e) {
    let t;
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await l.Bo.del({ url: U.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = eo.get(e);
    return (
        null != n && (n.applied = ed(e)),
        c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, b.i3)(e),
        t
    );
}
function eN(e, t) {
    eS(e).then(() => void 0, t);
}
async function eC(e) {
    let { body: t } = await l.Bo.del({ url: `${U.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    eu(e, t);
}
function eO(e, t) {
    if (null == e || null == t) return;
    let n = e.preview_application_id;
    if (null == n) return;
    let i = e.preview_guild_id ?? e.guild_id,
        r = t.preview_guild_id ?? t.guild_id;
    (n !== t.preview_application_id || i !== r) &&
        (function (e) {
            for (let t of (0, C.Mm)(e)) (0, R.A)(t, L.Ay) || (0, y.r)(t.id);
        })(n);
}
async function eR(e) {
    let { body: t } = await l.Bo.put({ url: `${U.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    eu(e, t);
}
async function ey(e) {
    let { body: t } = await l.Bo.put({ url: `${U.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    eu(e, t);
}
function eL(e, t) {
    let n = v.Ay.getProject(e),
        i = n?.guild_id == null ? null : I.A.getGuild(n.guild_id);
    if (null == n || null == i) return eb(e, { allow: t });
    let r = (0, M.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eb(e, { allow: r });
}
async function eb(e, t) {
    let n = a.iu(v.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = a.iu(t.allow ?? "0"),
        r = a.iu(t.deny ?? "0");
    await l.Bo.patch({
        url: U.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: a.TF(a.WQ(n, i), r).toString() },
        rejectWithError: !0,
    });
    let s = eo.get(e);
    (null != s && (s.applied = ed(e)), (0, b.z)(e, t));
    let { body: o } = await el(e);
    return o;
}
function eD(e) {
    let t = v.Ay.getProject(e);
    null != t &&
        (el(e).catch((t) => G.warn("project refresh failed", { projectId: e, err: t })),
        (0, u.eO)((0, M.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            G.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function ev(e, t) {
    c.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
