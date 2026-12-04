(n.d(t, {
    Ni: () => U,
    A5: () => ed,
    rj: () => eg,
    gA: () => el,
    iR: () => eo,
    gg: () => F,
    xx: () => eh,
    K: () => eI,
    l5: () => ef,
    $N: () => eu,
    b8: () => Z,
    U1: () => ei,
    qQ: () => em,
    GG: () => q,
    su: () => X,
    a3: () => B,
    EY: () => G,
    listMyProjects: () => w,
    tF: () => Q,
    kY: () => ep,
    tf: () => et,
    hy: () => x,
    GO: () => eS,
    _b: () => e_,
    xo: () => eA,
    dm: () => eN,
    CG: () => en,
    tp: () => eT,
    CW: () => eE,
}),
    n(321073),
    n(134528),
    n(947204),
    n(938796));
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
    A = n(218461),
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
var R = n(153207),
    L = n(260498),
    y = n(951178),
    b = n(426035),
    D = n(652215),
    v = n(790782);
let P = new l.Vy("ConjureActionCreators");
function M(e, t) {
    d.h.dispatch({ type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE", projectId: e, integrationStatus: t });
}
function U(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t;
    d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n });
    let s = L.Ay.getIntegrationStatus(e) ?? R.A.getIntegrationStatus(e);
    M(e, {
        owner_authorization_revoked: s?.owner_authorization_revoked ?? !1,
        test_app_authorization_missing: s?.test_app_authorization_missing ?? !1,
        ...(s?.preview_app_channels != null ? { preview_app_channels: s.preview_app_channels } : {}),
        ...(s?.approvable_bot_permissions != null ? { approvable_bot_permissions: s.approvable_bot_permissions } : {}),
        ...(s?.pending_bot_permissions != null ? { pending_bot_permissions: s.pending_bot_permissions } : {}),
        ...(s?.approved_bot_permissions != null ? { approved_bot_permissions: s.approved_bot_permissions } : {}),
        preview_ready: !0,
        has_activity: i,
        integration_installed: r,
        bot_permissions_changed: a,
    });
}
async function w() {
    if ("loading" !== L.Ay.getOwnedProjectsFetchState()) {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
        try {
            let { body: e } = await s.Bo.get({ url: D.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
            (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: e, guildId: null }),
                k(e.map((e) => e.id)),
                (async function () {
                    let e = F(),
                        { userId: t } = e;
                    if (null != t && L.Ay.getMissingProjectsCheckedUserId() !== t)
                        for (let n of (d.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                        A.Ay.getResourceIds(v.P.CONJURING_PROJECT))) {
                            if (null != L.Ay.getProject(n)) continue;
                            if (!(0, h.tz)(n)) {
                                V(n);
                                continue;
                            }
                            if ((await (0, o.yy)(5e3 * Math.random()), !B(e))) return;
                            if (null != L.Ay.getProject(n)) continue;
                            let t = null;
                            try {
                                await ei(n, void 0, e);
                            } catch (e) {
                                t = (0, m.$k)(e);
                            }
                            if (!B(e)) return;
                            null == t ? k([n]) : (403 === t || 404 === t) && V(n);
                        }
                })());
        } catch {
            d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
        }
        L.Ay.isReconnectListPending() && w();
    }
}
async function G(e) {
    if ("loading" !== L.Ay.getGuildProjectsFetchState(e)) {
        d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
        try {
            let { body: t } = await s.Bo.get({
                url: D.Rsh.CONJURE_PROJECTS,
                query: { guild_id: e },
                rejectWithError: !0,
            });
            (d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: t, guildId: e }), k(t.map((e) => e.id)));
        } catch {
            d.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
        }
    }
}
function x() {
    L.Ay.isReconnectListPending() && "loading" !== L.Ay.getOwnedProjectsFetchState() && w();
}
function k(e) {
    let t = new Set(A.Ay.getResourceIds(v.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && d.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function F() {
    return { userId: f.default.getCurrentUser()?.id ?? null, generation: L.Ay.getSessionGeneration() };
}
function B(e) {
    return e.generation === L.Ay.getSessionGeneration() && e.userId === (f.default.getCurrentUser()?.id ?? null);
}
function V(e) {
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let H = new i.A(3e4, 3e5),
    j = null,
    W = new Set(),
    Y = new Set(),
    K = new Set(),
    $ = !1,
    z = null;
function X(e) {
    return Y.has(e) && null == L.Ay.getProject(e);
}
function q(e) {
    return W.has(e) && z !== e;
}
function Q(e) {
    for (let t of ((null != j && B(j)) || ((j = F()), W.clear(), Y.clear(), K.clear(), H.cancel()), e))
        (W.has(t) && !Y.has(t) && z !== t && null == L.Ay.getProject(t) && W.delete(t), W.has(t) || K.add(t));
    $ ||
        H.pending ||
        (async function e() {
            $ = !0;
            let t = [];
            for (let e of K)
                (K.delete(e),
                    !W.has(e) &&
                        (W.add(e),
                        null == L.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = F();
                                z = e;
                                try {
                                    (await ei(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, m.$k)(e);
                                }
                                return (
                                    (z = null),
                                    200 !== t &&
                                        !!B(n) &&
                                        (403 === t || 404 === t ? (Y.add(e), V(e), !1) : (W.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            (($ = !1), 0 === t.length)
                ? H.succeed()
                : H.fail(() => {
                      for (let e of t) K.add(e);
                      $ || e();
                  });
        })();
}
let J = null;
function Z() {
    let e = f.default.getCurrentUser()?.id ?? null;
    if (null == e || L.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (J?.userId === e) return J.settled;
    let t = (async function (e) {
        let t = null;
        try {
            let { body: e } = await s.Bo.get({ url: D.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch {}
        (J?.userId === e && (J = null),
            f.default.getCurrentUser()?.id === e &&
                d.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t }));
    })(e);
    return ((J = { userId: e, settled: t }), t);
}
let ee = new Map();
function et(e) {
    null == (0, p.KY)(e) && (0, I.Et)(e);
    let t = F(),
        n = ei(e, void 0, t);
    (n.catch(() => void 0), ee.set(e, { read: n, at: Date.now(), session: t }), (0, T.V)(e));
}
function en(e) {
    let t = ee.get(e);
    return (ee.delete(e), null != t && B(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function ei(e, t, n, i) {
    let r = ea(e),
        a = await s.Bo.get({
            url: D.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || B(n)) && t?.aborted !== !0 && es(e, a.body, r), a);
}
let er = new Map();
function ea(e) {
    let t = er.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), er.set(e, t), t.started);
}
function es(e, t, n) {
    let i = er.get(e);
    null == i ||
        n < i.applied ||
        ((i.applied = n),
        d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project }),
        M(e, {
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
async function el(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await ec(e);
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function eo(e) {
    let t = await ec(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (d.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function ed(e, t) {
    (d.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, u.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        M(e, {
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
async function ec(e) {
    try {
        let { body: t } = await s.Bo.post({
            url: D.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? y.Zh.GUILD_COLLABORATION | y.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, I.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new m.DS((0, m.hj)(e), (0, m.$k)(e));
    }
}
async function eu(e) {
    let { bot: t } = await (0, _.TA)(e);
    null != t && d.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function e_(e) {
    let t = L.Ay.getProject(e)?.preview_application_id;
    null != t && (await eu(t));
}
async function eE(e, t) {
    let n = L.Ay.getProject(e)?.preview_application_id,
        i = await (async function (e, t) {
            let n = await s.Bo.patch({ url: D.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (d.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body }), n);
        })(e, t),
        r = i.body.preview_application_id;
    return (
        null != n && n !== r && O(n),
        null != r &&
            (null != t.name ||
                null != t.icon ||
                null != t.description ||
                "cover_image" in t ||
                null != t.uses_preview_app) &&
            eu(r).catch(() => {}),
        i
    );
}
async function eA(e, t) {
    await eE(e, { guild_id: t, preview_guild_id: t });
    let n = er.get(e);
    (null != n && (n.applied = ea(e)), eS(e));
}
async function ef(e) {
    try {
        let { body: t } = await s.Bo.get({ url: D.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function eh(e) {
    let t;
    d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await s.Bo.del({ url: D.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    return (d.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }), t);
}
function eI(e, t) {
    eh(e).then(() => void 0, t);
}
async function ep(e) {
    let t = L.Ay.getProject(e)?.preview_application_id,
        { body: n } = await s.Bo.del({ url: `${D.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    (es(e, n, ea(e)), null != t && t !== n.project.preview_application_id && O(t));
}
async function em(e) {
    let { body: t } = await s.Bo.put({ url: `${D.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    es(e, t, ea(e));
}
function eg(e, t) {
    let n = L.Ay.getProject(e),
        i = n?.guild_id == null ? null : E.A.getGuild(n.guild_id);
    if (null == n || null == i) return eT(e, { allow: t });
    let r = (0, b.sD)(n, i, t);
    return null == r ? Promise.reject(Error("The user can allow none of these permissions")) : eT(e, { allow: r });
}
async function eT(e, t) {
    let n = a.iu(L.Ay.getIntegrationStatus(e)?.approved_bot_permissions ?? "0"),
        i = a.iu(t.allow ?? "0"),
        r = a.iu(t.deny ?? "0");
    await s.Bo.patch({
        url: D.Rsh.CONJURE_PROJECT(e),
        body: { approved_bot_permissions: a.TF(a.WQ(n, i), r).toString() },
        rejectWithError: !0,
    });
    let { body: l } = await ei(e);
    return l;
}
function eS(e) {
    let t = L.Ay.getProject(e);
    null != t &&
        (ei(e).catch((t) => P.warn("project refresh failed", { projectId: e, err: t })),
        (0, c.eO)((0, b.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            P.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eN(e, t) {
    d.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
