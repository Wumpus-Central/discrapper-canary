var r = a(582128);
if (221552 == a.j) var s = a(462180);
var i = a(465532),
    d = a(966608),
    n = a(732276),
    l = a(16407),
    o = a(425059),
    p = a(218152),
    c = a(451909),
    u = a(31717),
    h = a(522602),
    g = a(971389),
    A = a(381941),
    C = a(146587);
async function f(e) {
    let t = new o.A(),
        a = await t.uploadFiles(e);
    return { uploaderFile: t._file, files: a };
}
a.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    parentChannel: t,
                    parentMessageId: a,
                    threadSettings: s,
                    privateThreadMode: o,
                    location: p,
                    onThreadCreated: f,
                    useDefaultThreadName: T,
                } = e,
                k = r.useCallback((e, t, a, r) => {
                    d.A.sendMessage(e.id, c.Ay.parse(e, a), void 0, {
                        eagerDispatch: !1,
                        location: A.Hx.THREAD_CREATION,
                        stickerIds: r,
                        attachmentsToUpload: t,
                        onAttachmentUploadError: (r, s, d, o) => {
                            ((0, l.openUploadError)({
                                title: C.intl.string(C.t.B3vFdU),
                                help: o?.message ?? C.intl.string(C.t.zMEjJg),
                            }),
                                "" !== a &&
                                    "" === u.A.getDraft(e.id, u.C.FirstThreadMessage) &&
                                    i.A.saveDraft(e.id, a, u.C.FirstThreadMessage),
                                0 === h.A.getUploadCount(e.id, u.C.FirstThreadMessage) &&
                                    n.A.setUploads({ channelId: e.id, uploads: t, draftType: u.C.FirstThreadMessage }));
                        },
                    });
                }, []);
            return (0, g.r$)({
                parentChannel: t,
                parentMessageId: a,
                threadSettings: s,
                privateThreadMode: o,
                location: p,
                onThreadCreated: f,
                useDefaultThreadName: T,
                uploadHandler: k,
            });
        },
        NV: function (e) {
            let { parentChannel: t } = e,
                { name: a, appliedTags: r } = (0, p.kU)((e) => {
                    let { name: t, appliedTags: a } = e;
                    return { name: t, appliedTags: a };
                }, s.x);
            return (0, g.w0)({ parentChannel: t, name: a, appliedTags: r, upload: f });
        },
        Se: f,
    },
);
