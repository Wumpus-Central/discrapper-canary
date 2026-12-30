(n.d(t, {
    Ni: () => k,
    A5: () => ef,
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
    b = n(369851),
    D = n(153207),
    v = n(260498),
    P = n(951178),
    M = n(426035),
    U = n(652215),
    w = n(790782);
let G = new l.Vy("ConjureActionCreators");
function x(e, t, n) {
    d.h.dispatch({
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
    d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: l });
    let o = eo.get(e);
    (null != o && (o.applied = ed(e)), eO(s, l));
    let u = v.Ay.getIntegrationStatus(e) ?? D.A.getIntegrationStatus(e);
    x(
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
async function F() {
    if ("loading" === v.Ay.getOwnedProjectsFetchState()) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
    let e = v.Ay.getSavesCompleted();
    try {
        let { body: t } = await s.Bo.get({ url: U.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
        (d.h.dispatch({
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
                    for (let n of (d.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                    h.Ay.getResourceIds(w.P.CONJURING_PROJECT))) {
                        if (null != v.Ay.getProject(n)) continue;
                        if (!(0, p.tz)(n)) {
                            Y(n);
                            continue;
                        }
                        if ((await (0, o.yy)(5e3 * Math.random()), !W(e))) return;
                        if (null != v.Ay.getProject(n)) continue;
                        let t = null;
                        try {
                            await el(n, void 0, e);
                        } catch (e) {
                            t = (0, T.$k)(e);
                        }
                        if (!W(e)) return;
                        null == t ? H([n]) : (403 === t || 404 === t) && Y(n);
                    }
            })());
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
    }
    v.Ay.isReconnectListPending() && F();
}
async function B(e) {
    if ("loading" === v.Ay.getGuildProjectsFetchState(e)) return;
    d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
    let t = v.Ay.getSavesCompleted();
    try {
        let { body: n } = await s.Bo.get({ url: U.Rsh.CONJURE_PROJECTS, query: { guild_id: e }, rejectWithError: !0 });
        (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: n, guildId: e, savesCompletedAtRequest: t }),
            H(n.map((e) => e.id)));
    } catch {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
    }
}
function V() {
    v.Ay.isReconnectListPending() && "loading" !== v.Ay.getOwnedProjectsFetchState() && F();
}
function H(e) {
    let t = new Set(h.Ay.getResourceIds(w.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && d.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function j() {
    return { userId: I.default.getCurrentUser()?.id ?? null, generation: v.Ay.getSessionGeneration() };
}
function W(e) {
    return e.generation === v.Ay.getSessionGeneration() && e.userId === (I.default.getCurrentUser()?.id ?? null);
}
function Y(e) {
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e, forgotten: !0 });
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
                                    t = (0, T.$k)(e);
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
    let e = I.default.getCurrentUser()?.id ?? null;
    if (null == e || v.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (en?.userId === e) return en.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await s.Bo.get({ url: U.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (en?.userId === e && (en = null),
            I.default.getCurrentUser()?.id === e &&
                d.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((en = { userId: e, settled: t }), t);
}
let er = new Map();
function ea(e) {
    null == (0, g.KY)(e) && (0, m.Et)(e);
    let t = j(),
        n = el(e, void 0, t);
    (n.catch(() => void 0), er.set(e, { read: n, at: Date.now(), session: t }), (0, N.V)(e));
}
function es(e) {
    let t = er.get(e);
    return (er.delete(e), null != t && W(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function el(e, t, n, i) {
    let r = ed(e),
        a = v.Ay.getSavesCompleted(),
        l = await s.Bo.get({
            url: U.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || W(n)) && t?.aborted !== !0 && eu(e, l.body, r, { savesCompletedAtRequest: a }), l);
}
let eo = new Map();
function ed(e) {
    let t = eo.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), eo.set(e, t), t.started);
}
function eu(e, t, n, i) {
    let r = eo.get(e);
    if (null == r || n < r.applied) return;
    r.applied = n;
    let a = v.Ay.getProject(e);
    (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project, ...i }),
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
function ec(e, t) {
    eu(e, t, ed(e), { saved: !0 });
}
async function e_(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await eA(e);
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function eE(e) {
    let t = await eA(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function ef(e, t) {
    (d.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        x(e, {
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
async function eA(e) {
    try {
        let { body: t } = await s.Bo.post({
            url: U.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? P.Zh.GUILD_COLLABORATION | P.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, m.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new T.DS((0, T.hj)(e), (0, T.$k)(e));
    }
}
async function eh(e) {
    let { bot: t } = await (0, E.TA)(e);
    null != t && d.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function eI(e) {
    if (null == _.A.getConfig(e)) return;
    let t = I.default.getCurrentUser()?.id;
    await Promise.allSettled([
        (0, c.un)(e, { force: !0 }),
        ...(null != t ? [f.A.fetchUserApplicationIdentitiesWithProfiles(t)] : []),
    ]);
}
async function ep(e) {
    let t = v.Ay.getProject(e)?.preview_application_id;
    null != t && (await Promise.all([eh(t), eI(t)]));
}
async function em(e, t) {
    let n = v.Ay.getProject(e),
        i = await (async function (e, t) {
            let n = await s.Bo.patch({ url: U.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body, saved: !0 }), n);
        })(e, t),
        r = null != t.flags && (0, P.XE)(i.body) && (null == n || !(0, P.XE)(n));
    i.ok && (r || !0 === t.share_links_enabled) && (0, b.g)(e);
    let l = i.body.preview_application_id;
    return (
        eO(n, i.body),
        null != l &&
            (null != t.name || "icon" in t || null != t.description || "cover_image" in t) &&
            (eh(l).catch(() => {}), (null != t.name || "icon" in t) && (0, a.yO)(eI(l))),
        "cover_image" in t && ((0, a.yO)(el(e, void 0, j())), (0, a.yO)((0, S.A)(e, null === t.cover_image))),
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
        let { body: t } = await s.Bo.get({ url: U.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eS(e) {
    let t;
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await s.Bo.del({ url: U.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    let n = eo.get(e);
    return (
        null != n && (n.applied = ed(e)),
        d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }),
        (0, L.i3)(e),
        t
    );
}
function eN(e, t) {
    eS(e).then(() => void 0, t);
}
async function eC(e) {
    let { body: t } = await s.Bo.del({ url: `${U.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    ec(e, t);
}
function eO(e, t) {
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
async function eR(e) {
    let { body: t } = await s.Bo.put({ url: `${U.Rsh.CONJURE_PROJECT(e)}/discord-mcp-access`, rejectWithError: !0 });
    ec(e, t);
}
async function ey(e) {
    let { body: t } = await s.Bo.put({ url: `${U.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    ec(e, t);
}
function eL(e, t) {
    let n = v.Ay.getProject(e),
        i = n?.guild_id == null ? null : A.A.getGuild(n.guild_id);
    if (null == n || null == i) return eb(e, { allow: t });
    let r = (0, M.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eb(e, { allow: r });
}
async function eb(e, t) {
    let n = r.iu(v.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = r.iu(t.allow ?? "0"),
        a = r.iu(t.deny ?? "0");
    await s.Bo.patch({
        url: U.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: r.TF(r.WQ(n, i), a).toString() },
        rejectWithError: !0,
    });
    let l = eo.get(e);
    (null != l && (l.applied = ed(e)), (0, L.z)(e, t));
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
    d.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
