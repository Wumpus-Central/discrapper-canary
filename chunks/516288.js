var e,
    a = n(258576),
    l = n(792996),
    r =
        (((e = {}).PUBLISH_APPROVAL_REQUIRED = "publish-approval-required"),
        (e.PUBLISH_ENROLL_APPROVAL_REQUIRED = "publish-enroll-approval-required"),
        (e.NO_PREVIEW = "no-preview"),
        (e.MISSING_MANAGE_SERVER = "missing-manage-server"),
        (e.MISSING_MANAGE_CHANNELS = "missing-manage-channels"),
        e);
n.d(
    i,
    {},
    {
        k: r,
        t: function (t, i) {
            switch (t) {
                case "publish-approval-required":
                    return {
                        title: l.intl.string(a.default["5qiUbF"]),
                        body: l.intl.string(a.default["8kdvyn"]),
                        action: l.intl.string(a.default.z25acw),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
                case "publish-enroll-approval-required":
                    return {
                        title: l.intl.string(a.default.UO6m21),
                        body: l.intl.string(a.default.THVBXs),
                        action: l.intl.string(a.default.z25acw),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
                case "no-preview":
                    return {
                        title: l.intl.string(a.default.ZNGLFE),
                        body: l.intl.string(a.default.ffxKGK),
                        action: l.intl.string(a.default["/omTNx"]),
                    };
                case "missing-manage-server":
                    return { title: l.intl.string(a.default.qpffbI), body: i ?? "", action: l.intl.string(l.t.BddRzS) };
                case "missing-manage-channels":
                    return {
                        title: l.intl.string(a.default.qpffbI),
                        body: i ?? "",
                        action: l.intl.string(a.default.dVtQRH),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
            }
        },
    },
);
