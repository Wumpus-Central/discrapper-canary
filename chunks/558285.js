var s = a(256905),
    i = a(203982),
    n = a(652215);
let l = { width: 1920, height: 1080 };
a.d(
    t,
    {},
    {
        A: async function (e) {
            let { clips: t, startingIndex: a } = e;
            if (0 === t.length) return;
            let r = t.length > 1,
                u = await Promise.all(
                    t.map((e) =>
                        (async function (e, t) {
                            let {
                                    key: a,
                                    gameId: s,
                                    videoURL: r,
                                    thumbnailURL: u,
                                    title: d,
                                    spritesheetImageURL: o,
                                    spritesheetVttURL: c,
                                    clipEventsTimeline: p,
                                } = e,
                                { width: m, height: h } = await (async function (e) {
                                    if (null == e) return l;
                                    try {
                                        let { width: t, height: a } = await new Promise((t, a) => {
                                            let s = new Image();
                                            ((s.onload = () => t({ width: s.naturalWidth, height: s.naturalHeight })),
                                                (s.onerror = () => a(Error("measureImage: the image failed to load"))),
                                                (s.src = e));
                                        });
                                        return t > 0 && a > 0 ? { width: t, height: a } : l;
                                    } catch {
                                        return l;
                                    }
                                })(u);
                            return {
                                type: "VIDEO",
                                url: r,
                                proxyUrl: r,
                                poster: u,
                                width: m,
                                height: h,
                                alt: d,
                                clip: {
                                    id: a,
                                    url: r,
                                    width: m,
                                    height: h,
                                    title: d,
                                    application: { id: s },
                                    spritesheet_image_url: o,
                                    spritesheet_vtt_url: c,
                                    clip_events_timeline: p,
                                },
                                onEnded: t ? () => i._.dispatch(n.jej.MODAL_CAROUSEL_NEXT) : void 0,
                            };
                        })(e, r),
                    ),
                );
            (0, s.R)({ location: "user_profile_widget_clip", items: u, startingIndex: a, shouldHideMediaOptions: !0 });
        },
    },
);
