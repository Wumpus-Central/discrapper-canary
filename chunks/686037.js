var s = r(661191),
    n = r(690535),
    a = r(615338);
function l(e) {
    return e
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/https?:\/\/\S+/g, "")
        .replace(/<a?:([\w]+):\d+>/g, "$1")
        .replace(/^[ \t]*(?:#{1,6}|-#|[-*>])\s*/gm, "")
        .replace(/[*_`~]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 140);
}
function i(e, t) {
    var r;
    let i,
        u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        d = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now(),
        c = (0, a.Y)(e?.deletedMessageIds, u, o),
        p = new Set(Object.keys(c)),
        h = { ...e?.messages };
    for (let e of p) delete h[e];
    for (let e of t)
        p.has(e.id) || (h[e.id]?.updatedAt ?? 0) > e.updatedAt || (h[e.id] = { ...e, snippet: l(e.snippet) });
    let f = Object.values(h).sort((e, t) => s.default.compare(t.id, e.id)),
        g = f[0],
        m = f.find((e) => "cap" === e.authorKind),
        v = f.find((e) => "human" === e.authorKind),
        b =
            ((r = (0, n.T8)(d, e?.observation ?? {})),
            null != (i = { ...r }).capMessageId &&
                p.has(i.capMessageId) &&
                (delete i.capMessageId,
                delete i.capMessageAt,
                delete i.capMessageKind,
                delete i.capMessageUpdatedAt,
                delete i.capUpdatedAt),
            null != i.humanMessageId && p.has(i.humanMessageId) && (delete i.humanMessageId, delete i.humanMessageAt),
            null != i.lastMessageId &&
                p.has(i.lastMessageId) &&
                (delete i.lastMessageId, delete i.lastMessageAuthorId, delete i.lastMessageAuthorIsBot),
            i),
        k = b;
    for (let e of [...f].reverse())
        k = (0, n.T8)(k, {
            ...("cap" === e.authorKind
                ? {
                      capMessageId: e.id,
                      capMessageAt: e.createdAt,
                      capMessageKind: e.statusKind,
                      capMessageUpdatedAt: e.updatedAt,
                      capUpdatedAt: e.updatedAt,
                  }
                : {}),
            ...("human" === e.authorKind ? { humanMessageId: e.id, humanMessageAt: e.createdAt } : {}),
            lastMessageId: e.id,
            lastMessageAuthorId: e.authorId,
            lastMessageAuthorIsBot:
                "unknown" === e.authorKind ? void 0 : "cap" === e.authorKind || "bot" === e.authorKind,
            starterOnly: e.starter && null == m && null == b.capMessageId,
        });
    let I = [...f].reverse().find((e) => "human" === e.authorKind && "" !== e.snippet),
        A = e?.opening;
    (null != A && p.has(A.id) && (A = void 0),
        null != I && (null == A || 0 > s.default.compare(I.id, A.id)) && (A = { id: I.id, snippet: I.snippet }),
        null != A && null != h[A.id] && (A = { id: A.id, snippet: h[A.id].snippet }));
    let S = f.find((e) => e.mentionsYou)?.id,
        y = f.find((e) => e.yourReply)?.id;
    return {
        version: 1,
        ...(0 === Object.keys(c).length ? {} : { deletedMessageIds: c }),
        messages: Object.fromEntries(f.slice(0, 32).map((e) => [e.id, e])),
        observation: k,
        previewSnippet: A?.snippet ?? m?.snippet ?? v?.snippet ?? "",
        lastCapSnippet: m?.snippet ?? (p.has(e?.observation.capMessageId) ? "" : (e?.lastCapSnippet ?? "")),
        opening: A,
        lastSpeaker: g?.authorKind ?? e?.lastSpeaker ?? "unknown",
        lastHandoffMessageId: S ?? (p.has(e?.lastHandoffMessageId) ? void 0 : e?.lastHandoffMessageId),
        lastReplyMessageId: y ?? (p.has(e?.lastReplyMessageId) ? void 0 : e?.lastReplyMessageId),
    };
}
r.d(
    t,
    {},
    {
        CN: function (e, t) {
            let r = Object.values(e.messages).map((e) => {
                let r = e.authorKind;
                return (
                    e.authorId === t ? (r = "cap") : "cap" === e.authorKind && (r = "bot"),
                    { ...e, authorKind: r, mentionsYou: e.authorId === t && e.mentionsYou }
                );
            });
            return i({ ...e, messages: {}, observation: {}, lastCapSnippet: "", lastHandoffMessageId: void 0 }, r);
        },
        GB: l,
        z_: i,
    },
);
