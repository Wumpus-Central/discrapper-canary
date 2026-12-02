var e = r(28883),
    n = r(516288),
    l = r(373540);
r.d(
    o,
    {},
    {
        promptPublishApproval: function (p) {
            let o = p.includes("/enroll/") ? "enroll" : "publish";
            (0, e.d)(p, o) &&
                (0, l.A)(
                    "enroll" === o ? n.k.PUBLISH_ENROLL_APPROVAL_REQUIRED : n.k.PUBLISH_APPROVAL_REQUIRED,
                    void 0,
                    () => {
                        window.open(p, "_blank", "noopener,noreferrer");
                    },
                    "conjure-publish-approval",
                );
        },
    },
);
