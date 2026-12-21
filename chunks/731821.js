var i = n(486925),
    r = n(419490),
    a = n(696016);
function s(e) {
    let t = 0;
    for (let n of e) t += n.sizeBytes ?? 0;
    return t;
}
n.d(
    t,
    {},
    {
        A: function () {
            let { ignoreCooldown: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (__OVERLAY__) return null;
            let { autoDeleteEnabled: t, autoDeleteScope: n, autoDeleteAfterDays: l } = r.Ay.getSettings();
            if (t) return null;
            let { dontShowAgain: o, lastShownAt: d } = r.Ay.getLargeLibraryPromptState();
            if (o) return null;
            let c = Date.now();
            if (!e && null != d && c - d < a.$c) return null;
            let u = Object.values(r.Ay.getClips());
            if (s(u) < a.yC) return null;
            let _ = s((0, i.jD)(u, { scope: n, afterDays: l, now: c, excludedClipIds: r.Ay.getExportingClipIds() }));
            return _ < a.qc ? null : { freedGb: Math.floor(_ / a.cF), afterDays: l };
        },
    },
);
