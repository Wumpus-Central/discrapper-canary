var r,
    l = n(258576),
    i = n(146587),
    s =
        (((r = {}).PUBLISH_APPROVAL_REQUIRED = "publish-approval-required"),
        (r.PUBLISH_ENROLL_APPROVAL_REQUIRED = "publish-enroll-approval-required"),
        (r.PUBLISH_LINK_APPROVAL_REQUIRED = "publish-link-approval-required"),
        (r.NO_PREVIEW = "no-preview"),
        (r.MISSING_MANAGE_SERVER = "missing-manage-server"),
        (r.MISSING_MANAGE_CHANNELS = "missing-manage-channels"),
        r);
n.d(
    t,
    {},
    {
        k: s,
        t: function (e, t) {
            switch (e) {
                case "publish-approval-required":
                    return {
                        title: t?.title ?? i.intl.string(l.default["5qiUbF"]),
                        body: t?.body ?? i.intl.string(l.default["8kdvyn"]),
                        action: i.intl.string(l.default.z25acw),
                        cancel: i.intl.string(i.t["ETE/oC"]),
                    };
                case "publish-enroll-approval-required":
                    return {
                        title: t?.title ?? i.intl.string(l.default.UO6m21),
                        body: t?.body ?? i.intl.string(l.default.THVBXs),
                        action: i.intl.string(l.default.z25acw),
                        cancel: i.intl.string(i.t["ETE/oC"]),
                    };
                case "publish-link-approval-required":
                    return {
                        title: t?.title ?? i.intl.string(l.default["6yJrna"]),
                        body: t?.body ?? i.intl.string(l.default.XFjPBA),
                        action: i.intl.string(l.default.z25acw),
                        cancel: i.intl.string(i.t["ETE/oC"]),
                    };
                case "no-preview":
                    return {
                        title: i.intl.string(l.default.ZNGLFE),
                        body: i.intl.string(l.default.ffxKGK),
                        action: i.intl.string(l.default["/omTNx"]),
                    };
                case "missing-manage-server":
                    return {
                        title: i.intl.string(l.default.qpffbI),
                        body: t?.body ?? "",
                        action: i.intl.string(i.t.BddRzS),
                    };
                case "missing-manage-channels":
                    return {
                        title: i.intl.string(l.default.qpffbI),
                        body: t?.body ?? "",
                        action: i.intl.string(l.default.dVtQRH),
                        cancel: i.intl.string(i.t["ETE/oC"]),
                    };
            }
        },
    },
);
