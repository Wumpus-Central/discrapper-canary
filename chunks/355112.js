var n = a(521502),
    l = a(257249),
    s = a(661191),
    r = a(979090),
    i = a(994252),
    d = a(372819),
    u = a(665043),
    o = a(689061),
    c = a(542674);
function p(e) {
    let t = e.edited_timestamp ?? e.editedTimestamp ?? e.timestamp,
        a = t instanceof Date ? t.getTime() : "number" == typeof t ? t : Date.parse(t ?? "");
    return Math.max(Number.isFinite(a) ? a : s.default.extractTimestamp(e.id), e.observedUpdateAt ?? 0);
}
function m(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = p(e);
    return (0, c.PA)(e, t).map((e) => ({ link: e, sourceUpdatedAt: a }));
}
a.d(
    t,
    {},
    {
        Ip: function (e, t) {
            var a;
            let s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                c = p(e),
                h = (0, r.Gt)({ ...e, components: s ? e.components : (0, l.ZV)(e.components ?? []) }),
                g = m(e, t),
                f = (0, o.YR)(e);
            return {
                pullRequestMentionReplacements: null != e.content || null != e.components ? [e.id] : [],
                pageMentionReplacements: null == e.content ? [] : [e.id],
                messageAuthors: null == e.author ? {} : { [e.id]: e.author.id },
                excludedMessageIds: (0, u.YJ)(e) && null == f ? [e.id] : [],
                scheduledRunMessages: null == f ? [] : [f],
                links: g,
                controlPanelMessageIds: (0, d.xr)(
                    [e],
                    g.map((e) => {
                        let { link: t } = e;
                        return t;
                    }),
                ),
                artifactGroups: null == h ? [] : [{ group: h, sourceUpdatedAt: c }],
                buildOverrideMessages: [
                    ((a = g.map((e) => {
                        let { link: t } = e;
                        return t;
                    })),
                    (0, i.pS)(e, a, p(e), (e) => n.A.getBuildOverride(e).override)),
                ],
            };
        },
        O: p,
        th: m,
    },
);
