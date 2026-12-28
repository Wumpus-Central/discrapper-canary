var r = n(73153),
    l = n(975189);
n.d(
    t,
    {},
    {
        G: {
            preview_activities(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_PREVIEW_ACTIVITIES_SET",
                    projectId: n,
                    entries: e.entries.map((e) => ({ userId: e.user_id, activity: e.activity })),
                });
            },
        },
        I: function (e, t) {
            let n = (0, l.KY)(e);
            return null != n && n.sendPreviewActivity(t);
        },
    },
);
