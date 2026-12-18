var o = n(652215);
let r = "<removed>",
    s = new Set([
        o.ZE4.LOCAL_CLIPS_SESSION_UPDATE,
        o.ZE4.LOCAL_CLIPS_GAME_EVENT,
        o.ZE4.LOCAL_CLIPS_AUDIO_EVENT,
        o.ZE4.LOCAL_CLIPS_LIBRARY_UPDATE,
    ]);
n.d(
    t,
    {},
    {
        A: function (e) {
            var t, n;
            let i = { ...e };
            return (
                "object" == typeof (t = i).args &&
                    "string" == typeof t.cmd &&
                    (i = (function (e) {
                        switch (e.cmd) {
                            case o.e$_.AUTHENTICATE:
                            case o.e$_.GET_PROVIDER_ACCESS_TOKEN:
                                return { ...e, args: { ...e.args, access_token: r } };
                            case o.e$_.SAVE_LOCAL_CLIP_EXPORT:
                                return { ...e, args: { ...e.args, edit: r } };
                            default:
                                return { ...e };
                        }
                    })(i)),
                "object" == typeof (n = i).data &&
                    "string" == typeof n.cmd &&
                    (i = (function (e) {
                        if (e.cmd === o.e$_.DISPATCH && null != e.evt && s.has(e.evt)) return { ...e, data: r };
                        switch (e.cmd) {
                            case o.e$_.GET_LOCAL_CLIPS:
                            case o.e$_.READ_LOCAL_CLIP_VIDEO:
                                return { ...e, data: r };
                            case o.e$_.AUTHENTICATE:
                            case o.e$_.GET_PROVIDER_ACCESS_TOKEN:
                                return { ...e, data: { ...e.data, access_token: r } };
                            default:
                                return { ...e };
                        }
                    })(i)),
                i
            );
        },
    },
);
