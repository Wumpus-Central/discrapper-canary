(n.d(t, {
    Ni: () => F,
    A5: () => eA,
    rj: () => eb,
    gA: () => eE,
    iR: () => ef,
    gg: () => W,
    xx: () => eN,
    K: () => eC,
    l5: () => eS,
    $N: () => eI,
    b8: () => er,
    U1: () => eo,
    r: () => ey,
    qQ: () => eL,
    GG: () => et,
    su: () => ee,
    a3: () => Y,
    EY: () => V,
    listMyProjects: () => B,
    tF: () => en,
    kY: () => eO,
    tf: () => es,
    hy: () => H,
    GO: () => ev,
    _b: () => em,
    xo: () => eT,
    dm: () => eP,
    CG: () => el,
    tp: () => eD,
    CW: () => eg,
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
    f = n(385113),
    A = n(627363),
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
    D = n(369851),
    v = n(153207),
    P = n(260498),
    M = n(951178),
    U = n(426035),
    w = n(652215),
    G = n(790782);
let x = new o.Vy("ConjureActionCreators");
function k(e, t, n) {
    c.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function F(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = P.Ay.getProject(e),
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
    let o = ed.get(e);
    (null != o && (o.applied = ec(e)), eR(s, l));
    let d = P.Ay.getIntegrationStatus(e) ?? v.A.getIntegrationStatus(e);
    k(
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
async function B() {
    if ("loading" === P.Ay.getOwnedProjectsFetchState()) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = P.Ay.getSavesCompleted();
    try {
        let { body: t } = await l.Bo.get({ url: w.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (c.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            j(t.map((e) => e.id)),
            (async function () {
                let e = W(),
                    { userId: t } = e;
                if (null != t && P.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (c.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    p.Ay.getResourceIds(G.P.CONJURING_PROJECT))) {
                        if (null != P.Ay.getProject(n)) continue;
                        if (!(0, g.tz)(n)) {
                            K(n);
                            continue;
                        }
                        if ((await (0, d.yy)(5e3 * Math.random()), !Y(e))) return;
                        if (null != P.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await eo(n, void 0, e);
                        } catch (e) {
                            t = (0, N.$k)(e);
                        }
                        if (!Y(e)) return;
                        null == t ? j([n]) : (403 === t || 404 === t) && K(n);
                    }
            })());
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    P.Ay.isReconnectListPending() && B();
}
async function V(e) {
    if ("loading" === P.Ay.getGuildProjectsFetchState(e)) return;
    c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = P.Ay.getSavesCompleted();
    try {
        let { body: n } = await l.Bo.get({ url: w.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            j(n.map((e) => e.id)));
    } catch {
        c.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function H() {
    P.Ay.isReconnectListPending() && "loading" !== P.Ay.getOwnedProjectsFetchState() && B();
}
function j(e) {
    let t = new Set(p.Ay.getResourceIds(G.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && c.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function W() {
    return { userId: m.default.getCurrentUser()?.id ?? null, generation: P.Ay.getSessionGeneration() };
}
function Y(e) {
    return e.generation === P.Ay.getSessionGeneration() && e.userId === (m.default.getCurrentUser()?.id ?? null);
}
function K(e) {
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let $ = new i.A(3e4, 3e5),
    z = null,
    X = new Set(),
    q = new Set(),
    Q = new Set(),
    J = !1,
    Z = null;
function ee(e) {
    return q.has(e) && null == P.Ay.getProject(e);
}
function et(e) {
    return X.has(e) && Z !== e;
}
function en(e) {
    for (let t of ((null != z && Y(z)) || ((z = W()), X.clear(), q.clear(), Q.clear(), $.cancel()), e))
        (X.has(t) && !q.has(t) && Z !== t && null == P.Ay.getProject(t) && X.delete(t), X.has(t) || Q.add(t));
    J ||
        $.pending ||
        (async function e() {
            J = !0;
            let t = [];
            for (let e of Q)
                (Q.delete(e),
                    !X.has(e) &&
                        (X.add(e),
                        null == P.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = W();
                                Z = e;
                                try {
                                    (await eo(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, N.$k)(e);
                                }
                                return (
                                    (Z = null),
                                    200 !== t &&
                                        !!Y(n) &&
                                        (403 === t || 404 === t ? (q.add(e), K(e), !1) : (X.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((J = !1), 0 === t.length)
                ? $.succeed()
                : $.fail(() => {
                      for (let e of t) Q.add(e);
                      J || e();
                  });
        })();
}
let ei = null;
function er() {
    let e = m.default.getCurrentUser()?.id ?? null;
    if (null == e || P.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (ei?.userId === e) return ei.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await l.Bo.get({ url: w.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (ei?.userId === e && (ei = null),
            m.default.getCurrentUser()?.id === e &&
                c.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((ei = { userId: e, settled: t }), t);
}
let ea = new Map();
function es(e) {
    null == (0, S.KY)(e) && (0, T.Et)(e);
    let t = W(),
        n = eo(e, void 0, t);
    (n.catch(() => void 0), ea.set(e, { read: n, at: Date.now(), session: t }), (0, O.V)(e));
}
function el(e) {
    let t = ea.get(e);
    return (ea.delete(e), null != t && Y(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function eo(e, t, n, i) {
    let r = ec(e),
        a = P.Ay.getSavesCompleted(),
        s = await l.Bo.get({
            url: w.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || Y(n)) && t?.aborted !== !0 && eu(e, s.body, r, { savesCompletedAtRequest: a }), s);
}
let ed = new Map();
function ec(e) {
    let t = ed.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), ed.set(e, t), t.started);
}
function eu(e, t, n, i) {
    let r = ed.get(e);
    if (null == r || n < r.applied) return;
    r.applied = n;
    let a = P.Ay.getProject(e);
    (c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        eR(a, "saved" in i ? t.project : P.Ay.getProject(e)),
        k(e, {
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
function e_(e, t) {
    eu(e, t, ec(e), { saved: !0 });
}
async function eE(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await eh(e);
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function ef(e) {
    let t = await eh(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (c.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eA(e, t) {
    (c.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, _.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        k(e, {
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
async function eh(e) {
    try {
        let { body: t } = await l.Bo.post({
            url: w.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? M.Zh.GUILD_COLLABORATION | M.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, T.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new N.DS((0, N.hj)(e), (0, N.$k)(e));
    }
}
async function eI(e) {
    let { bot: t } = await (0, A.TA)(e);
    null != t && c.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function ep(e) {
    if (null == f.A.getConfig(e)) return;
    let t = m.default.getCurrentUser()?.id;
    await Promise.allSettled([
        (0, E.un)(e, { force: !0 }),
        ...(null != t ? [h.A.fetchUserApplicationIdentitiesWithProfiles(t)] : []),
    ]);
}
async function em(e) {
    let t = P.Ay.getProject(e)?.preview_application_id;
    null != t && (await Promise.all([eI(t), ep(t)]));
}
async function eg(e, t) {
    let n = P.Ay.getProject(e),
        i = await (async function (e, t) {
            let n = await l.Bo.patch({ url: w.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (c.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = null != t.flags && (0, M.XE)(i.body) && (null == n || !(0, M.XE)(n));
    i.ok && (r || !0 === t.share_links_enabled) && (0, D.g)(e);
    let a = i.body.preview_application_id;
    return (
        eR(n, i.body),
        null != a &&
            (null != t.name || null != t.icon || null != t.description || "cover_image" in t) &&
            (eI(a).catch(() => {}), (null != t.name || null != t.icon) && (0, s.yO)(ep(a))),
        "cover_image" in t && (0, s.yO)(eo(e, void 0, W())),
        i
    );
}
async function eT(e, t) {
    await eg(e, { guild_id: t, preview_guild_id: t });
    let n = ed.get(e);
    (null != n && (n.applied = ec(e)), ev(e));
}
async function eS(e) {
    try {
        let { body: t } = await l.Bo.get({ url: w.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eN(e) {
    let t;
    c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await l.Bo.del({ url: w.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = ed.get(e);
    return (
        null != n && (n.applied = ec(e)),
        c.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, b.i3)(e),
        t
    );
}
function eC(e, t) {
    eN(e).then(() => void 0, t);
}
async function eO(e) {
    let { body: t } = await l.Bo.del({ url: `${w.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    e_(e, t);
}
function eR(e, t) {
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
async function ey(e) {
    let { body: t } = await l.Bo.put({ url: `${w.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    e_(e, t);
}
async function eL(e) {
    let { body: t } = await l.Bo.put({ url: `${w.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    e_(e, t);
}
function eb(e, t) {
    let n = P.Ay.getProject(e),
        i = n?.guild_id == null ? null : I.A.getGuild(n.guild_id);
    if (null == n || null == i) return eD(e, { allow: t });
    let r = (0, U.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eD(e, { allow: r });
}
async function eD(e, t) {
    let n = a.iu(P.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = a.iu(t.allow ?? "0"),
        r = a.iu(t.deny ?? "0");
    await l.Bo.patch({
        url: w.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: a.TF(a.WQ(n, i), r).toString() },
        rejectWithError: !0,
    });
    let s = ed.get(e);
    (null != s && (s.applied = ec(e)), (0, b.z)(e, t));
    let { body: o } = await eo(e);
    return o;
}
function ev(e) {
    let t = P.Ay.getProject(e);
    null != t &&
        (eo(e).catch((t) => x.warn("project refresh failed", { projectId: e, err: t })),
        (0, u.eO)((0, U.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            x.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eP(e, t) {
    c.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
