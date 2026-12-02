(n.d(t, {
    Ni: () => M,
    A5: () => eo,
    gA: () => es,
    iR: () => el,
    gg: () => k,
    xx: () => ef,
    K: () => eh,
    l5: () => eA,
    $N: () => ec,
    b8: () => J,
    U1: () => en,
    qQ: () => ep,
    GG: () => X,
    su: () => z,
    a3: () => F,
    EY: () => w,
    listMyProjects: () => U,
    tF: () => q,
    kY: () => eI,
    tf: () => ee,
    hy: () => G,
    GO: () => em,
    _b: () => eu,
    xo: () => eE,
    dm: () => eg,
    CG: () => et,
    CW: () => e_,
}),
    n(321073),
    n(134528),
    n(947204),
    n(938796));
var i = n(158390),
    r = n(991690),
    a = n(620632),
    s = n(611599),
    l = n(499979),
    o = n(73153),
    d = n(803306),
    c = n(730602),
    u = n(627363),
    _ = n(218461),
    E = n(287809),
    A = n(404373),
    f = n(382541),
    h = n(975189),
    I = n(639519),
    p = n(754027),
    m = n(869018),
    g = n(326843),
    T = n(457827),
    S = n(964404);
function N(e) {
    for (let t of (0, p.Mm)(e)) (0, g.A)(t, S.Ay) || (0, T.r)(t.id);
}
var C = n(153207),
    O = n(260498),
    R = n(951178),
    L = n(426035),
    y = n(714020),
    D = n(652215),
    b = n(790782);
let v = new s.Vy("ConjureActionCreators");
function P(e, t) {
    o.h.dispatch({ type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE", projectId: e, integrationStatus: t });
}
function M(e, t) {
    let { project: n, hasActivity: i, integrationInstalled: r, botPermissionsChanged: a } = t;
    o.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n });
    let s = O.Ay.getIntegrationStatus(e) ?? C.A.getIntegrationStatus(e);
    P(e, {
        owner_authorization_revoked: s?.owner_authorization_revoked ?? !1,
        test_app_authorization_missing: s?.test_app_authorization_missing ?? !1,
        ...(s?.preview_app_channels != null ? { preview_app_channels: s.preview_app_channels } : {}),
        preview_ready: !0,
        has_activity: i,
        integration_installed: r,
        bot_permissions_changed: a,
    });
}
async function U() {
    if ("loading" !== O.Ay.getOwnedProjectsFetchState()) {
        o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
        try {
            let { body: e } = await a.Bo.get({ url: D.Rsh.CONJURE_USER_PROJECTS, rejectWithError: !0 });
            (o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: e, guildId: null }),
                x(e.map((e) => e.id)),
                (async function () {
                    let e = k(),
                        { userId: t } = e;
                    if (null != t && O.Ay.getMissingProjectsCheckedUserId() !== t)
                        for (let n of (o.h.dispatch({ type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId: t }),
                        _.Ay.getResourceIds(b.P.CONJURING_PROJECT))) {
                            if (null != O.Ay.getProject(n)) continue;
                            if (!(0, A.tz)(n)) {
                                B(n);
                                continue;
                            }
                            if ((await (0, l.yy)(5e3 * Math.random()), !F(e))) return;
                            if (null != O.Ay.getProject(n)) continue;
                            let t = null;
                            try {
                                await en(n, void 0, e);
                            } catch (e) {
                                t = (0, I.$k)(e);
                            }
                            if (!F(e)) return;
                            null == t ? x([n]) : (403 === t || 404 === t) && B(n);
                        }
                })());
        } catch {
            o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
        }
        O.Ay.isReconnectListPending() && U();
    }
}
async function w(e) {
    if ("loading" !== O.Ay.getGuildProjectsFetchState(e)) {
        o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: e });
        try {
            let { body: t } = await a.Bo.get({
                url: D.Rsh.CONJURE_PROJECTS,
                query: { guild_id: e },
                rejectWithError: !0,
            });
            (o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: t, guildId: e }), x(t.map((e) => e.id)));
        } catch {
            o.h.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: e });
        }
    }
}
function G() {
    O.Ay.isReconnectListPending() && "loading" !== O.Ay.getOwnedProjectsFetchState() && U();
}
function x(e) {
    let t = new Set(_.Ay.getResourceIds(b.P.CONJURING_PROJECT)),
        n = e.filter((e) => t.has(e));
    n.length > 0 && o.h.dispatch({ type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: n });
}
function k() {
    return { userId: E.default.getCurrentUser()?.id ?? null, generation: O.Ay.getSessionGeneration() };
}
function F(e) {
    return e.generation === O.Ay.getSessionGeneration() && e.userId === (E.default.getCurrentUser()?.id ?? null);
}
function B(e) {
    o.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e });
}
let V = new i.A(3e4, 3e5),
    H = null,
    j = new Set(),
    W = new Set(),
    Y = new Set(),
    K = !1,
    $ = null;
function z(e) {
    return W.has(e) && null == O.Ay.getProject(e);
}
function X(e) {
    return j.has(e) && $ !== e;
}
function q(e) {
    for (let t of ((null != H && F(H)) || ((H = k()), j.clear(), W.clear(), Y.clear(), V.cancel()), e))
        (j.has(t) && !W.has(t) && $ !== t && null == O.Ay.getProject(t) && j.delete(t), j.has(t) || Y.add(t));
    K ||
        V.pending ||
        (async function e() {
            K = !0;
            let t = [];
            for (let e of Y)
                (Y.delete(e),
                    !j.has(e) &&
                        (j.add(e),
                        null == O.Ay.getProject(e) &&
                            (await (async function (e) {
                                let t,
                                    n = k();
                                $ = e;
                                try {
                                    (await en(e, void 0, n), (t = 200));
                                } catch (e) {
                                    t = (0, I.$k)(e);
                                }
                                return (
                                    ($ = null),
                                    200 !== t &&
                                        !!F(n) &&
                                        (403 === t || 404 === t ? (W.add(e), B(e), !1) : (j.delete(e), !0))
                                );
                            })(e)) &&
                            t.push(e)));
            ((K = !1), 0 === t.length)
                ? V.succeed()
                : V.fail(() => {
                      for (let e of t) Y.add(e);
                      K || e();
                  });
        })();
}
let Q = null;
function J() {
    let e = E.default.getCurrentUser()?.id ?? null;
    if (null == e || O.Ay.hasFetchedProjectLimit()) return Promise.resolve();
    if (Q?.userId === e) return Q.settled;
    let t = (async function (e) {
        let t = null,
            n = null;
        try {
            let { body: e } = await a.Bo.get({ url: D.Rsh.CONJURE_PROJECT_LIMIT, rejectWithError: !0 });
            t = e.max_projects;
        } catch (e) {
            n = (0, y.A)(e);
        }
        (Q?.userId === e && (Q = null),
            E.default.getCurrentUser()?.id === e &&
                o.h.dispatch({ type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: t, failureCode: n }));
    })(e);
    return ((Q = { userId: e, settled: t }), t);
}
let Z = new Map();
function ee(e) {
    null == (0, h.KY)(e) && (0, f.Et)(e);
    let t = k(),
        n = en(e, void 0, t);
    (n.catch(() => void 0), Z.set(e, { read: n, at: Date.now(), session: t }), (0, m.V)(e));
}
function et(e) {
    let t = Z.get(e);
    return (Z.delete(e), null != t && F(t.session) && Date.now() - t.at < 5e3) ? t.read : null;
}
async function en(e, t, n, i) {
    let r = er(e),
        s = await a.Bo.get({
            url: D.Rsh.CONJURE_PROJECT(e),
            query: null != i ? { ticket: i } : void 0,
            rejectWithError: !1,
            signal: t,
        });
    return ((null == n || F(n)) && t?.aborted !== !0 && ea(e, s.body, r), s);
}
let ei = new Map();
function er(e) {
    let t = ei.get(e) ?? { started: 0, applied: 0 };
    return ((t.started += 1), ei.set(e, t), t.started);
}
function ea(e, t, n) {
    let i = ei.get(e);
    null == i ||
        n < i.applied ||
        ((i.applied = n),
        o.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: t.project }),
        P(e, {
            bot_permissions_changed: t.bot_permissions_changed,
            integration_installed: t.integration_installed,
            preview_ready: t.preview_ready,
            has_activity: t.has_activity,
            owner_authorization_revoked: t.owner_authorization_revoked,
            test_app_authorization_missing: !0 === t.test_app_authorization_missing,
            preview_app_channels: t.preview_app_channels,
        }));
}
async function es(e) {
    let { ws_ticket: t, remix_preview: n, ...i } = await ed(e);
    return (o.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: i }), i.id);
}
async function el(e) {
    let t = await ed(e),
        { ws_ticket: n, remix_preview: i, remix_accepted: r, ...a } = t;
    return (o.h.dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: a }), t);
}
function eo(e, t) {
    (o.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: t.application, isHydrated: !0 }),
        null != t.proxy_ticket && (0, c.WL)(t.proxy_ticket, t.application.id, "0", r.U.APP_CHANNEL),
        P(e, {
            preview_ready: !0,
            has_activity: t.has_activity,
            preview_app_channels: t.preview_app_channels,
            integration_installed: !1,
            bot_permissions_changed: !1,
            owner_authorization_revoked: !1,
        }),
        o.h.dispatch({
            type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
            projectId: e,
            publishState: "not_live",
            surface: t.has_activity ? "activity" : null,
            previewAppChannels: t.preview_app_channels,
        }));
}
async function ed(e) {
    try {
        let { body: t } = await a.Bo.post({
            url: D.Rsh.CONJURE_PROJECTS,
            body: { ...e, flags: e.flags ?? R.Zh.GUILD_COLLABORATION | R.Zh.PUBLIC },
            rejectWithError: !1,
        });
        return (null != t.ws_ticket && (0, f.vG)(t.id, t.ws_ticket), t);
    } catch (e) {
        throw new I.DS((0, I.hj)(e), (0, I.$k)(e));
    }
}
async function ec(e) {
    let { bot: t } = await (0, u.TA)(e);
    null != t && o.h.dispatch({ type: "USER_UPDATE", user: t });
}
async function eu(e) {
    let t = O.Ay.getProject(e)?.preview_application_id;
    null != t && (await ec(t));
}
async function e_(e, t) {
    let n = O.Ay.getProject(e)?.preview_application_id,
        i = await (async function (e, t) {
            let n = await a.Bo.patch({ url: D.Rsh.CONJURE_PROJECT(e), body: t, rejectWithError: !1 });
            return (o.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: n.body }), n);
        })(e, t),
        r = i.body.preview_application_id;
    return (
        null != n && n !== r && N(n),
        null != r &&
            (null != t.name ||
                null != t.icon ||
                null != t.description ||
                "cover_image" in t ||
                null != t.uses_preview_app) &&
            ec(r).catch(() => {}),
        i
    );
}
async function eE(e, t) {
    await e_(e, { guild_id: t, preview_guild_id: t });
    let n = ei.get(e);
    (null != n && (n.applied = er(e)), em(e));
}
async function eA(e) {
    try {
        let { body: t } = await a.Bo.get({ url: D.Rsh.CONJURE_APPLICATION_CHANNELS(e), rejectWithError: !0 });
        return t;
    } catch {
        return [];
    }
}
async function ef(e) {
    let t;
    o.h.dispatch({ type: "CONJURE_PROJECT_DELETE_START", projectId: e });
    try {
        t = await a.Bo.del({ url: D.Rsh.CONJURE_PROJECT(e), rejectWithError: !1 });
    } catch (t) {
        throw (o.h.dispatch({ type: "CONJURE_PROJECT_DELETE_FAIL", projectId: e }), t);
    }
    return (o.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: e }), t);
}
function eh(e, t) {
    ef(e).then(() => void 0, t);
}
async function eI(e) {
    let t = O.Ay.getProject(e)?.preview_application_id,
        { body: n } = await a.Bo.del({ url: `${D.Rsh.CONJURE_PROJECT(e)}/server`, rejectWithError: !0 });
    (ea(e, n, er(e)), null != t && t !== n.project.preview_application_id && N(t));
}
async function ep(e) {
    let { body: t } = await a.Bo.put({ url: `${D.Rsh.CONJURE_PROJECT(e)}/collaborator-install`, rejectWithError: !0 });
    ea(e, t, er(e));
}
function em(e) {
    let t = O.Ay.getProject(e);
    null != t &&
        (en(e).catch((t) => v.warn("project refresh failed", { projectId: e, err: t })),
        (0, d.eO)((0, L.Du)(t), { withMutualGuilds: !0 }).catch((t) =>
            v.warn("bot server list refresh failed", { projectId: e, err: t }),
        ));
}
function eg(e, t) {
    o.h.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId: e, projectId: t });
}
