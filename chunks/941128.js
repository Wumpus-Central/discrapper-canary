var s = r(64732),
    n = r(468164);
function a(e) {
    return null != e && (null != e.name || null != e.source || null != e.requestId);
}
function l(e) {
    return (e.chain ?? e.members).flatMap((e) => {
        let { link: t } = e;
        return null == t.pullRequest ? [] : [(0, n.Q_)(t.pullRequest)];
    });
}
function i(e, t) {
    let r = l(e),
        n = r.find((e) => a(t?.[e]));
    if (null != n) return n;
    let i = Object.entries(t ?? {}).flatMap((e) => {
        let [t, n] = e;
        if (!a(n)) return [];
        let l = new Set(n.memberKeys ?? (0, s.o)(t, n.signature)),
            i = r.filter((e) => l.has(e)).length;
        return 0 === i ? [] : [{ key: t, overlap: i }];
    });
    return (
        i.sort((e, t) => {
            let r = t.overlap - e.overlap;
            return 0 !== r ? r : e.key.localeCompare(t.key);
        }),
        i[0]?.key ?? r.find((e) => t?.[e] != null) ?? r[0] ?? e.id
    );
}
function u(e) {
    let t = e?.trim().slice(0, 100) ?? "";
    return "" === t ? null : t;
}
function d(e) {
    return (
        e.mergeState ??
        e.members
            .filter((e) => {
                let { link: t } = e;
                return t.pullRequest?.status === "merged";
            })
            .map((e) => {
                let { link: t } = e;
                return (0, n.Q_)(t.pullRequest);
            })
            .sort()
            .join(",")
    );
}
r.d(
    t,
    {},
    {
        Au: d,
        Ip: function (e) {
            return Object.fromEntries(
                Object.entries(e ?? {}).flatMap((e) => {
                    let [t, r] = e;
                    return null != r && (null === r.name || "string" == typeof r.name)
                        ? [
                              [
                                  t,
                                  {
                                      name: u(r.name),
                                      ...("cap" === r.source || "user" === r.source ? { source: r.source } : {}),
                                      ...("string" == typeof r.requestId ? { requestId: r.requestId } : {}),
                                      ...("number" == typeof r.proposedAt ? { proposedAt: r.proposedAt } : {}),
                                      ...("string" == typeof r.signature ? { signature: r.signature } : {}),
                                      ...(Array.isArray(r.memberKeys)
                                          ? { memberKeys: r.memberKeys.filter((e) => "string" == typeof e) }
                                          : {}),
                                      ...(Array.isArray(r.placement) &&
                                      ["active", "earlier", "removed"].includes(r.placement[0]) &&
                                      "string" == typeof r.placement[1]
                                          ? { placement: r.placement }
                                          : {}),
                                  },
                              ],
                          ]
                        : [];
                }),
            );
        },
        Lm: u,
        RU: l,
        dM: a,
        n2: i,
        pm: function (e) {
            return {
                links: e.members
                    .map((e) => {
                        let { link: t } = e;
                        return `- [${(t.pullRequest?.title ?? t.url).replace(/[\\[\]]/g, "\\$&")}](${t.url})`;
                    })
                    .join("\n"),
                branches: e.members
                    .flatMap((e) => {
                        let { link: t } = e;
                        return t.pullRequest?.branch ?? [];
                    })
                    .map((e) => `- ${e}`)
                    .join("\n"),
            };
        },
        sK: function (e, t) {
            let r = t?.[i(e, t)]?.placement;
            return r?.[0] === "removed" ? "removed" : r?.[0] === "earlier" && r[1] === d(e) ? "earlier" : e.bucket;
        },
    },
);
