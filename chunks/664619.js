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
    d = e(694233),
    E = e(385081),
    R = e(722701),
    h = e(814662),
    A = e(652215);
async function I(n, t) {
    let { guildId: e, alsoRemovePreviewBot: i, deleteChannels: _ } = t;
    try {
        return await l.Bo.post({
            url: A.Rsh.CONJURE_PROJECT_UNPUBLISH(n),
            body: { guild_id: e, also_remove_preview_bot: i, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, c.GO)(n);
    }
}
function w(n, t) {
    return (0, h.Qq)(p.Ay.getIntegrationStatus(n)) ? { integrationInstalled: !0, botPermissionsChanged: !1 } : t;
}
async function f(n, t, e) {
    (i.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: n }),
        await Promise.all([(0, c.$N)(n), (0, u.un)(n, { force: !0 }).catch(() => {})]),
        null !== e && v(n, t, e));
}
function v(n, t, e) {
    t ? P(e) && (0, r.k)(n) : (0, s.R2)(n);
}
function P(n) {
    return n?.integrationInstalled === !0 && !n.botPermissionsChanged;
}
e.d(
    t,
    {},
    {
        Is: function (n, t, e) {
            (0, E.Hy)(n, {
                location: "publish",
                code: E.xf.PUBLISH_FAILED,
                message: `publish${e ? "-preview" : ""} failed`,
                details: t,
                isPreview: e,
            });
        },
        YI: I,
        _b: function (n) {
            return f(n, !0, null);
        },
        qt: async function (n) {
            let t = n.id,
                e = "guild" === n.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await I(t, e).catch(() => null);
            if (l?.ok !== !0) return !1;
            let u = R.A.getPublishStatus(t);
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
                r = w(n, l),
                s = null != _ ? f(_, e, a ? r : null) : null,
                {
                    bot_permissions_changed: E,
                    integration_installed: R,
                    project: h,
                } = (await (0, d.i)(n, () => (0, c.U1)(n))).body,
                A = e ? h.preview_application_id : h.application_id;
            if (null != A) {
                let t = w(n, { integrationInstalled: R, botPermissionsChanged: E });
                if (A !== _ || null == s) await f(A, e, u ? t : null);
                else {
                    await s;
                    let n = e && !P(r) && P(t);
                    u && (!a || n) && v(A, e, t);
                }
            }
        },
    },
);
