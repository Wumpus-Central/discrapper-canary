var t = l(855986),
    i = l(627363),
    u = l(260498);
let r = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
l.d(
    n,
    {},
    {
        Ay: function (e) {
            let n = (0, t.bG)([u.Ay], () => u.Ay.getProject(e)?.preview_application_id, [e]),
                { data: l } = (0, i.YY)(n);
            return {
                iconURL: l?.getIconURL(160) ?? null,
                description: l?.description ?? "",
                coverURL: l?.getCoverImageURL(720) ?? null,
            };
        },
        En: ["png", "jpg", "jpeg", "gif", "webp"],
        Q0: 2097152,
        tr: r,
    },
);
