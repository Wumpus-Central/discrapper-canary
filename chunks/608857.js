var n = i(582128);
function a(e) {
    return "saved" === e.status && null != e.videoURL;
}
i.d(
    t,
    {},
    {
        Ay: function (e) {
            return n.useMemo(
                () =>
                    e.clips.map((e) => {
                        switch (e.status) {
                            case "saved":
                                return {
                                    status: "saved",
                                    key: e.id,
                                    gameId: e.gameId,
                                    videoURL: e.videoURL,
                                    thumbnailURL: e.thumbnailURL,
                                    spritesheetImageURL: e.spritesheetImageURL,
                                    spritesheetVttURL: e.spritesheetVttURL,
                                    clipEventsTimeline: e.clipEventsTimeline,
                                    title: e.title,
                                };
                            case "pending":
                                return {
                                    status: "pending",
                                    key: e.id,
                                    gameId: e.gameId,
                                    thumbnail: e.thumbnail,
                                    videoURL: e.previewVideoURL,
                                    title: e.title,
                                };
                            case "uploading":
                                return { status: "uploading", key: e.id, gameId: e.gameId, thumbnail: e.thumbnail };
                        }
                    }),
                [e.clips],
            );
        },
        Kg: a,
        s: function (e) {
            return a(e)
                ? e
                : "pending" !== e.status || null == e.videoURL
                  ? null
                  : {
                        status: "saved",
                        key: e.key,
                        gameId: e.gameId,
                        videoURL: e.videoURL,
                        thumbnailURL: e.thumbnail,
                        title: e.title,
                    };
        },
    },
);
