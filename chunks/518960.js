var r = i(367513),
    n = i(138399),
    l = i(608299),
    o = i(16407),
    a = i(48325),
    s = i(111542),
    p = i(149468),
    d = i(628983),
    m = i(795129),
    u = i(409481),
    f = i(274652),
    c = i(346293),
    g = i(458914),
    h = i(522602),
    E = i(287809),
    A = i(129230),
    I = i(453771),
    T = i(125584),
    _ = i(927578),
    y = i(292348),
    S = i(382287),
    C = i(652215),
    U = i(381941),
    w = i(682901),
    P = i(146587);
function z(e, t, i) {
    let r = E.default.getCurrentUser(),
        n = e.guild_id,
        l = I.o2(n),
        a = (0, u.C)(l),
        s = Array.from(t).map((e) => e.size),
        d = Array.from(t).map((e) => (null != e.type ? e.type : "unknown")),
        m = s.reduce((e, t) => e + t, 0),
        f = s.length > 0 ? Math.max(...s) : 0,
        g = s.length;
    if (f > a) {
        let t = i?.reduce((e, t) => e + t, 0);
        ((0, p.zV)(
            C.HAw.FILE_SIZE_LIMIT_EXCEEDED,
            (0, c.s)({
                channelId: e.id,
                guildId: n,
                userIndividualFileSizeLimit: l,
                numAttachments: g,
                preCompressionFileSizes: s,
                preCompressionAggregateSize: m,
                postCompressionFileSizes: i,
                postCompressionAggregateSize: t,
                attachmentMimeTypes: d,
                errorType: U.ty.UPLOAD_ATTACHMENT_MAX_SIZE_ERROR,
            }),
        ),
            (0, o.openUploadError)({
                title: P.intl.string(P.t["/tGlcj"]),
                help: (0, S.WQ)(r, n, a),
                showPremiumUpsell: !(0, _.YE)(r, w.PremiumTypes.TIER_2),
                fileSize: f,
                effectiveMaxSize: a,
            }));
        return;
    }
    (0, o.openUploadError)({
        title: P.intl.string(P.t["/tGlcj"]),
        help: P.intl.formatToPlainString(P.t.tUOJdH, {
            maxSize: I.Hb((0, y.jS)({ location: "showUploadFileSizeExceededError" })),
        }),
    });
}
i.d(
    t,
    {},
    {
        R: async function (e, t, i) {
            let {
                filesMetadata: p,
                requireConfirm: u = !0,
                isThumbnail: c = !1,
                origin: E,
            } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
            if (e.length < 1) return;
            if (null != p && p.length !== e.length) throw Error("Unexpected mismatch between files and file metadata");
            let I = t.getGuildId(),
                _ = Array.from(e),
                y = _.map((e) => ({ originalContentType: e.type, preCompressionSize: e.size }));
            if (
                (await Promise.resolve(),
                (0, T.WA)(
                    y.map((e) => {
                        let { preCompressionSize: t } = e;
                        return t;
                    }),
                ),
                (await Promise.all(_.map(async (e) => !(e.size > 0) && (await (0, m._)(e)) === 0))).some(Boolean))
            )
                return void (0, o.openUploadError)({
                    title: P.intl.string(P.t.B3vFdU),
                    help: P.intl.string(P.t["9ZpT2C"]),
                });
            let w = _.map((e, t) => ({
                    file: e,
                    platform: f.x.WEB,
                    isThumbnail: c,
                    origin: E,
                    compressionMetadata: y[t],
                    ...p?.[t],
                })),
                L = await Promise.all(w.map(s.N)),
                v = L.map((e) => e.file);
            if ((0, S.fJ)({ files: v, guildId: I })) return void z(t, v);
            if (h.A.getUploadCount(t.id, i) + L.length > 10) {
                ((0, o.openUploadError)({
                    title: P.intl.string(P.t.wOr6hB),
                    help: P.intl.formatToPlainString(P.t["qqyp/e"], { limit: 10 }),
                }),
                    A.default.track(C.HAw.UPLOAD_FILE_LIMIT_ERROR, {
                        existing_count: h.A.getUploadCount(t.id, i),
                        new_count: L.length,
                    }));
                return;
            }
            if (
                ((t.type !== C.rbe.GUILD_VOICE && t.type !== C.rbe.GUILD_STAGE_VOICE) ||
                    d.A.getChatOpen(t.id) ||
                    r.A.updateChatOpen(t.id, !0),
                u)
            )
                l.A.addFiles({ files: L, channelId: t.id, draftType: i });
            else {
                let e = L.map((e) => new a.bK(e, t.id));
                n.A.sendMessage(t.id, { content: "", tts: !1, invalidEmojis: [], validNonShortcutEmojis: [] }, void 0, {
                    eagerDispatch: !1,
                    attachmentsToUpload: e,
                    location: U.Hx.INSTANT_UPLOAD,
                    onAttachmentUploadError: (e, i, r) => {
                        (0, g.k)({ file: e, guildId: t.getGuildId(), analyticsLocations: [], code: i, reason: r });
                    },
                });
            }
        },
        V: z,
    },
);
