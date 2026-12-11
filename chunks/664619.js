var l = e(620632),
    i = e(73153),
    _ = e(803306),
    u = e(382483),
    a = e(385113),
    o = e(91242),
    r = e(201718),
    s = e(287809),
    c = e(517244),
    p = e(513845),
    d = e(233470),
    E = e(260498),
    h = e(694233),
    R = e(385081),
    A = e(722701),
    I = e(814662),
    w = e(652215);
async function f(t, n) {
    let { guildId: e, alsoRemovePreviewBot: i, deleteChannels: _ } = n;
    try {
        return await l.Bo.post({
            url: w.Rsh.CONJURE_PROJECT_UNPUBLISH(t),
            body: { guild_id: e, also_remove_preview_bot: i, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, d.GO)(t);
    }
}
function g(t, n) {
    return (0, I.Qq)(E.Ay.getIntegrationStatus(t)) ? { integrationInstalled: !0, botPermissionsChanged: !1 } : n;
}
async function P(t, n, e) {
    (i.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: t }),
        await Promise.all([(0, d.$N)(t), (0, u.un)(t, { force: !0 }).catch(() => {})]),
        null !== e && v(t, n, e));
    let l = s.default.getCurrentUser()?.id;
    null != l &&
        null != a.A.getConfig(t) &&
        (async function (t) {
            try {
                await r.A.fetchUserApplicationIdentitiesWithProfiles(t);
            } catch {}
        })(l);
}
function v(t, n, e) {
    n ? C(e) && (0, c.k)(t) : (0, p.R2)(t);
}
function C(t) {
    return t?.integrationInstalled === !0 && !t.botPermissionsChanged;
}
e.d(
    n,
    {},
    {
        Is: function (t, n, e) {
            (0, R.Hy)(t, {
                location: "publish",
                code: R.xf.PUBLISH_FAILED,
                message: `publish${e ? "-preview" : ""} failed`,
                details: n,
                isPreview: e,
            });
        },
        YI: f,
        _b: function (t) {
            return P(t, !0, null);
        },
        qt: async function (t) {
            let n = t.id,
                e = "guild" === t.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await f(n, e).catch(() => null);
            if (l?.ok !== !0) return !1;
            let u = A.A.getPublishStatus(n);
            null != u &&
                i.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: n,
                    publishState: "not_live",
                    surface: u.surface,
                    previewAppChannels: u.previewAppChannels,
                    previewDevicePermissions: u.previewDevicePermissions,
                    views:
                        null == u.views
                            ? null
                            : {
                                  ...u.views,
                                  mounts: { activity: null, voiceChannel: null, appChannels: [] },
                                  placed: !1,
                                  missingViews: [],
                              },
                });
            let a = s.default.getCurrentUser()?.id;
            return (null != a && (0, _.eO)(a).catch(() => {}), !0);
        },
        tZ: async function (t, n) {
            let { isPreview: e, install: l } = n,
                i = E.Ay.getProject(t),
                _ = null == i ? null : e ? i.preview_application_id : i.application_id,
                u = !e || o.A.getAllFrames().some((t) => t.applicationId === _),
                a = u && (!e || null != l),
                r = g(t, l),
                s = null != _ ? P(_, e, a ? r : null) : null,
                {
                    bot_permissions_changed: c,
                    integration_installed: p,
                    project: R,
                } = (await (0, h.i)(t, () => (0, d.U1)(t))).body,
                A = e ? R.preview_application_id : R.application_id;
            if (null != A) {
                let n = g(t, { integrationInstalled: p, botPermissionsChanged: c });
                if (A !== _ || null == s) await P(A, e, u ? n : null);
                else {
                    await s;
                    let t = e && !C(r) && C(n);
                    u && (!a || t) && v(A, e, n);
                }
            }
        },
    },
);
