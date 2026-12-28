(n.d(t, {
    Ni: () => x,
    A5: () => eE,
    rj: () => ey,
    gA: () => ec,
    iR: () => e_,
    gg: () => H,
    xx: () => eT,
    K: () => eS,
    l5: () => eg,
    $N: () => eA,
    b8: () => en,
    U1: () => es,
    r: () => eO,
    qQ: () => eR,
    GG: () => Z,
    su: () => J,
    a3: () => j,
    EY: () => F,
    listMyProjects: () => k,
    tF: () => ee,
    kY: () => eN,
    tf: () => er,
    hy: () => B,
    GO: () => eb,
    _b: () => eI,
    xo: () => em,
    dm: () => eD,
    CG: () => ea,
    tp: () => eL,
    CW: () => ep,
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
    S = n(869018),
    N = n(457827);
n(11678);
var C = n(754027);
let O = new Map(),
    R = new Set();
var y = n(880084),
    L = n(369851),
    b = n(153207),
    D = n(260498),
    v = n(951178),
    P = n(426035),
    M = n(652215),
    U = n(790782);
let w = new l.Vy("ConjureActionCreators");
function G(e, t, n) {
    d.h.dispatch({
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId: e,
        integrationStatus: t,
        staleBotPermissions: n,
    });
}
function x(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t,
        s = D.Ay.getProject(e),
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
    let o = el.get(e);
    (null != o && (o.applied = eo(e)), eC(s, l));
    let u = D.Ay.getIntegrationStatus(e) ?? b.A.getIntegrationStatus(e);
    G(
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
async function k() {
    if ("loading" === D.Ay.getOwnedProjectsFetchState()) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = D.Ay.getSavesCompleted();
    try {
        let { body: t } = await s.Bo.get({ url: M.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (d.h.dispatch({
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: t,
            guildId: null,
            savesCompletedAtRequest: e,
        }),
            V(t.map((e) => e.id)),
            (async function () {
                let e = H(),
                    { userId: t } = e;
                if (null != t && D.Ay.getMissingProjectsCheckedUserId() !== t)
                    for (let n of (d.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    h.Ay.getResourceIds(U.P.CONJURING_PROJECT))) {
                        if (null != D.Ay.getProject(n)) continue;
                        if (!(0, p.tz)(n)) {
                            W(n);
                            continue;
                        }
                        if ((await (0, o.yy)(5e3 * Math.random()), !j(e))) return;
                        if (null != D.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await es(n, void 0, e);
                        } catch (e) {
                            t = (0, T.$k)(e);
                        }
                        if (!j(e)) return;
                        null == t ? V([n]) : (403 === t || 404 === t) && W(n);
                    }
            })());
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    D.Ay.isReconnectListPending() && k();
}
async function F(e) {
    if ("loading" === D.Ay.getGuildProjectsFetchState(e)) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = D.Ay.getSavesCompleted();
    try {
        let { body: n } = await s.Bo.get({ url: M.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            V(n.map((e) => e.id)));
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function B() {
    D.Ay.isReconnectListPending() && "loading" !== D.Ay.getOwnedProjectsFetchState() && k();
}
function V(e) {
    let t = new Set(h.Ay.getResourceIds(U.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && d.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function H() {
    return { userId: I.default.getCurrentUser()?.id ?? null, generation: D.Ay.getSessionGeneration() };
}
function j(e) {
    return e.generation === D.Ay.getSessionGeneration() && e.userId === (I.default.getCurrentUser()?.id ?? null);
}
function W(e) {
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e, forgotten: !0 });
}
let Y = new i.A(3e4, 3e5),
    K = null,
    $ = new Set(),
    z = new Set(),
    X = new Set(),
    q = !1,
    Q = null;
function J(e) {
    return z.has(e) && null == D.Ay.getProject(e);
}
function Z(e) {
    return $.has(e) && Q !== e;
}
function ee(e) {
    for (let t of ((null != K && j(K)) || ((K = H()), $.clear(), z.clear(), X.clear(), Y.cancel()), e))
        ($.has(t) && !z.has(t) && Q !== t && null == D.Ay.getProject(t) && $.delete(t), $.has(t) || X.add(t));
    q ||
        Y.pending ||
        (async function e() {
            q = !0;
            let t = [];
            for (let e of X)
                (X.delete(e),
                    !$.has(e) &&
                        ($.add(e),
                        null == D.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = H();
                                Q = e;
                                try {
                                    (await es(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, T.$k)(e);
                                }
                                return (
                                    (Q = null),
                                    200 !== t &&
                                        !!j(n) &&
                                        (403 === t || 404 === t ? (z.add(e), W(e), !1) : ($.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((q = !1), 0 === t.length)
                ? Y.succeed()
                : Y.fail(() => {
                      for (let e of t) X.add(e);
                      q || e();
                  });
        })();
}
let et = null;
function en() {
    let e = I.default.getCurrentUser()?.id ?? null;
    if (null == e || D.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (et?.userId === e) return et.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await s.Bo.get({ url: M.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (et?.userId === e && (et = null),
            I.default.getCurrentUser()?.id === e &&
                d.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((et = { userId: e, settled: t }), t);
}
let ei = new Map();
function er(e) {
    null == (0, g.KY)(e) && (0, m.Et)(e);
    let t = H(),
        n = es(e, void 0, t);
    (n.catch(() => void 0), ei.set(e, { read: n, at: Date.now(), session: t }), (0, S.V)(e));
}
function ea(e) {
    let t = ei.get(e);
    return (ei.delete(e), null != t && j(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function es(e, t, n, i) {
    let r = eo(e),
        a = D.Ay.getSavesCompleted(),
        l = await s.Bo.get({
            url: M.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || j(n)) && t?.aborted !== !0 && ed(e, l.body, r, { savesCompletedAtRequest: a }), l);
}
let el = new Map();
function eo(e) {
    let t = el.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), el.set(e, t), t.started);
}
function ed(e, t, n, i) {
    let r = el.get(e);
    if (null == r || n < r.applied) return;
    r.applied = n;
    let a = D.Ay.getProject(e);
    (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
        eC(a, "saved" in i ? t.project : D.Ay.getProject(e)),
        G(e, {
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
    ed(e, t, eo(e), { saved: !0 });
}
async function ec(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await ef(e);
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function e_(e) {
    let t = await ef(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eE(e, t) {
    (d.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        G(e, {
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
async function ef(e) {
    try {
        let { body: t } = await s.Bo.post({
            url: M.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? v.Zh.GUILD_COLLABORATION | v.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, m.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new T.DS((0, T.hj)(e), (0, T.$k)(e));
    }
}
async function eA(e) {
    let { bot: t } = await (0, E.TA)(e);
    null != t && d.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function eh(e) {
    if (null == _.A.getConfig(e)) return;
    let t = I.default.getCurrentUser()?.id;
    await Promise.allSettled([
        (0, c.un)(e, { force: !0 }),
        ...(null != t ? [f.A.fetchUserApplicationIdentitiesWithProfiles(t)] : []),
    ]);
}
async function eI(e) {
    let t = D.Ay.getProject(e)?.preview_application_id;
    null != t && (await Promise.all([eA(t), eh(t)]));
}
async function ep(e, t) {
    let n = D.Ay.getProject(e),
        i = await (async function (e, t) {
            let n = await s.Bo.patch({ url: M.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = null != t.flags && (0, v.XE)(i.body) && (null == n || !(0, v.XE)(n));
    i.ok && (r || !0 === t.share_links_enabled) && (0, L.g)(e);
    let l = i.body.preview_application_id;
    return (
        eC(n, i.body),
        null != l &&
            (null != t.name || "icon" in t || null != t.description || "cover_image" in t) &&
            (eA(l).catch(() => {}), (null != t.name || "icon" in t) && (0, a.yO)(eh(l))),
        "cover_image" in t && (0, a.yO)(es(e, void 0, H())),
        i
    );
}
async function em(e, t) {
    await ep(e, { guild_id: t, preview_guild_id: t });
    let n = el.get(e);
    (null != n && (n.applied = eo(e)), eb(e));
}
async function eg(e) {
    try {
        let { body: t } = await s.Bo.get({ url: M.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eT(e) {
    let t;
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await s.Bo.del({ url: M.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = el.get(e);
    return (
        null != n && (n.applied = eo(e)),
        d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, y.i3)(e),
        t
    );
}
function eS(e, t) {
    eT(e).then(() => void 0, t);
}
async function eN(e) {
    let { body: t } = await s.Bo.del({ url: `${M.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    eu(e, t);
}
function eC(e, t) {
    if (null == e || null == t) return;
    let n = e.preview_application_id;
    if (null == n) return;
    let i = e.preview_guild_id ?? e.guild_id,
        r = t.preview_guild_id ?? t.guild_id;
    (n !== t.preview_application_id || i !== r) &&
        (function (e) {
            let t;
            for (let n of (null != (t = O.get(e)) && (clearTimeout(t), O.delete(e)), R.delete(e), (0, C.Mm)(e)))
                (0, N.r)(n.id);
        })(n);
}
async function eO(e) {
    let { body: t } = await s.Bo.put({ url: `${M.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    eu(e, t);
}
async function eR(e) {
    let { body: t } = await s.Bo.put({ url: `${M.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    eu(e, t);
}
function ey(e, t) {
    let n = D.Ay.getProject(e),
        i = n?.guild_id == null ? null : A.A.getGuild(n.guild_id);
    if (null == n || null == i) return eL(e, { allow: t });
    let r = (0, P.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eL(e, { allow: r });
}
async function eL(e, t) {
    let n = r.iu(D.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = r.iu(t.allow ?? "0"),
        a = r.iu(t.deny ?? "0");
    await s.Bo.patch({
        url: M.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: r.TF(r.WQ(n, i), a).toString() },
        rejectWithError: !0,
    });
    let l = el.get(e);
    (null != l && (l.applied = eo(e)), (0, y.z)(e, t));
    let { body: o } = await es(e);
    return o;
}
function eb(e) {
    let t = D.Ay.getProject(e);
    null != t &&
        (es(e).catch((t) => w.warn("project refresh failed", { projectId: e, err: t })),
        (0, u.eO)((0, P.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            w.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eD(e, t) {
    d.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
