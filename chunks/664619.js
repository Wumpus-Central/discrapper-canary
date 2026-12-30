var t = l(51906),
    n = l(620632),
    a = l(73153),
    s = l(803306),
    r = l(382483),
    c = l(385113),
    u = l(91242),
    p = l(201718),
    o = l(287809),
    d = l(517244),
    _ = l(513845),
    h = l(233470),
    f = l(260498),
    v = l(951178),
    w = l(694233),
    A = l(369851),
    y = l(385081),
    P = l(722701),
    C = l(652215);
async function g(e, i) {
    let { guildId: l, alsoRemovePreviewBot: t, deleteChannels: a } = i;
    try {
        return await n.Bo.post({
            url: C.Rsh.CONJURE_PROJECT_UNPUBLISH(e),
            body: { guild_id: l, also_remove_preview_bot: t, delete_channels: a },
            rejectWithError: !1,
        });
    } finally {
        (0, h.GO)(e);
    }
}
async function I(e, i, l) {
    (a.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId: e }),
        await Promise.all([(0, h.$N)(e), (0, r.un)(e, { force: !0 }).catch(() => {})]),
        l && (i ? (0, d.k)(e) : (0, _.R2)(e, { refresh: !0, excludeLiveOverlay: !0 })));
    let t = o.default.getCurrentUser()?.id;
    null != t &&
        null != c.A.getConfig(e) &&
        (async function (e) {
            try {
                await p.A.fetchUserApplicationIdentitiesWithProfiles(e);
            } catch {}
        })(t);
}
l.d(
    i,
    {},
    {
        Is: function (e, i, l) {
            (0, y.Hy)(e, {
                location: "publish",
                code: y.xf.PUBLISH_FAILED,
                message: `publish${l ? "-preview" : ""} failed`,
                details: i,
                isPreview: l,
            });
        },
        YI: g,
        _b: function (e) {
            return I(e, !0, !1);
        },
        qt: async function (e) {
            let i = e.id,
                l = "guild" === e.install_scope ? { alsoRemovePreviewBot: !1 } : {},
                t = await g(i, l).catch(() => null);
            if (t?.ok !== !0) return !1;
            let n = P.A.getPublishStatus(i);
            null != n &&
                a.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: i,
                    publishState: "not_live",
                    surface: n.surface,
                    previewAppChannels: n.previewAppChannels,
                    previewDevicePermissions: n.previewDevicePermissions,
                    views:
                        null == n.views
                            ? null
                            : {
                                  ...n.views,
                                  mounts: { activity: null, voiceChannel: null, appChannels: [] },
                                  placed: !1,
                                  missingViews: [],
                              },
                });
            let r = o.default.getCurrentUser()?.id;
            return (null != r && (0, s.eO)(r).catch(() => {}), !0);
        },
        tZ: async function (e, i) {
            let { isPreview: l } = i,
                n = f.Ay.getProject(e),
                a = null == n ? null : l ? n.preview_application_id : n.application_id,
                s = !l || u.A.getAllFrames().some((e) => e.applicationId === a),
                r = null != a ? I(a, l, s) : null;
            (0, t.yO)(r);
            let c = await (0, w.i)(e, () => (0, h.U1)(e)),
                { project: p, share_links_enabled: o } = c.body;
            c.ok &&
                (0, v.O8)(p) &&
                !(0, v.Um)(p) &&
                ((0, v.XE)(p) || !0 === o) &&
                (!l || !(0, v._7)(p) || (p.supported_surfaces?.length ?? 0) === 0) &&
                (0, A.g)(e);
            let d = l ? p.preview_application_id : p.application_id;
            if (null != d)
                if (d !== a || null == r) {
                    let e = !l || u.A.getAllFrames().some((e) => e.applicationId === d);
                    await I(d, l, e);
                } else await r;
        },
    },
);
