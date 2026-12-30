var r = n(515718),
    a = n(688954),
    l = n(463660),
    i = n(260498),
    u = n(951178);
let s = new Set([u.q7.ACTIVITY, u.q7.APP_CHANNEL, u.q7.VOICE_CHANNEL]);
n.d(
    e,
    {},
    {
        A: async function (t, e) {
            let n,
                u,
                f = ((n = i.Ay.getProject(t)),
                ((u = [...(n?.preview_supported_surfaces ?? []), ...(n?.supported_surfaces ?? [])]).length > 0
                    ? u.some((t) => s.has(t))
                    : i.Ay.getIntegrationStatus(t)?.has_activity === !0) && e?.skipClientCapture !== !0)
                    ? await (0, l.jb)(t)
                    : null,
                d = {};
            null != f ? (d.id = f) : e?.refresh === !0 && (d.refresh = "1");
            let o = await (0, a.h)(t, "/agent/cover-screenshot", {
                ...(Object.keys(d).length > 0 ? { query: d } : {}),
            });
            if (404 === o.status) return null;
            if (!o.ok) throw Error(`cover screenshot failed (${o.status})`);
            return (0, r.We)(await o.blob());
        },
    },
);
