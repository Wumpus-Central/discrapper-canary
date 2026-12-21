var i,
    r = n(215380),
    l = n(146587),
    a =
        (((i = {}).PUBLISH_APPROVAL_REQUIRED = "publish-approval-required"),
        (i.PUBLISH_ENROLL_APPROVAL_REQUIRED = "publish-enroll-approval-required"),
        (i.PUBLISH_LINK_APPROVAL_REQUIRED = "publish-link-approval-required"),
        (i.NO_PREVIEW = "no-preview"),
        (i.MISSING_MANAGE_SERVER = "missing-manage-server"),
        (i.MISSING_MANAGE_CHANNELS = "missing-manage-channels"),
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
                        title: t?.title ?? l.intl.string(r.default["5qiUbF"]),
                        body: t?.body ?? l.intl.string(r.default["8kdvyn"]),
                        action: l.intl.string(r.default.z25acw),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
                case "publish-enroll-approval-required":
                    return {
                        title: t?.title ?? l.intl.string(r.default.UO6m21),
                        body: t?.body ?? l.intl.string(r.default.THVBXs),
                        action: l.intl.string(r.default.z25acw),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
                case "publish-link-approval-required":
                    return {
                        title: t?.title ?? l.intl.string(r.default["6yJrna"]),
                        body: t?.body ?? l.intl.string(r.default.XFjPBA),
                        action: l.intl.string(r.default.z25acw),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
                case "no-preview":
                    return {
                        title: l.intl.string(r.default.ZNGLFE),
                        body: l.intl.string(r.default.ffxKGK),
                        action: l.intl.string(r.default["/omTNx"]),
                    };
                case "missing-manage-server":
                    return {
                        title: l.intl.string(r.default.qpffbI),
                        body: t?.body ?? "",
                        action: l.intl.string(l.t.BddRzS),
                    };
                case "missing-manage-channels":
                    return {
                        title: l.intl.string(r.default.qpffbI),
                        body: t?.body ?? "",
                        action: l.intl.string(r.default.dVtQRH),
                        cancel: l.intl.string(l.t["ETE/oC"]),
                    };
            }
        },
    },
);
