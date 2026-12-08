n.d(t, { k: () => I });
var i = n(139033),
    r = n(149468),
    a = n(488004),
    s = n(287809),
    l = n(453771),
    o = n(125584),
    d = n(409481),
    c = n(346293),
    u = n(292348),
    _ = n(652215),
    E = n(792996);
function A(e) {
    return e.reduce((e, t) => e + t, 0);
}
var f = n(381941),
    h = n(344877);
function I(e) {
    let { file: t, guildId: n, code: I, reason: p } = e;
    if (void 0 === I) return !1;
    if (I === _.t02.ENTITY_TOO_LARGE) {
        let e,
            u,
            I,
            m = (0, l.o2)(n),
            g = (0, d.C)(m),
            T =
                ((u = (e = t.items ?? []).map((e) => e.preCompressionSize)),
                {
                    preCompressionFileSizes: u,
                    postCompressionFileSizes: (I = e.map((e) => e.postCompressionSize ?? e.currentSize)),
                    preCompressionAggregateSize: t.totalPreCompressionSize > 0 ? t.totalPreCompressionSize : A(u),
                    postCompressionAggregateSize:
                        null != t.totalPostCompressionSize && t.totalPostCompressionSize > 0
                            ? t.totalPostCompressionSize
                            : A(I),
                    numAttachments: t.attachmentsCount > 0 ? t.attachmentsCount : e.length,
                });
        (0, r.zV)(
            _.HAw.FILE_SIZE_LIMIT_EXCEEDED,
            (0, c.s)({
                guildId: n,
                channelId: t.items?.[0]?.channelId ?? null,
                userIndividualFileSizeLimit: m,
                numAttachments: T.numAttachments,
                preCompressionFileSizes: T.preCompressionFileSizes,
                preCompressionAggregateSize: T.preCompressionAggregateSize,
                postCompressionFileSizes: T.postCompressionFileSizes,
                postCompressionAggregateSize: T.postCompressionAggregateSize,
                attachmentMimeTypes: null != t.items ? (0, a.p)(t.items) : [],
                errorType: p?.type ?? f.ty.ERROR_SOURCE_UNKNOWN,
            }),
        );
        let S = (0, o.Db)(s.default.getCurrentUser(), "web.handleUploadMessageAttachmentsErrors"),
            N = E.t.fxEKdS;
        return (
            S && (N = h.default["pWVgH/"]),
            (0, i.A)({
                title: E.intl.string(E.t["/tGlcj"]),
                subtitle: E.intl.formatToPlainString(N, { maxSize: (0, l.Hb)(g) }),
            }),
            !0
        );
    }
    if (I === _.t02.TOO_MANY_ATTACHMENTS)
        return (
            (0, i.A)({
                title: E.intl.string(E.t.wOr6hB),
                subtitle: E.intl.formatToPlainString(E.t["qqyp/e"], { limit: 10 }),
            }),
            !0
        );
    if (I === _.t02.ENTITY_EMPTY)
        return ((0, i.A)({ title: E.intl.string(E.t.B3vFdU), subtitle: E.intl.string(E.t["9ZpT2C"]) }), !0);
    if (I === _.t02.INVALID_FILE_ASSET)
        return ((0, i.A)({ title: E.intl.string(E.t.B3vFdU), subtitle: E.intl.string(E.t.zMEjJg) }), !0);
    let m = (function (e) {
        let t = E.intl.string(E.t.B3vFdU);
        switch (e) {
            case _.t02.TOTAL_ATTACHMENT_SIZE_TOO_LARGE:
                return { title: t, body: E.intl.formatToPlainString(E.t.DYFPg2, { maxSizeMb: u.YK }) };
            case _.t02.CLOUD_UPLOAD_NOT_FOUND:
                return { title: t, body: E.intl.string(E.t.bQldfH) };
            case _.t02.INVALID_PERMISSIONS:
                return { title: t, body: E.intl.string(E.t.zl4Weq) };
            default:
                return null;
        }
    })(I);
    return null != m && ((0, i.A)({ title: m.title, subtitle: m.body }), !0);
}
