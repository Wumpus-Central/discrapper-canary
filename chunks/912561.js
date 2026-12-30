var l = n(73153),
    a = n(722701),
    u = n(811587),
    i = n(505807);
n.d(
    e,
    {},
    {
        O: function (t, e) {
            let n = a.A.getPublishStatus(t),
                r =
                    null != n &&
                    (0, u.lE)(n.publishState) &&
                    null != n.views &&
                    null == n.views.requestedAppLauncher &&
                    !(0, i.T)(n.views, e);
            l.h.dispatch({
                type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
                projectId: t,
                placement: r ? null : { activity: e.activity, voiceChannel: e.voiceChannel },
                baseRequestedAppLauncher: n?.views?.requestedAppLauncher ?? null,
            });
        },
    },
);
