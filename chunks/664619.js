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
    h = n(260498),
    A = n(951178),
    R = n(694233),
    w = n(369851),
    I = n(385081),
    f = n(722701),
    v = n(652215);
async function k(e, t) {
    let { guildId: n, alsoRemovePreviewBot: l, deleteChannels: _ } = t;
    try {
        return await i.Bo.post({
            url: v.Rsh.CONJURE_PROJECT_UNPUBLISH(e),
            body: { guild_id: n, also_remove_preview_bot: l, delete_channels: _ },
            rejectWithError: !1,
        });
    } finally {
        (0, E.GO)(e);
    }
}
async function O(e, t, n) {
    (_.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: e }),
        await Promise.all([(0, E.$N)(e), (0, a.un)(e, { force: !0 }).catch(() => {})]),
        n && (t ? (0, p.k)(e) : (0, d.R2)(e, { refresh: !0, excludeLiveOverlay: !0 })));
    let l = c.default.getCurrentUser()?.id;
    null != l &&
        null != o.A.getConfig(e) &&
        (async function (e) {
            try {
                await s.A.fetchUserApplicationIdentitiesWithProfiles(e);
            } catch {}
        })(l);
}
n.d(
    t,
    {},
    {
        Is: function (e, t, n) {
            (0, I.Hy)(e, {
                location: "publish",
                code: I.xf.PUBLISH_FAILED,
                message: `publish${n ? "-preview" : ""} failed`,
                details: t,
                isPreview: n,
            });
        },
        YI: k,
        _b: function (e) {
            return O(e, !0, !1);
        },
        qt: async function (e) {
            let t = e.id,
                n = "guild" === e.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                l = await k(t, n).catch(() => null);
            if (l?.ok !== !0) return !1;
            let i = f.A.getPublishStatus(t);
            null != i &&
                _.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: t,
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
        tZ: async function (e, t) {
            let { isPreview: n } = t,
                i = h.Ay.getProject(e),
                _ = null == i ? null : n ? i.preview_application_id : i.application_id,
                u = !n || r.A.getAllFrames().some((e) => e.applicationId === _),
                a = null != _ ? O(_, n, u) : null;
            (0, l.yO)(a);
            let o = await (0, R.i)(e, () => (0, E.U1)(e)),
                { project: s, share_links_enabled: c } = o.body;
            o.ok &&
                (0, A.O8)(s) &&
                !(0, A.Um)(s) &&
                ((0, A.XE)(s) || !0 === c) &&
                (!n || !(0, A._7)(s) || (s.supported_surfaces?.length ?? 0) === 0) &&
                (0, w.g)(e);
            let p = n ? s.preview_application_id : s.application_id;
            if (null != p)
                if (p !== _ || null == a) {
                    let e = !n || r.A.getAllFrames().some((e) => e.applicationId === p);
                    await O(p, n, e);
                } else await a;
        },
    },
);
