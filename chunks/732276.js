n.d(t, { A: () => o });
var i = n(73153),
    r = n(111542),
    a = n(129230),
    s = n(652215),
    l = n(522602);
let o = {
    popFirstFile(e) {
        i.h.dispatch({ type: "UPLOAD_ATTACHMENT_POP_FILE", channelId: e });
    },
    addFiles(e) {
        let { files: t, channelId: n, draftType: a } = e;
        function s(e) {
            i.h.dispatch({ type: "UPLOAD_ATTACHMENT_ADD_FILES", channelId: n, files: e, draftType: a });
        }
        t.some(r.t) ? Promise.all(t.map(r.N)).then(s) : s(t);
    },
    addFile(e) {
        let { file: t, channelId: n, draftType: a, allowOptimization: s } = e;
        function l(e) {
            i.h.dispatch({
                type: "UPLOAD_ATTACHMENT_ADD_FILES",
                channelId: n,
                files: [e],
                draftType: a,
                allowOptimization: s,
            });
        }
        (0, r.t)(t) ? (0, r.N)(t).then(l) : l(t);
    },
    remove(e, t, n) {
        i.h.dispatch({ type: "UPLOAD_ATTACHMENT_REMOVE_FILE", channelId: e, id: t, draftType: n });
    },
    removeFiles(e, t, n) {
        i.h.dispatch({ type: "UPLOAD_ATTACHMENT_REMOVE_FILES", channelId: e, attachmentIds: t, draftType: n });
    },
    clearAll(e, t) {
        i.h.dispatch({ type: "UPLOAD_ATTACHMENT_CLEAR_ALL_FILES", channelId: e, draftType: t });
    },
    update(e, t, n, r) {
        let { description: o, filename: d, spoiler: c, thumbnail: u, location: _ } = r;
        for (let i of new Set(l.A.getUploads(e, n)))
            i.id === t &&
                (function (e, t, n) {
                    var i;
                    let r = {
                        spoilered: null != t.spoiler && t.spoiler !== e.spoiler ? t.spoiler : void 0,
                        has_alt_text:
                            null != t.description && t.description !== e.description
                                ? t.description.trim().length > 0
                                : void 0,
                    };
                    (null != r.spoilered || null != r.has_alt_text) &&
                        ((i = { ...r, mime_type: "" === e.mimeType ? void 0 : e.mimeType }),
                        a.default.track(s.HAw.MEDIA_DRAFT_EDITED, { ...i, location: n }));
                })(i, { spoiler: c, description: o }, _);
        i.h.dispatch({
            type: "UPLOAD_ATTACHMENT_UPDATE_FILE",
            channelId: e,
            id: t,
            filename: d,
            description: o,
            thumbnail: u,
            spoiler: c,
            draftType: n,
        });
    },
    setUploads(e) {
        let { uploads: t, channelId: n, draftType: r, resetState: a } = e;
        i.h.dispatch({
            type: "UPLOAD_ATTACHMENT_SET_UPLOADS",
            channelId: n,
            uploads: a ? t.map((e) => e.resetState()) : t,
            draftType: r,
        });
    },
    setFile(e) {
        let { file: t, channelId: n, id: r, draftType: a, allowOptimization: s } = e;
        i.h.dispatch({
            type: "UPLOAD_ATTACHMENT_SET_FILE",
            channelId: n,
            id: r,
            file: t,
            draftType: a,
            allowOptimization: s,
        });
    },
};
