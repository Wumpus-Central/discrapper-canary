n.d(t, { k: () => T });
var i = n(139033),
    r = n(149468),
    a = n(488004),
    s = n(287809),
    l = n(453771),
    o = n(125584),
    d = n(474090),
    c = n(553625),
    u = n(409481),
    _ = n(346293),
    E = n(292348),
    A = n(652215),
    f = n(146587);
function h(e) {
    return e.reduce((e, t) => e + t, 0);
}
function I(e) {
    return e.items?.[0]?.channelId ?? null;
}
var p = n(381941),
    m = n(682901),
    g = n(344877);
function T(e) {
    let { file: t, guildId: n, code: T, reason: S } = e;
    if (void 0 === T) return !1;
    if (T === A.t02.ENTITY_TOO_LARGE) {
        let e,
            E,
            T,
            N = (0, l.o2)(n),
            C = (0, u.C)(N),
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
            A.HAw.FILE_SIZE_LIMIT_EXCEEDED,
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
            (0, r.zV)(A.HAw.FILE_UPLOAD_ALERT_VIEWED, {
                channel_id: I(t),
                guild_id: n,
                alert_type: c.Y.OVER_MAX_SIZE,
                num_attachments: O.numAttachments,
                total_attachment_size: t.currentSize > 0 ? t.currentSize : O.postCompressionAggregateSize,
                has_image: t.hasImage,
                has_video: t.hasVideo,
                is_premium: (0, d.YE)(s.default.getCurrentUser(), m.PremiumTypes.TIER_2),
            }));
        let R = (0, o.Db)(s.default.getCurrentUser(), "web.handleUploadMessageAttachmentsErrors"),
            y = f.t.fxEKdS;
        return (
            R && (y = g.default["pWVgH/"]),
            (0, i.A)({
                title: f.intl.string(f.t["/tGlcj"]),
                subtitle: f.intl.formatToPlainString(y, { maxSize: (0, l.Hb)(C) }),
            }),
            !0
        );
    }
    if (T === A.t02.TOO_MANY_ATTACHMENTS)
        return (
            (0, i.A)({
                title: f.intl.string(f.t.wOr6hB),
                subtitle: f.intl.formatToPlainString(f.t["qqyp/e"], { limit: 10 }),
            }),
            !0
        );
    if (T === A.t02.ENTITY_EMPTY)
        return ((0, i.A)({ title: f.intl.string(f.t.B3vFdU), subtitle: f.intl.string(f.t["9ZpT2C"]) }), !0);
    if (T === A.t02.INVALID_FILE_ASSET)
        return ((0, i.A)({ title: f.intl.string(f.t.B3vFdU), subtitle: f.intl.string(f.t.zMEjJg) }), !0);
    let N = (function (e) {
        let t = f.intl.string(f.t.B3vFdU);
        switch (e) {
            case A.t02.TOTAL_ATTACHMENT_SIZE_TOO_LARGE:
                return { title: t, body: f.intl.formatToPlainString(f.t.DYFPg2, { maxSizeMb: E.YK }) };
            case A.t02.CLOUD_UPLOAD_NOT_FOUND:
                return { title: t, body: f.intl.string(f.t.bQldfH) };
            case A.t02.INVALID_PERMISSIONS:
                return { title: t, body: f.intl.string(f.t.zl4Weq) };
            default:
                return null;
        }
    })(T);
    return null != N && ((0, i.A)({ title: N.title, subtitle: N.body }), !0);
}
