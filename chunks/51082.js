(n(855986), n(46653));
var l = n(24898),
    i = n(806931),
    r = n(731854);
n.d(
    t,
    {},
    {
        Ay: function (e) {
            return (
                e.type !== i.lp.ACTIVITY &&
                !!l.Ay.supports(r.O5.VIDEO) &&
                ((0, i.Ay)(e) ? null != e.streamId : (e.voiceState?.selfVideo ?? !1))
            );
        },
    },
);
