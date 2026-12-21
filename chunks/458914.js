n.d(t, { k: () => T });
var i = n(139033),
    r = n(149468),
    a = n(488004),
    s = n(287809),
    l = n(453771),
    o = n(125584),
    d = n(474090),
    u = n(553625),
    c = n(409481),
    _ = n(346293),
    E = n(292348),
    f = n(652215),
    A = n(146587);
function h(e) {
    return e.reduce((e, t) => e + t, 0);
}
function I(e) {
    return e.items?.[0]?.channelId ?? null;
}
var p = n(381941),
    m = n(682901),
    g = n(132223);
function T(e) {
    let { file: t, guildId: n, code: T, reason: S } = e;
    if (void 0 === T) return !1;
    if (T === f.t02.ENTITY_TOO_LARGE) {
        let e,
            E,
            T,
            N = (0, l.o2)(n),
            C = (0, c.C)(N),
            O =
                ((E = (e = t.items ?? []).map((e) => e.preCompressionSize)),
                {
                    preCompressionFileSizes: E,
                    postCompressionFileSizes: (T = e.map((e) => e.postCompressionSize ?? e.currentSize)),
                    preCompressionAggregateSize: t.totalPreCompressionSize > 0 ? t.totalPreCompressionSize : h(E),
                    postCompressionAggregateSize:
                        null != t.totalPostCompressionSize && t.totalPostCompressionSize > 0
                            ? t.totalPostCompressionSize
                            : h(T),
                    numAttachments: t.attachmentsCount > 0 ? t.attachmentsCount : e.length,
                });
        ((0, r.zV)(
            f.HAw.FILE_SIZE_LIMIT_EXCEEDED,
            (0, _.s)({
                guildId: n,
                channelId: I(t),
                userIndividualFileSizeLimit: N,
                numAttachments: O.numAttachments,
                preCompressionFileSizes: O.preCompressionFileSizes,
                preCompressionAggregateSize: O.preCompressionAggregateSize,
                postCompressionFileSizes: O.postCompressionFileSizes,
                postCompressionAggregateSize: O.postCompressionAggregateSize,
                attachmentMimeTypes: null != t.items ? (0, a.p)(t.items) : [],
                errorType: S?.type ?? p.ty.ERROR_SOURCE_UNKNOWN,
            }),
        ),
            (0, r.zV)(f.HAw.FILE_UPLOAD_ALERT_VIEWED, {
                channel_id: I(t),
                guild_id: n,
                alert_type: u.Y.OVER_MAX_SIZE,
                num_attachments: O.numAttachments,
                total_attachment_size: t.currentSize > 0 ? t.currentSize : O.postCompressionAggregateSize,
                has_image: t.hasImage,
                has_video: t.hasVideo,
                is_premium: (0, d.YE)(s.default.getCurrentUser(), m.PremiumTypes.TIER_2),
            }));
        let R = (0, o.Db)(s.default.getCurrentUser(), "web.handleUploadMessageAttachmentsErrors"),
            y = A.t.fxEKdS;
        return (
            R && (y = g.default["pWVgH/"]),
            (0, i.A)({
                title: A.intl.string(A.t["/tGlcj"]),
                subtitle: A.intl.formatToPlainString(y, { maxSize: (0, l.Hb)(C) }),
            }),
            !0
        );
    }
    if (T === f.t02.TOO_MANY_ATTACHMENTS)
        return (
            (0, i.A)({
                title: A.intl.string(A.t.wOr6hB),
                subtitle: A.intl.formatToPlainString(A.t["qqyp/e"], { limit: 10 }),
            }),
            !0
        );
    if (T === f.t02.ENTITY_EMPTY)
        return ((0, i.A)({ title: A.intl.string(A.t.B3vFdU), subtitle: A.intl.string(A.t["9ZpT2C"]) }), !0);
    if (T === f.t02.INVALID_FILE_ASSET)
        return ((0, i.A)({ title: A.intl.string(A.t.B3vFdU), subtitle: A.intl.string(A.t.zMEjJg) }), !0);
    let N = (function (e) {
        let t = A.intl.string(A.t.B3vFdU);
        switch (e) {
            case f.t02.TOTAL_ATTACHMENT_SIZE_TOO_LARGE:
                return { title: t, body: A.intl.formatToPlainString(A.t.DYFPg2, { maxSizeMb: E.YK }) };
            case f.t02.CLOUD_UPLOAD_NOT_FOUND:
                return { title: t, body: A.intl.string(A.t.bQldfH) };
            case f.t02.INVALID_PERMISSIONS:
                return { title: t, body: A.intl.string(A.t.zl4Weq) };
            default:
                return null;
        }
    })(T);
    return null != N && ((0, i.A)({ title: N.title, subtitle: N.body }), !0);
}
