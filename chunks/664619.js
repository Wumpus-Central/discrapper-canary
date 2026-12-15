var l = n(620632),
    i = n(73153),
    _ = n(803306),
    u = n(382483),
    o = n(385113),
    a = n(91242),
    r = n(201718),
    s = n(287809),
    c = n(517244),
    p = n(513845),
    d = n(233470),
    E = n(260498),
    R = n(694233),
    h = n(385081),
    A = n(722701),
    w = n(652215);
async function I(t, e) {
    let { guildId: n, alsoRemovePreviewBot: i, deleteChannels: _ } = e;
    try {
        return await l.Bo.post({
            url: w.Rsh.CONJURE_PROJECT_UNPUBLISH(t),
            body: { guild_id: n, also_remove_preview_bot: i, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, d.GO)(t);
    }
}
async function f(t, e, n) {
    (i.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: t }),
        await Promise.all([(0, d.$N)(t), (0, u.un)(t, { force: !0 }).catch(() => {})]),
        n && (e ? (0, c.k)(t) : (0, p.R2)(t, { refresh: !0 })));
    let l = s.default.getCurrentUser()?.id;
    null != l &&
        null != o.A.getConfig(t) &&
        (async function (t) {
            try {
                await r.A.fetchUserApplicationIdentitiesWithProfiles(t);
            } catch {}
        })(l);
}
n.d(
    e,
    {},
    {
        Is: function (t, e, n) {
            (0, h.Hy)(t, {
                location: "publish",
                code: h.xf.PUBLISH_FAILED,
                message: `publish${n ? "-preview" : ""} failed`,
                details: e,
                isPreview: n,
            });
        },
        YI: I,
        _b: function (t) {
            return f(t, !0, !1);
        },
        qt: async function (t) {
            let e = t.id,
                n = "guild" === t.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await I(e, n).catch(() => null);
            if (l?.ok !== !0) return !1;
            let u = A.A.getPublishStatus(e);
            null != u &&
                i.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: e,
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
            let o = s.default.getCurrentUser()?.id;
            return (null != o && (0, _.eO)(o).catch(() => {}), !0);
        },
        tZ: async function (t, e) {
            let { isPreview: n } = e,
                l = E.Ay.getProject(t),
                i = null == l ? null : n ? l.preview_application_id : l.application_id,
                _ = !n || a.A.getAllFrames().some((t) => t.applicationId === i),
                u = null != i ? f(i, n, _) : null,
                o = await (0, R.i)(t, () => (0, d.U1)(t)),
                r = n ? o.body.project.preview_application_id : o.body.project.application_id;
            null != r && (r !== i || null == u ? await f(r, n, _) : await u);
        },
    },
);
