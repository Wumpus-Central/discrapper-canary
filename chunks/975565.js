var n = r(115560),
    a = r(31717),
    i = r(522602);
let o = (0, n.A)();
function l(e) {
    return null == e.channelId ? [] : i.A.getUploads(e.channelId, a.C.ChannelMessage);
}
r.d(
    t,
    {},
    {
        If: l,
        Sz: function (e) {
            return l(e).map((e) => {
                let { id: t, filename: r } = e;
                return { id: t, name: r ?? "Attachment" };
            });
        },
        qI: function (e) {
            let t = new Set(
                l(e).map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            );
            return e.attachmentSessionId === o
                ? []
                : (e.attachments ?? []).filter((e) => {
                      let { id: r } = e;
                      return !t.has(r);
                  });
        },
        sA: o,
    },
);
