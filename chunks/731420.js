var s = r(952604),
    n = r(522847),
    a = r(665043);
function l(e, t, r) {
    let n = void 0 === t.sourceConfig ? (0, s.l3)() : t.sourceConfig,
        l = { ...e?.messageAuthors, ...t.messageAuthors },
        i = n?.botUserId;
    return {
        sourceConfig: n,
        messageAuthors: l,
        allowedSource: function (e) {
            let t = l[e.messageId] ?? e.sourceAuthorId ?? e.context?.authorId;
            return (
                (null == i || null == t || t === i) &&
                ![e.context?.snippet, e.context?.embedDescription].some((e) =>
                    e?.split("\n").some((e) => (0, a.QP)(e, n?.cardMarkers)),
                )
            );
        },
        botId: i,
        threadId: r,
    };
}
r.d(
    t,
    {},
    {
        G: function (e, t, r) {
            let s = l(e, t, r);
            return {
                previous: e,
                observation: (t = {
                    ...t,
                    links: t.links
                        ?.filter((e) => s.allowedSource(e.link))
                        .map((e) => ({ ...e, link: (0, n.Xy)(e.link) })),
                }),
                ...s,
            };
        },
        x: l,
    },
);
