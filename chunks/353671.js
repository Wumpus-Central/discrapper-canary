(r(134528), r(947204), r(321073), r(323874), r(14289), r(35956));
var s = r(661191);
function n(e) {
    try {
        let t = new URL(e.url).pathname.split("/").filter(Boolean);
        if ("channels" !== t[0]) return;
        return { channelSegment: t[2], messageSegment: t[3] };
    } catch {
        return;
    }
}
r.d(
    t,
    {},
    {
        Q6: function (e, t) {
            let r = new Set([e]),
                s = t[e]?.parentThreadId;
            if (null != s) {
                for (; null != t[s];) {
                    if (r.has(s)) return;
                    (r.add(s), (s = t[s].parentThreadId));
                }
                return r.has(s) ? void 0 : s;
            }
        },
        W6: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : n,
                a = Object.values(t);
            return 0 === a.length
                ? [...e]
                : e.filter((e) => {
                      let t = r(e);
                      return (
                          null == t ||
                          !a.some(
                              (r) =>
                                  (e.messageId === r.spawnMessageId && t.channelSegment === r.childThreadId) ||
                                  (e.messageId === s.default.castChannelIdAsMessageId(r.childThreadId) &&
                                      t.channelSegment === r.parentThreadId &&
                                      t.messageSegment === r.parentSourceMessageId),
                          )
                      );
                  });
        },
        Yd: n,
        c2: function (e, t, r) {
            if (
                null == r ||
                r.cardMarkers?.spawned == null ||
                0 === r.cardMarkers.spawned.length ||
                e.author?.id !== r.botUserId
            )
                return [];
            let n = e.content ?? "",
                a = [
                    ...n.matchAll(
                        /https:\/\/(?:canary\.|ptb\.)?discord\.com\/channels\/(\d{17,20})\/(\d{17,20})(?:\/(\d{17,20}))?/g,
                    ),
                ];
            if (null != t && [...n.matchAll(/<a?:([^:>]+):\d+>/g)].some((e) => e[1] === r.cardMarkers?.spawned))
                return a
                    .filter((e) => null == e[3] && e[2] !== t)
                    .map((r) => ({
                        origin: "breadcrumb",
                        parentThreadId: t,
                        childThreadId: r[2],
                        guildId: r[1],
                        spawnMessageId: e.id,
                        spawnChannelId: t,
                        observedAt: Date.now(),
                    }));
            if (null == t || e.id !== s.default.castChannelIdAsMessageId(t)) return [];
            let l = n.trimEnd().split("\n").at(-1)?.trim() ?? "";
            if (!l.startsWith("-# ")) return [];
            let i = [
                ...l.matchAll(
                    /\[[^\]]+\]\(<?(https:\/\/(?:canary\.|ptb\.)?discord\.com\/channels\/(\d{17,20})\/(\d{17,20})\/(\d{17,20}))>?\)/g,
                ),
            ];
            return 1 !== i.length || i[0][3] === t
                ? []
                : [
                      {
                          origin: "starter",
                          parentThreadId: i[0][3],
                          childThreadId: t,
                          guildId: i[0][2],
                          parentGuildId: i[0][2],
                          parentSourceMessageId: i[0][4],
                          spawnMessageId: i[0][4],
                          spawnChannelId: i[0][3],
                          observedAt: Date.now(),
                      },
                  ];
        },
        cp: "Follow-ups",
        mj: function (e, t) {
            let r = new Map();
            for (let e of Object.values(t)) {
                let t = r.get(e.parentThreadId) ?? [];
                (t.push(e.childThreadId), r.set(e.parentThreadId, t));
            }
            return Object.fromEntries(
                Object.entries(e).map((e) => {
                    let [s, n] = e,
                        a = t[s],
                        l = r.get(s) ?? [];
                    return null == a && 0 === l.length && null == n.childThreadIds
                        ? [s, n]
                        : [
                              s,
                              {
                                  ...n,
                                  ...(null == a
                                      ? {}
                                      : {
                                            parentThreadId: a.parentThreadId,
                                            spawnMessageId: a.spawnMessageId,
                                            spawnChannelId: a.spawnChannelId,
                                        }),
                                  childThreadIds: l,
                              },
                          ];
                }),
            );
        },
    },
);
