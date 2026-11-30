var i = n(205693),
    r = n(652896),
    a = n(747016),
    s = n(988468),
    l = n(495867),
    o = n(309010),
    d = n(753181);
function c() {
    let e = s.Ay.getInputDevices()[s.Ay.getInputDeviceId()],
        t = s.Ay.getOutputDevices()[s.Ay.getOutputDeviceId()];
    return {
        videoDeviceName: s.Ay.getVideoDevices()[s.Ay.getVideoDeviceId()]?.name,
        audioInputDeviceName: e?.name,
        audioInputDeviceHardwareId: (0, a.A)(e?.hardwareId),
        audioOutputDeviceName: t?.name,
        audioOutputDeviceHardwareId: (0, a.A)(t?.hardwareId),
    };
}
n.d(
    t,
    {},
    {
        id: function (e) {
            let { channelId: t, ownerId: n } = (0, r.Iy)(e),
                a = d.A.getRTCConnection(e);
            return {
                channelId: t,
                mediaSessionId: a?.getMediaSessionId() ?? void 0,
                rtcConnectionId: a?.getRTCConnectionId(),
                mediaContext: i.x.STREAM,
                streamKey: e,
                userId: n,
                ...c(),
            };
        },
        jY: function () {
            return {
                channelId: o.Ay.getVoiceChannelId() ?? void 0,
                mediaSessionId: l.A.getMediaSessionId() ?? void 0,
                rtcConnectionId: l.A.getRTCConnectionId(),
                mediaContext: i.x.DEFAULT,
                ...c(),
            };
        },
    },
);
