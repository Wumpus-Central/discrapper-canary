var i = n(855986),
    t = n(627363),
    a = n(287809),
    u = n(260498);
let c = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
n.d(
    l,
    {},
    {
        Ay: function (e) {
            let l = (0, i.bG)([u.Ay], () => u.Ay.getProject(e)?.preview_application_id, [e]),
                { data: n, isLoading: c } = (0, t.YY)(l),
                r = (0, i.bG)(
                    [a.default],
                    () => {
                        let e = null != l ? a.default.getUser(l) : void 0;
                        return e?.bot === !0 && null != e.avatar ? e.getAvatarURL(void 0, 160) : null;
                    },
                    [l],
                );
            return {
                iconURL: n?.getIconURL(160) ?? r,
                description: n?.description ?? "",
                coverURL: n?.getCoverImageURL(720) ?? null,
                loaded: null == l || (!0 !== c && null != n),
            };
        },
        En: ["png", "jpg", "jpeg", "gif", "webp"],
        Q0: 2097152,
        tr: c,
    },
);
