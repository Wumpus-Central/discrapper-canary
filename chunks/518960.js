var r = i(367513),
    n = i(138399),
    a = i(732276),
    l = i(16407),
    o = i(48325),
    s = i(111542),
    d = i(149468),
    m = i(628983),
    p = i(795129),
    u = i(553625),
    E = i(409481),
    _ = i(274652),
    h = i(346293),
    c = i(458914),
    f = i(522602),
    g = i(287809),
    A = i(129230),
    I = i(453771),
    T = i(125584),
    y = i(927578),
    S = i(292348),
    P = i(382287),
    U = i(652215),
    C = i(381941),
    w = i(682901),
    L = i(146587);
function z(e, t, i) {
    let r = g.default.getCurrentUser(),
        n = e.guild_id,
        a = I.o2(n),
        o = (0, E.C)(a),
        s = Array.from(t).map((e) => e.size),
        m = Array.from(t).map((e) => (null != e.type ? e.type : "unknown")),
        p = s.reduce((e, t) => e + t, 0),
        _ = s.length > 0 ? Math.max(...s) : 0,
        c = s.length;
    if (
        ((0, d.zV)(U.HAw.FILE_UPLOAD_ALERT_VIEWED, {
            channel_id: e.id,
            guild_id: n,
            alert_type: _ > o && !(0, y.YE)(r, w.PremiumTypes.TIER_2) ? u.Y.NITRO_UPSELL : u.Y.OVER_MAX_SIZE,
            num_attachments: c,
            total_attachment_size: p,
            has_image: m.some((e) => e.startsWith("image/")),
            has_video: m.some((e) => e.startsWith("video/")),
            is_premium: (0, y.YE)(r, w.PremiumTypes.TIER_2),
        }),
        _ > o)
    ) {
        let t = i?.reduce((e, t) => e + t, 0);
        ((0, d.zV)(
            U.HAw.FILE_SIZE_LIMIT_EXCEEDED,
            (0, h.s)({
                channelId: e.id,
                guildId: n,
                userIndividualFileSizeLimit: a,
                numAttachments: c,
                preCompressionFileSizes: s,
                preCompressionAggregateSize: p,
                postCompressionFileSizes: i,
                postCompressionAggregateSize: t,
                attachmentMimeTypes: m,
                errorType: C.ty.UPLOAD_ATTACHMENT_MAX_SIZE_ERROR,
            }),
        ),
            (0, l.openUploadError)({
                title: L.intl.string(L.t["/tGlcj"]),
                help: (0, P.WQ)(r, n, o),
                showPremiumUpsell: !(0, y.YE)(r, w.PremiumTypes.TIER_2),
                fileSize: _,
                effectiveMaxSize: o,
            }));
        return;
    }
    (0, l.openUploadError)({
        title: L.intl.string(L.t["/tGlcj"]),
        help: L.intl.formatToPlainString(L.t.tUOJdH, {
            maxSize: I.Hb((0, S.jS)({ location: "showUploadFileSizeExceededError" })),
        }),
    });
}
i.d(
    t,
    {},
    {
        R: async function (e, t, i) {
            let {
                filesMetadata: d,
                requireConfirm: u = !0,
                isThumbnail: E = !1,
                origin: h,
            } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
            if (e.length < 1) return;
            if (null != d && d.length !== e.length) throw Error("Unexpected mismatch between files and file metadata");
            let g = t.getGuildId(),
                I = Array.from(e),
                y = I.map((e) => ({ originalContentType: e.type, preCompressionSize: e.size }));
            if (
                (await Promise.resolve(),
                (0, T.WA)(
                    y.map((e) => {
                        let { preCompressionSize: t } = e;
                        return t;
                    }),
                ),
                (await Promise.all(I.map(async (e) => !(e.size > 0) && (await (0, p._)(e)) === 0))).some(Boolean))
            )
                return void (0, l.openUploadError)({
                    title: L.intl.string(L.t.B3vFdU),
                    help: L.intl.string(L.t["9ZpT2C"]),
                });
            let S = I.map((e, t) => ({
                    file: e,
                    platform: _.x.WEB,
                    isThumbnail: E,
                    origin: h,
                    compressionMetadata: y[t],
                    ...d?.[t],
                })),
                w = await Promise.all(S.map(s.N)),
                R = w.map((e) => e.file);
            if ((0, P.fJ)({ files: R, guildId: g })) return void z(t, R);
            if (f.A.getUploadCount(t.id, i) + w.length > 10) {
                ((0, l.openUploadError)({
                    title: L.intl.string(L.t.wOr6hB),
                    help: L.intl.formatToPlainString(L.t["qqyp/e"], { limit: 10 }),
                }),
                    A.default.track(U.HAw.UPLOAD_FILE_LIMIT_ERROR, {
                        existing_count: f.A.getUploadCount(t.id, i),
                        new_count: w.length,
                    }));
                return;
            }
            if (
                ((t.type !== U.rbe.GUILD_VOICE && t.type !== U.rbe.GUILD_STAGE_VOICE) ||
                    m.A.getChatOpen(t.id) ||
                    r.A.updateChatOpen(t.id, !0),
                u)
            )
                a.A.addFiles({ files: w, channelId: t.id, draftType: i });
            else {
                let e = w.map((e) => new o.bK(e, t.id));
                n.A.sendMessage(t.id, { content: "", tts: !1, invalidEmojis: [], validNonShortcutEmojis: [] }, void 0, {
                    eagerDispatch: !1,
                    attachmentsToUpload: e,
                    location: C.Hx.INSTANT_UPLOAD,
                    onAttachmentUploadError: (e, i, r) => {
                        (0, c.k)({ file: e, guildId: t.getGuildId(), analyticsLocations: [], code: i, reason: r });
                    },
                });
            }
        },
        V: z,
    },
);
