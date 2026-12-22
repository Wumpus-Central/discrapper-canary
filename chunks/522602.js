n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(157559),
    o = n(48325),
    d = n(972711),
    u = n(31717);
n(652215);
var c = n(146587);
let _ = new Map(),
    E = [];
function f(e, t) {
    return A(e)?.get(t) ?? E;
}
function A(e) {
    return _.get(e) ?? new Map();
}
function h(e, t, n) {
    let i = A(e);
    (i.set(t, n), _.set(e, i));
}
class I extends a.Ay.Store {
    static displayName = "UploadAttachmentStore";
    getFirstUpload(e, t) {
        let n = f(e, t);
        return n.length > 0 ? n[0] : null;
    }
    hasAdditionalUploads(e, t) {
        return (f(e, t).length ?? 0) > 1;
    }
    getUploads(e, t) {
        return f(e, t);
    }
    getUploadCount(e, t) {
        return f(e, t).length ?? 0;
    }
    getUpload(e, t, n) {
        return f(e, n).find((e) => e.id === t);
    }
    findUpload(e, t, n) {
        return f(e, t).find(n);
    }
}
let p = new I(s.h, {
    UPLOAD_ATTACHMENT_POP_FILE: function (e) {
        let { channelId: t } = e,
            n = [...f(t, u.C.ChannelMessage)];
        (n.shift(), h(t, u.C.ChannelMessage, n));
    },
    UPLOAD_ATTACHMENT_ADD_FILES: function (e) {
        let { files: t, channelId: n, draftType: i, allowOptimization: a } = e,
            s = [...f(n, i)];
        s.length + t.length > 10 && i !== u.C.SlashCommand && i !== u.C.ApplicationLauncherCommand
            ? l.A.show({
                  title: c.intl.string(c.t.wOr6hB),
                  body: c.intl.formatToPlainString(c.t["qqyp/e"], { limit: 10 }),
              })
            : (r().forEach(t, (e) => {
                  let t = new o.bK(e, n, s.length, a);
                  (t.upload(), s.push(t));
              }),
              h(n, i, s));
    },
    UPLOAD_ATTACHMENT_UPDATE_FILE: function (e) {
        let { channelId: t, id: n, filename: i, description: r, spoiler: a, thumbnail: s, draftType: l } = e,
            o = f(t, l).map(
                (e) => (
                    e.id === n &&
                        (null != i && (e.filename = i),
                        null != a && (e.spoiler = a),
                        null != r && (e.description = r),
                        null != s && (e.isThumbnail = s)),
                    e
                ),
            );
        h(t, l, o);
    },
    UPLOAD_ATTACHMENT_REMOVE_FILE: function (e) {
        let { channelId: t, id: n, draftType: i } = e,
            r = [...f(t, i)],
            a = r.findIndex((e) => (0, d.ph)({ uri: n, filename: n }, e));
        a > -1 && (r.splice(a, 1)[0].removeFromMsgDraft(), h(t, i, r));
    },
    UPLOAD_ATTACHMENT_REMOVE_FILES: function (e) {
        let { channelId: t, attachmentIds: n, draftType: i } = e,
            r = [...f(t, i)];
        (n.forEach((e) => {
            let t = r.findIndex((t) => e === t.id);
            t > -1 && r.splice(t, 1)[0].removeFromMsgDraft();
        }),
            h(t, i, r));
    },
    UPLOAD_ATTACHMENT_CLEAR_ALL_FILES: function (e) {
        let { channelId: t, draftType: n } = e;
        h(t, n, []);
    },
    UPLOAD_ATTACHMENT_SET_UPLOADS: function (e) {
        let { channelId: t, uploads: n, draftType: i } = e;
        h(t, i, n);
    },
    UPLOAD_ATTACHMENT_SET_FILE: function (e) {
        let { channelId: t, id: n, file: i, draftType: r, allowOptimization: a } = e,
            s = [...f(t, r)].filter((e) => e.id !== n),
            l = new o.bK(i, t, void 0, a);
        (l.upload(), s.push(l), h(t, r, s));
    },
});
n.d(t, {}, { A: p });
