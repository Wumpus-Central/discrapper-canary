var l = e(620632),
    i = e(73153),
    _ = e(803306),
    u = e(382483),
    o = e(91242),
    a = e(287809),
    r = e(517244),
    s = e(513845),
    c = e(233470),
    p = e(260498),
    d = e(385081),
    E = e(722701),
    R = e(814662),
    h = e(652215);
async function A(n, t) {
    let { guildId: e, alsoRemovePreviewBot: i, deleteChannels: _ } = t;
    try {
        return await l.Bo.post({
            url: h.Rsh.CONJURE_PROJECT_UNPUBLISH(n),
            body: { guild_id: e, also_remove_preview_bot: i, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, c.GO)(n);
    }
}
function I(n, t) {
    return (0, R.Qq)(p.Ay.getIntegrationStatus(n)) ? { integrationInstalled: !0, botPermissionsChanged: !1 } : t;
}
async function w(n, t, e) {
    (i.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: n }),
        await Promise.all([(0, c.$N)(n), (0, u.un)(n, { force: !0 }).catch(() => {})]),
        null !== e && f(n, t, e));
}
function f(n, t, e) {
    t ? v(e) && (0, r.k)(n) : (0, s.R2)(n);
}
function v(n) {
    return n?.integrationInstalled === !0 && !n.botPermissionsChanged;
}
e.d(
    t,
    {},
    {
        Is: function (n, t, e) {
            (0, d.Hy)(n, {
                location: "publish",
                code: d.xf.PUBLISH_FAILED,
                message: `publish${e ? "-preview" : ""} failed`,
                details: t,
                isPreview: e,
            });
        },
        YI: A,
        _b: function (n) {
            return w(n, !0, null);
        },
        qt: async function (n) {
            let t = n.id,
                e = "guild" === n.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await A(t, e).catch(() => null);
            if (l?.ok !== !0) return !1;
            let u = E.A.getPublishStatus(t);
            null != u &&
                i.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: t,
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
            let o = a.default.getCurrentUser()?.id;
            return (null != o && (0, _.eO)(o).catch(() => {}), !0);
        },
        tZ: async function (n, t) {
            let { isPreview: e, install: l } = t,
                i = p.Ay.getProject(n),
                _ = null == i ? null : e ? i.preview_application_id : i.application_id,
                u = !e || o.A.getAllFrames().some((n) => n.applicationId === _),
                a = u && (!e || null != l),
                r = I(n, l),
                s = null != _ ? w(_, e, a ? r : null) : null,
                { bot_permissions_changed: d, integration_installed: E, project: R } = (await (0, c.U1)(n)).body,
                h = e ? R.preview_application_id : R.application_id;
            if (null != h) {
                let t = I(n, { integrationInstalled: E, botPermissionsChanged: d });
                if (h !== _ || null == s) await w(h, e, u ? t : null);
                else {
                    await s;
                    let n = e && !v(r) && v(t);
                    u && (!a || n) && f(h, e, t);
                }
            }
        },
    },
);
