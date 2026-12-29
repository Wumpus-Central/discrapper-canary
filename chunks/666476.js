u(321073);
var n = u(255438);
let t = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]),
    a = new Set([
        "audio/mpeg",
        "audio/mp4",
        "audio/wav",
        "audio/x-wav",
        "audio/ogg",
        "audio/webm",
        "audio/aac",
        "audio/flac",
    ]),
    o = new Set(["video/mp4", "video/webm", "video/quicktime"]);
function p(e) {
    return t.has(e) ? 5242880 : 0x3200000;
}
function d(e) {
    return (0, n.up)(e, { useKibibytes: !0, useSpace: !0 });
}
u.d(
    i,
    {},
    {
        Ju: p,
        Oq: function (e, i) {
            return e <= p(i);
        },
        TG: function (e, i) {
            let u = [],
                n = [],
                p = [],
                d = [];
            for (let c of e) {
                if (null != c.id && i(c.id)) {
                    if (null != c.id && t.has(c.content_type)) {
                        u.push(c);
                        continue;
                    }
                    if (null != c.id && o.has(c.content_type)) {
                        n.push(c);
                        continue;
                    }
                    if (null != c.id && a.has(c.content_type)) {
                        p.push(c);
                        continue;
                    }
                }
                d.push(c);
            }
            return { inlineImages: u, inlineVideos: n, inlineAudios: p, otherAttachments: d };
        },
        XB: t,
        aI: 5242880,
        ap: 2097152,
        id: d,
        km: 0x3200000,
        o2: 36e5,
        sM: d,
        xQ: 4194304,
    },
);
