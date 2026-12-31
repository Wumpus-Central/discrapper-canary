var l = n(515718),
    a = n(688954),
    u = n(463660),
    i = n(260498),
    r = n(951178);
let s = new Set([r.q7.ACTIVITY, r.q7.APP_CHANNEL, r.q7.VOICE_CHANNEL]);
n.d(
    e,
    {},
    {
        A: async function (t, e) {
            let n,
                r,
                c = ((n = i.Ay.getProject(t)),
                ((r = [...(n?.preview_supported_surfaces ?? []), ...(n?.supported_surfaces ?? [])]).length > 0
                    ? r.some((t) => s.has(t))
                    : i.Ay.getIntegrationStatus(t)?.has_activity === !0) && e?.skipClientCapture !== !0)
                    ? await (0, u.jb)(t)
                    : null,
                d = {};
            null != c ? (d.id = c) : e?.refresh === !0 && (d.refresh = "1");
            let f = await (0, a.h)(t, "/agent/cover-screenshot", {
                ...(Object.keys(d).length > 0 ? { query: d } : {}),
            });
            if (404 === f.status) return null;
            if (!f.ok) throw Error(`cover screenshot failed (${f.status})`);
            return (0, l.We)(await f.blob());
        },
    },
);
