var s = r(448761),
    n = r(952604),
    a = r(358781);
r.d(
    t,
    {},
    {
        m: function (e) {
            if (null != e.type && e.type !== s.l.DEFAULT && e.type !== s.l.REPLY) return "system";
            let t = (0, n.l3)()?.cardMarkers,
                r = (0, a.L)(e)
                    .flatMap((e) => e.split("\n"))
                    .filter((e) => "" !== e.trim());
            if (0 === r.length) return "system";
            let l = !1;
            for (let e of r) {
                let r = /^\s*-#\s+<a?:([^:>]+):\d+>(?:\s|$)/u.exec(e)?.[1];
                if (null == r) return "substantive";
                if (t?.configNotice != null && r === t.configNotice) l = !0;
                else if (t?.progressIconPrefix == null || !r.startsWith(t.progressIconPrefix)) return "substantive";
            }
            return l ? "notice" : "progress";
        },
    },
);
