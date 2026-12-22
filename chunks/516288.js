var i,
    l = n(215380),
    r = n(146587),
    a =
        (((i = {}).PUBLISH_APPROVAL_REQUIRED = "publish-approval-required"),
        (i.PUBLISH_ENROLL_APPROVAL_REQUIRED = "publish-enroll-approval-required"),
        (i.PUBLISH_LINK_APPROVAL_REQUIRED = "publish-link-approval-required"),
        (i.NO_PREVIEW = "no-preview"),
        (i.MISSING_MANAGE_SERVER = "missing-manage-server"),
        (i.MISSING_MANAGE_CHANNELS = "missing-manage-channels"),
        (i.PUBLISH_FAILED = "publish-failed"),
        i);
n.d(
    t,
    {},
    {
        k: a,
        t: function (e, t) {
            switch (e) {
                case "publish-approval-required":
                    return {
                        title: t?.title ?? r.intl.string(l.default["5qiUbF"]),
                        body: t?.body ?? r.intl.string(l.default["8kdvyn"]),
                        action: r.intl.string(l.default.z25acw),
                        cancel: r.intl.string(r.t["ETE/oC"]),
                    };
                case "publish-enroll-approval-required":
                    return {
                        title: t?.title ?? r.intl.string(l.default.UO6m21),
                        body: t?.body ?? r.intl.string(l.default.THVBXs),
                        action: r.intl.string(l.default.z25acw),
                        cancel: r.intl.string(r.t["ETE/oC"]),
                    };
                case "publish-link-approval-required":
                    return {
                        title: t?.title ?? r.intl.string(l.default["6yJrna"]),
                        body: t?.body ?? r.intl.string(l.default.XFjPBA),
                        action: r.intl.string(l.default.z25acw),
                        cancel: r.intl.string(r.t["ETE/oC"]),
                    };
                case "no-preview":
                    return {
                        title: r.intl.string(l.default.ZNGLFE),
                        body: r.intl.string(l.default.ffxKGK),
                        action: r.intl.string(l.default["/omTNx"]),
                    };
                case "missing-manage-server":
                    return {
                        title: r.intl.string(l.default.qpffbI),
                        body: t?.body ?? "",
                        action: r.intl.string(r.t.BddRzS),
                    };
                case "missing-manage-channels":
                    return {
                        title: r.intl.string(l.default.qpffbI),
                        body: t?.body ?? "",
                        action: r.intl.string(l.default.dVtQRH),
                        cancel: r.intl.string(r.t["ETE/oC"]),
                    };
                case "publish-failed":
                    return {
                        title: r.intl.string(l.default["9fmb/7"]),
                        body: t?.body ?? r.intl.string(l.default.gMWZeG),
                        action: r.intl.string(r.t.BddRzS),
                    };
            }
        },
    },
);
