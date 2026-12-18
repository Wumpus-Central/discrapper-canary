var s = r(952604);
function n(e, t) {
    return null != t && (e === t || /^<a?:([^:>]+):\d+>$/.exec(e)?.[1] === t);
}
r.d(
    t,
    {},
    {
        Zb: function (e) {
            let t = (0, s.l3)()?.cardMarkers;
            if (null != e && null != t) {
                if (n(e, t.prDraft)) return "draft";
                if (n(e, t.prOpen)) return "open";
                if (n(e, t.prMerged)) return "merged";
                if ("\xd7" === e || n(e, t.prClosed)) return "closed";
            }
        },
        g5: function (e) {
            let t = (0, s.l3)()?.cardMarkers,
                r = t?.buildProviderLabel;
            if (null == r) return !1;
            let a = /^\s*-#\s+(<a?:[^:>]+:\d+>|\u2022)\s+(.+)$/.exec(e);
            return (
                null != a &&
                ("\u2022" === a[1] || !!n(a[1], t?.prBuild)) &&
                a[2].startsWith(`${r}:`) &&
                /\b[1-9]\d*\s+failed\b/i.test(a[2].slice(r.length + 1))
            );
        },
        q1: function (e) {
            let t = (0, s.l3)()?.cardMarkers;
            if (null == t) return;
            let r = /^(<a?:[^:>]+:\d+>|\S+)\s*/u.exec(e);
            if (null == r) return;
            let a = r[1].replace(/\uFE0F$/, "");
            function l(e, t) {
                return a === (e ?? t).replace(/\uFE0F$/, "");
            }
            return l(t.taskRunningFallback, "\uD83D\uDFE2") || n(a, t.taskRunning)
                ? { length: r[0].length, status: "running" }
                : l(t.taskCompletedFallback, "\u2705") || n(a, t.taskCompleted)
                  ? { length: r[0].length, status: "completed" }
                  : l(t.taskFailedFallback, "\u274C") || n(a, t.taskFailed)
                    ? { length: r[0].length, status: "failed" }
                    : l(t.taskPausedFallback, "\u23F8\uFE0F") || n(a, t.taskPaused)
                      ? { length: r[0].length, status: "paused" }
                      : void 0;
        },
    },
);
