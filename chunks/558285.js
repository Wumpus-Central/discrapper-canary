var i = a(256905),
    s = a(203982),
    n = a(652215);
let r = { width: 1920, height: 1080 };
a.d(
    t,
    {},
    {
        A: async function (e) {
            let { clips: t, startingIndex: a } = e;
            if (0 === t.length) return;
            let l = t.length > 1,
                u = await Promise.all(
                    t.map((e) =>
                        (async function (e, t) {
                            let {
                                    key: a,
                                    gameId: i,
                                    videoURL: l,
                                    thumbnailURL: u,
                                    title: d,
                                    spritesheetImageURL: o,
                                    spritesheetVttURL: c,
                                    clipEventsTimeline: m,
                                } = e,
                                { width: p, height: h } = await (async function (e) {
                                    if (null == e) return r;
                                    try {
                                        let { width: t, height: a } = await new Promise((t, a) => {
                                            let i = new Image();
                                            ((i.onload = () => t({ width: i.naturalWidth, height: i.naturalHeight })),
                                                (i.onerror = () => a(Error("measureImage: the image failed to load"))),
                                                (i.src = e));
                                        });
                                        return t > 0 && a > 0 ? { width: t, height: a } : r;
                                    } catch {
                                        return r;
                                    }
                                })(u);
                            return {
                                type: "VIDEO",
                                url: l,
                                proxyUrl: l,
                                poster: u,
                                width: p,
                                height: h,
                                alt: d,
                                clip: {
                                    id: a,
                                    url: l,
                                    width: p,
                                    height: h,
                                    title: d,
                                    application: { id: i },
                                    spritesheet_image_url: o,
                                    spritesheet_vtt_url: c,
                                    clip_events_timeline: m,
                                },
                                onEnded: t ? () => s._.dispatch(n.jej.MODAL_CAROUSEL_NEXT) : void 0,
                            };
                        })(e, l),
                    ),
                );
            (0, i.R)({ location: "user_profile_widget_clip", items: u, startingIndex: a, shouldHideMediaOptions: !0 });
        },
    },
);
