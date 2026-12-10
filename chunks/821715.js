var l = i(855986),
    s = i(487329),
    a = i(161518);
let r = {
    [s.iy.STREAM_SOUNDSHARE_FAILED]: 0,
    [s.iy.STREAM_SEND_HIGH_PACKET_LOSS]: 1,
    [s.iy.STREAM_VIEW_HIGH_PACKET_LOSS]: 1,
    [s.iy.STREAM_SEND_LOW_FPS]: 2,
    [s.iy.STREAM_VIEW_LOW_FPS]: 2,
    [s.iy.STREAM_BAD_NETWORK_QUALITY]: 3,
};
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = e.id;
            return (0, l.bG)(
                [a.A],
                () => {
                    let e = Array.from(a.A.getActiveErrors().values())
                        .filter((e) => "streamKey" in e && e.streamKey === t && null != r[e.type])
                        .sort((e, t) => (r[e.type] ?? 0) - (r[t.type] ?? 0))[0];
                    return e?.type;
                },
                [t],
            );
        },
    },
);
