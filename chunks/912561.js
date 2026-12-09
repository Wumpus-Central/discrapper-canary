var t = e(73153),
    a = e(722701),
    i = e(811587),
    u = e(505807);
e.d(
    l,
    {},
    {
        O: function (n, l) {
            let e = a.A.getPublishStatus(n),
                r = null != e && (0, i.l)(e.publishState) && null != e.views && !(0, u.T)(e.views, l);
            t.h.dispatch({
                type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
                projectId: n,
                placement: r ? null : { activity: l.activity, voiceChannel: l.voiceChannel },
            });
        },
    },
);
