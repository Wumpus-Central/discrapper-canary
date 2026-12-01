var o = n(652215);
let r = "<removed>";
n.d(
    t,
    {},
    {
        A: function (e) {
            var t, n;
            let s = { ...e };
            return (
                "object" == typeof (t = s).args &&
                    "string" == typeof t.cmd &&
                    (s = (function (e) {
                        switch (e.cmd) {
                            case o.e$_.AUTHENTICATE:
                            case o.e$_.GET_PROVIDER_ACCESS_TOKEN:
                                return { ...e, args: { ...e.args, access_token: r } };
                            default:
                                return { ...e };
                        }
                    })(s)),
                "object" == typeof (n = s).data &&
                    "string" == typeof n.cmd &&
                    (s = (function (e) {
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
                    })(s)),
                s
            );
        },
    },
);
