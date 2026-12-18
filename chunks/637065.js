(r(323874), r(14289), r(35956));
var s = r(952604);
r.d(
    t,
    {},
    {
        Of: function (e, t) {
            if (null != t)
                return `${t.origin.replace(/\/$/, "")}${t.pathPrefix.replace(/\/$/, "")}/${encodeURIComponent(e)}`;
        },
        bV: function (e, t) {
            if (null != t)
                try {
                    let r = "string" == typeof e ? new URL(e) : e;
                    if (
                        r.protocol !== `${t.protocol.replace(/:$/, "")}:` ||
                        r.hostname !== t.host ||
                        "" !== r.username ||
                        "" !== r.password ||
                        "" !== r.port ||
                        r.href.includes("?") ||
                        r.href.includes("#")
                    )
                        return;
                    return decodeURIComponent(r.pathname.slice(1));
                } catch {
                    return;
                }
        },
        hs: function (e) {
            return (
                (0, s.l3)()?.links?.buildOverrideRepositories?.some((t) => {
                    let { owner: r, repo: s } = t;
                    return r.toLowerCase() === e.owner.toLowerCase() && s.toLowerCase() === e.repo.toLowerCase();
                }) ?? !1
            );
        },
        mZ: function (e, t) {
            if (null != t)
                try {
                    let r = "string" == typeof e ? new URL(e) : e;
                    if (r.origin !== new URL(t.origin).origin) return;
                    let s = t.pathPrefix.replace(/\/$/, "");
                    if (!r.pathname.startsWith(`${s}/`)) return;
                    return r.pathname.slice(s.length + 1);
                } catch {
                    return;
                }
        },
        yA: function (e) {
            let t = (0, s.l3)()?.links?.buildOverride;
            if (null != t) return `${t.protocol.replace(/:$/, "")}://${t.host}/${e}`;
        },
    },
);
