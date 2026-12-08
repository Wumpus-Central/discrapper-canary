var l = t(855986),
    i = t(627363),
    u = t(260498);
let r = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
t.d(
    n,
    {},
    {
        Ay: function (e) {
            let n = (0, l.bG)([u.Ay], () => u.Ay.getProject(e)?.preview_application_id, [e]),
                { data: t } = (0, i.YY)(n);
            return {
                iconURL: t?.getIconURL(160) ?? null,
                description: t?.description ?? "",
                coverURL: t?.getCoverImageURL(720) ?? null,
            };
        },
        En: ["png", "jpg", "jpeg", "gif", "webp"],
        Q0: 2097152,
        tr: r,
    },
);
