var i = n(855986),
    t = n(627363),
    u = n(260498);
let c = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
n.d(
    l,
    {},
    {
        Ay: function (e) {
            let l = (0, i.bG)([u.Ay], () => u.Ay.getProject(e)?.preview_application_id, [e]),
                { data: n } = (0, t.YY)(l);
            return {
                iconURL: n?.getIconURL(160) ?? null,
                description: n?.description ?? "",
                coverURL: n?.getCoverImageURL(720) ?? null,
            };
        },
        En: ["png", "jpg", "jpeg", "gif", "webp"],
        Q0: 2097152,
        tr: c,
    },
);
