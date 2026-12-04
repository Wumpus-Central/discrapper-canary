var i = n(155718),
    r = n(369392),
    a = n(731068);
n.d(
    t,
    {},
    {
        A: function e(t) {
            return (Array.isArray(t) ? t : [t])
                .flatMap((t) => {
                    let n = [];
                    switch (t.type) {
                        case i.I5.THUMBNAIL:
                            n = [t.media];
                            break;
                        case i.I5.MEDIA_GALLERY:
                            n = t.items.map((e) => e.media);
                            break;
                        case i.I5.FILE:
                            n = [t.file];
                            break;
                        default:
                            t.type;
                    }
                    return [...n, ...(0, r.H)(t).flatMap(e)];
                })
                .map((e) => ("proxy_url" in e ? (0, a.Uv)(e) : e));
        },
    },
);
