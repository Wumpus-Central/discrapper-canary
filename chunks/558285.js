var a = i(256905),
    s = i(203982),
    n = i(652215);
let l = { width: 1920, height: 1080 };
i.d(
    t,
    {},
    {
        A: async function (e) {
            let { clips: t, startingIndex: i } = e;
            if (0 === t.length) return;
            let r = t.length > 1,
                u = await Promise.all(
                    t.map((e) =>
                        (async function (e, t) {
                            let {
                                    key: i,
                                    gameId: a,
                                    videoURL: r,
                                    thumbnailURL: u,
                                    title: d,
                                    spritesheetImageURL: o,
                                    spritesheetVttURL: c,
                                    clipEventsTimeline: p,
                                } = e,
                                { width: h, height: m } = await (async function (e) {
                                    if (null == e) return l;
                                    try {
                                        let { width: t, height: i } = await new Promise((t, i) => {
                                            let a = new Image();
                                            ((a.onload = () => t({ width: a.naturalWidth, height: a.naturalHeight })),
                                                (a.onerror = () => i(Error("measureImage: the image failed to load"))),
                                                (a.src = e));
                                        });
                                        return t > 0 && i > 0 ? { width: t, height: i } : l;
                                    } catch {
                                        return l;
                                    }
                                })(u);
                            return {
                                type: "VIDEO",
                                url: r,
                                proxyUrl: r,
                                poster: u,
                                width: h,
                                height: m,
                                alt: d,
                                clip: {
                                    id: i,
                                    url: r,
                                    width: h,
                                    height: m,
                                    title: d,
                                    application: { id: a },
                                    spritesheet_image_url: o,
                                    spritesheet_vtt_url: c,
                                    clip_events_timeline: p,
                                },
                                onEnded: t ? () => s._.dispatch(n.jej.MODAL_CAROUSEL_NEXT) : void 0,
                            };
                        })(e, r),
                    ),
                );
            (0, a.R)({ location: "user_profile_widget_clip", items: u, startingIndex: i, shouldHideMediaOptions: !0 });
        },
    },
);
