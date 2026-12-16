var l = n(51906),
    i = n(620632),
    _ = n(73153),
    u = n(803306),
    a = n(382483),
    o = n(385113),
    r = n(91242),
    s = n(201718),
    c = n(287809),
    p = n(517244),
    d = n(513845),
    E = n(233470),
    A = n(260498),
    R = n(694233),
    h = n(385081),
    w = n(722701),
    I = n(652215);
async function f(t, e) {
    let { guildId: n, alsoRemovePreviewBot: l, deleteChannels: _ } = e;
    try {
        return await i.Bo.post({
            url: I.Rsh.CONJURE_PROJECT_UNPUBLISH(t),
            body: { guild_id: n, also_remove_preview_bot: l, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, E.GO)(t);
    }
}
async function v(t, e, n) {
    (_.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: t }),
        await Promise.all([(0, E.$N)(t), (0, a.un)(t, { force: !0 }).catch(() => {})]),
        n && (e ? (0, p.k)(t) : (0, d.R2)(t, { refresh: !0 })));
    let l = c.default.getCurrentUser()?.id;
    null != l &&
        null != o.A.getConfig(t) &&
        (async function (t) {
            try {
                await s.A.fetchUserApplicationIdentitiesWithProfiles(t);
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
        YI: f,
        _b: function (t) {
            return v(t, !0, !1);
        },
        qt: async function (t) {
            let e = t.id,
                n = "guild" === t.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await f(e, n).catch(() => null);
            if (l?.ok !== !0) return !1;
            let i = w.A.getPublishStatus(e);
            null != i &&
                _.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: e,
                    publishState: "not_live",
                    surface: i.surface,
                    previewAppChannels: i.previewAppChannels,
                    previewDevicePermissions: i.previewDevicePermissions,
                    views:
                        null == i.views
                            ? null
                            : {
                                  ...i.views,
                                  mounts: { activity: null, voiceChannel: null, appChannels: [] },
                                  placed: !1,
                                  missingViews: [],
                              },
                });
            let a = c.default.getCurrentUser()?.id;
            return (null != a && (0, u.eO)(a).catch(() => {}), !0);
        },
        tZ: async function (t, e) {
            let { isPreview: n } = e,
                i = A.Ay.getProject(t),
                _ = null == i ? null : n ? i.preview_application_id : i.application_id,
                u = !n || r.A.getAllFrames().some((t) => t.applicationId === _),
                a = null != _ ? v(_, n, u) : null;
            (0, l.yO)(a);
            let o = await (0, R.i)(t, () => (0, E.U1)(t)),
                s = n ? o.body.project.preview_application_id : o.body.project.application_id;
            if (null != s)
                if (s !== _ || null == a) {
                    let t = !n || r.A.getAllFrames().some((t) => t.applicationId === s);
                    await v(s, n, t);
                } else await a;
        },
    },
);
