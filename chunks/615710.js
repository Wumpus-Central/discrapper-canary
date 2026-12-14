(a(393431), a(532706), a(42231), a(232424), a(949626), a(767709), a(65162), a(323874), a(14289), a(35956));
var i = a(77729),
    r = a(24898),
    o = a(253400),
    n = a(415132),
    l = a(449461),
    d = a(160759),
    c = a(253116),
    u = a(367974),
    p = a(696016);
a.d(
    e,
    {},
    {
        default: async function (t) {
            if ((await (0, d.so)(), !(0, d.t_)())) throw Error("discord_clips module failed to load");
            let { writeTempClip: e, readTempClip: a, deleteTempClip: s } = i.A.clips;
            if (null == e || null == a || null == s)
                throw Error("Temp clip files are not supported by this desktop host");
            let w = async (t) => {
                    try {
                        await s(t);
                    } catch (t) {
                        p.GU.warn("Could not delete a temp clip", t);
                    }
                },
                m = await (0, o.dm)(t),
                y = await e(new Uint8Array(m)),
                f = null;
            try {
                let t,
                    e,
                    o = URL.createObjectURL(new Blob([m], { type: "video/mp4" }));
                try {
                    ((t = await (async function (t) {
                        let e = document.createElement("video");
                        e.preload = "metadata";
                        try {
                            if (
                                (await new Promise((a, i) => {
                                    ((e.onloadedmetadata = () => a()),
                                        (e.onerror = () =>
                                            i(Error("getVideoDurationSec: failed to load video metadata"))),
                                        (e.src = t));
                                }),
                                !Number.isFinite(e.duration))
                            )
                                throw Error("getVideoDurationSec: duration is not finite");
                            return e.duration;
                        } finally {
                            (0, u.A)(e);
                        }
                    })(o)),
                        (e = await (0, l.N)([], null, o, { trimEndSec: t, watermark: await (0, c.e8)() })));
                } finally {
                    URL.revokeObjectURL(o);
                }
                let d = i.A.fileManager.join(i.A.fileManager.dirname(y), `${crypto.randomUUID()}.mp4`);
                f = d;
                let { filepath: p } = await (0, n.ti)(() =>
                    r.Ay.getMediaEngine().exportClipToFile(y, d, {
                        start: 0,
                        end: t,
                        applicationAudio: !0,
                        voiceAudio: !0,
                        soundboardAudio: !0,
                        tracks: e,
                    }),
                );
                return ((f = p), new Blob([await a(p)], { type: "video/mp4" }));
            } finally {
                (await w(y), null != f && (await w(f)));
            }
        },
    },
);
