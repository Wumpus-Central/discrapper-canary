var n = i(367974),
    a = i(256905),
    s = i(203982),
    l = i(917148),
    r = i(652215);
let d = { width: 1920, height: 1080 };
i.d(
    t,
    {},
    {
        A: async function (e) {
            let { clips: t, startingIndex: i } = e;
            if (0 !== t.length) {
                (0, l.jM)(t.map((e) => e.videoURL));
                try {
                    let e = t.length > 1,
                        o = await Promise.all(
                            t.map((t) =>
                                (async function (e, t) {
                                    let {
                                            key: i,
                                            gameId: a,
                                            videoURL: l,
                                            thumbnailURL: o,
                                            title: u,
                                            spritesheetImageURL: c,
                                            spritesheetVttURL: m,
                                            clipEventsTimeline: p,
                                        } = e,
                                        { width: h, height: v } = await (async function (e, t) {
                                            let i;
                                            if (e.startsWith("blob:")) {
                                                let t;
                                                ((t = document.createElement("video")),
                                                    (i = new Promise((i, n) => {
                                                        ((t.preload = "metadata"),
                                                            (t.onloadedmetadata = () =>
                                                                i({ width: t.videoWidth, height: t.videoHeight })),
                                                            (t.onerror = () =>
                                                                n(Error("measureVideo: the video failed to load"))),
                                                            (t.src = e));
                                                    }).finally(() => (0, n.A)(t))));
                                            } else {
                                                if (null == t) return d;
                                                i = new Promise((e, i) => {
                                                    let n = new Image();
                                                    ((n.onload = () =>
                                                        e({ width: n.naturalWidth, height: n.naturalHeight })),
                                                        (n.onerror = () =>
                                                            i(Error("measureImage: the image failed to load"))),
                                                        (n.src = t));
                                                });
                                            }
                                            try {
                                                let { width: e, height: t } = await i;
                                                return e > 0 && t > 0 ? { width: e, height: t } : d;
                                            } catch {
                                                return d;
                                            }
                                        })(l, o);
                                    return {
                                        type: "VIDEO",
                                        url: l,
                                        proxyUrl: l,
                                        poster: o,
                                        width: h,
                                        height: v,
                                        alt: u,
                                        clip: {
                                            id: i,
                                            url: l,
                                            width: h,
                                            height: v,
                                            title: u,
                                            application: { id: a },
                                            spritesheet_image_url: c,
                                            spritesheet_vtt_url: m,
                                            clip_events_timeline: p,
                                        },
                                        onEnded: t ? () => s._.dispatch(r.jej.MODAL_CAROUSEL_NEXT) : void 0,
                                    };
                                })(t, e),
                            ),
                        );
                    (0, a.R)({
                        location: "user_profile_widget_clip",
                        items: o,
                        startingIndex: i,
                        shouldHideMediaOptions: !0,
                        onClose: l.v$,
                    });
                } catch (e) {
                    throw ((0, l.v$)(), e);
                }
            }
        },
    },
);
