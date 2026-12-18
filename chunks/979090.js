(r(323874), r(14289), r(35956), r(134528), r(947204), r(321073));
var s = r(155718),
    n = r(257249),
    a = r(661191),
    l = r(952604),
    i = r(665043),
    u = r(275586),
    d = r(340724);
let o = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    avif: "image/avif",
    apng: "image/apng",
    bmp: "image/bmp",
    svg: "image/svg+xml",
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
    m4v: "video/mp4",
    ogv: "video/ogg",
};
function c(e) {
    return null != e.contentType && "application/octet-stream" !== e.contentType
        ? e.contentType
        : (o[e.filename.split(".").at(-1)?.toLowerCase() ?? ""] ?? e.contentType);
}
function p(e) {
    try {
        let t = new URL(e);
        if ("https:" !== t.protocol && "http:" !== t.protocol) return;
        return `${t.origin}${t.pathname}`;
    } catch {
        return;
    }
}
function h(e) {
    let t = [];
    for (let r of e) {
        let s =
                null == r.attachmentId && null == r.normalizedUrl && "attachment" !== r.source.kind
                    ? e.filter(
                          (e) =>
                              "attachment" === e.source.kind &&
                              e.filename === r.filename &&
                              (null == e.width || null == r.width || e.width === r.width) &&
                              (null == e.height || null == r.height || e.height === r.height),
                      )
                    : [],
            n = r.attachmentId;
        null == n &&
            ("attachment" === r.source.kind
                ? (n = r.source.attachmentId)
                : 1 === s.length && (n = s[0].source.attachmentId));
        let { normalizedUrl: a, ...l } = r,
            i = null == a ? void 0 : p(a),
            u = { ...l, ...(null == n ? {} : { attachmentId: n }), ...(null == i ? {} : { normalizedUrl: i }) },
            d = t.findIndex(
                (e) => (null != n && e.attachmentId === n) || (null != i && e.normalizedUrl === i) || e.id === r.id,
            );
        if (-1 === d) t.push(u);
        else {
            let e = t[d],
                r = {
                    ...u,
                    ...Object.fromEntries(
                        Object.entries(e).filter((e) => {
                            let [, t] = e;
                            return null != t;
                        }),
                    ),
                };
            ((r.contentType = c(r)), (t[d] = r));
        }
    }
    return t;
}
function f(e) {
    let t;
    return (
        (t = "images" in e && null != e.images ? e.images : null == e.image ? [] : [e.image]),
        (null != e.video ? [e.video] : [...t, e.thumbnail]).flatMap((e) =>
            null == e
                ? []
                : [
                      {
                          ...e,
                          contentType: e.contentType ?? e.content_type ?? void 0,
                          proxyURL: e.proxyURL ?? e.proxy_url,
                          placeholderVersion: e.placeholderVersion ?? e.placeholder_version,
                      },
                  ],
        )
    );
}
r.d(
    t,
    {},
    {
        Gt: function (e) {
            var t;
            if (e.author?.id !== l.CH || (0, i.YJ)(e)) return;
            let r = (t = e.timestamp) instanceof Date ? t.getTime() : "number" == typeof t ? t : Date.parse(t ?? ""),
                o = Number.isFinite(r) ? r : a.default.extractTimestamp(e.id),
                g = { channelId: e.channel_id, messageId: e.id, createdAt: o, authorId: e.author.id },
                m = [...(0, n.p4)(e.components ?? []).values()],
                v = [],
                b = e.attachments ?? [],
                k = function (e, t, r) {
                    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                        n = (function (e) {
                            try {
                                let t = new URL(e),
                                    r = /^\/(?:ephemeral-)?attachments\/\d+\/(\d+)\/([^/]+)$/.exec(t.pathname),
                                    s = decodeURIComponent(t.pathname.split("/").at(-1) ?? "");
                                return { attachmentId: r?.[1], filename: "" === s ? void 0 : s };
                            } catch {
                                return {};
                            }
                        })(e),
                        a = p(e),
                        l = b.find((t) => {
                            let { id: r, filename: s, url: l, proxy_url: i } = t;
                            return (
                                n.attachmentId === r ||
                                e === `attachment://${s}` ||
                                (null != a && (p(l) === a || p(i) === a))
                            );
                        }),
                        i = l?.id ?? n.attachmentId,
                        u = l?.filename ?? s.filename ?? n.filename ?? "Attachment";
                    v.push({
                        ...g,
                        id:
                            i ??
                            (function (e) {
                                switch (e.kind) {
                                    case "embed":
                                        return `embed:${e.embedIndex}:${e.mediaIndex}`;
                                    case "attachment":
                                        return e.attachmentId;
                                    case "gallery":
                                        return `${e.componentId}:${e.itemIndex}`;
                                    case "thumbnail":
                                        return `${e.componentId}:thumbnail`;
                                    case "file":
                                        return `${e.componentId}:0`;
                                }
                            })(t),
                        attachmentId: i,
                        normalizedUrl: null == i ? a : void 0,
                        source: t,
                        filename: u,
                        contentType: c({ filename: u, contentType: l?.content_type ?? r.contentType }),
                        size: l?.size ?? s.size,
                        width: l?.width ?? r.width,
                        height: l?.height ?? r.height,
                        durationSeconds: l?.duration_secs,
                        spoiler: s.spoiler ?? l?.filename.startsWith("SPOILER_") ?? !1,
                    });
                };
            for (let e of m)
                if (e.type === s.I5.MEDIA_GALLERY)
                    for (let [t, r] of e.items.entries())
                        k(r.media.url, { kind: "gallery", componentId: e.id, itemIndex: t }, r.media, {
                            spoiler: r.spoiler,
                        });
                else
                    e.type === s.I5.FILE
                        ? k(e.file.url, { kind: "file", componentId: e.id }, e.file, {
                              filename: e.name ?? void 0,
                              size: e.size ?? void 0,
                              spoiler: e.spoiler,
                          })
                        : e.type === s.I5.THUMBNAIL &&
                          k(e.media.url, { kind: "thumbnail", componentId: e.id }, e.media, { spoiler: e.spoiler });
            for (let [t, r] of (e.embeds ?? []).entries())
                for (let [e, s] of f(r).entries())
                    k(
                        s.url,
                        { kind: "embed", embedIndex: t, mediaIndex: e },
                        { contentType: s.contentType, width: s.width, height: s.height },
                    );
            for (let e of b)
                k(
                    e.url,
                    { kind: "attachment", attachmentId: e.id },
                    { contentType: e.content_type, width: e.width, height: e.height },
                    { filename: e.filename, size: e.size },
                );
            if (0 === v.length) return;
            let I = e.content?.trim() ?? "",
                A = (function (e) {
                    let t = e
                        .flatMap((e) => (e.type === s.I5.TEXT_DISPLAY ? e.content.split("\n") : []))
                        .map((e) => e.trim())
                        .filter(Boolean);
                    function r(e) {
                        let t = e
                            .replace(/^#{1,6}\s+/, "")
                            .replace(/^-#\s+/, "")
                            .replace(/\*\*/g, "");
                        return /^(?:Harness|Model|Started|Task started)\b|^<t:|^(?:Result|Summary)\s*:?$/i.test(t);
                    }
                    let n = t.findIndex((e) => {
                            let t = e.replace(/^#{1,6}\s+/, "");
                            return (
                                null != (0, u.q1)(t) || null != (0, d.RS)(/^\[[^\]]+\]\(([^)]+)\)/.exec(t)?.[1] ?? "")
                            );
                        }),
                        a = t.findIndex((e) => /^#{1,6}\s+/.test(e) && !r(e)),
                        l = n;
                    if (
                        (-1 === l && (l = a),
                        -1 === l && (l = t.findIndex((e) => !r(e) && !e.startsWith("-#"))),
                        -1 === l)
                    )
                        return "";
                    let i = t[l].replace(/^#{1,6}\s+/, ""),
                        o = i.slice((0, u.q1)(i)?.length ?? 0),
                        c = t.slice(l + 1),
                        p = c.find((e) => /^>\s*\S/.test(e)) ?? c.find((e) => !r(e) && !e.startsWith("-#"));
                    return [o, p?.replace(/^>\s*/, "")].filter(Boolean).join("\n");
                })(m);
            return {
                ...g,
                caption: ("" !== A ? A : I).slice(0, 500),
                captionSource: "" !== A ? "component" : "content",
                artifacts: h(v),
            };
        },
        MR: f,
        TM: function (e) {
            return /^(?:image|video)\//.test(c(e) ?? "");
        },
        k3: c,
        tk: h,
    },
);
