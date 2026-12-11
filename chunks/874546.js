var i = n(570138),
    r = n(350835),
    a = n(574381),
    s = n(809733),
    l = n(55730),
    o = n(652215);
n.d(
    t,
    {},
    {
        Ay: function (e) {
            if (!(null != e && (0, l.A)(e, o.jUm.JOIN) && e.type === r.$.PLAYING && 1)) return !1;
            let t = (0, a.un)()
                ? i.y.IOS
                : (0, s.IA)() || (0, a.q4)()
                  ? i.y.META_QUEST
                  : (0, a.m0)()
                    ? i.y.ANDROID
                    : i.y.DESKTOP;
            if ((e?.platform != null ? e.platform : i.y.DESKTOP) === t) return !0;
            let n = e?.supported_platforms;
            return null != n && 0 !== n.length && n.includes(t);
        },
    },
);
