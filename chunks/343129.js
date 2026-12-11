n(321073);
var i = n(435558),
    r = n(350835);
n.d(
    t,
    {},
    {
        I: function (e) {
            let { stream: t, live: n = [], voiceChannel: i, voiceActivity: r, isPrivate: a = !1 } = e,
                s = [];
            for (let e of (null != t && s.push({ type: "stream", stream: t }), n))
                s.push({ type: "live", activity: e });
            return (a || null != t || null != r || null == i || s.push({ type: "voice", voiceChannel: i }), s);
        },
        U: function (e) {
            return (0, i.uniqWith)(
                e.filter((e) => {
                    let { type: t } = e;
                    return t !== r.$.CUSTOM_STATUS && t !== r.$.HANG_STATUS;
                }),
                (e, t) =>
                    (null != e.application_id && null != t.application_id && e.application_id === t.application_id) ||
                    (null != e.name && null != t.name && e.name === t.name),
            );
        },
    },
);
