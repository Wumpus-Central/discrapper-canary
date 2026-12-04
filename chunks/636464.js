n(321073);
var i = n(56562);
function r(e, t) {
    let n = t.byName.get(e.name?.toLowerCase() ?? "");
    if (null != n) return n;
    let i = null != e.exeName && "" !== e.exeName ? e.exeName : (e.exePath.split("/").pop()?.split("\\").pop() ?? ""),
        r = t.byExecutable.get(i.toLowerCase());
    if (null != r) return r;
    for (let [n, i] of t.byExecutable) {
        let t = e.exePath.toLowerCase(),
            r = n.toLowerCase();
        if (t.endsWith(r)) {
            let e = t.length - r.length;
            if (0 === e || "/" === t[e - 1] || "\\" === t[e - 1]) return i;
        }
    }
    return null;
}
n.d(
    t,
    {},
    {
        DV: function (e) {
            let { games: t, nonGames: n, observedApplications: i, observedApplicationIndex: r } = e,
                a = [],
                s = new Set();
            return (
                [
                    ...[...t, ...n].filter(
                        (e) => !(e.executables ?? []).some((e) => r.byExecutable.has(e.name.toLowerCase())),
                    ),
                    ...i,
                ].forEach((e) => {
                    let t = null != e.executables ? e.executables : [],
                        n = {};
                    if (
                        (t.forEach((e) => {
                            let t = null != e.arguments && e.arguments.length > 0 ? e.arguments : "null";
                            (null == n[t] && (n[t] = []), n[t].push(e.name), e.isLauncher && s.add(e.name));
                        }),
                        Object.keys(n).length > 0)
                    )
                        Object.keys(n).forEach((t) =>
                            a.push({
                                name: e.name,
                                id: e.id,
                                executables: n[t],
                                cmdLine: "null" !== t ? t : null,
                                thirdPartySkus: e.thirdPartySkus ?? [],
                            }),
                        );
                    else {
                        let t = e.thirdPartySkus ?? [];
                        t.length > 0 &&
                            a.push({ name: e.name, id: e.id, executables: [], cmdLine: null, thirdPartySkus: t });
                    }
                }),
                {
                    observableGames: (a = a.filter(
                        (e) =>
                            (null != e.executables && e.executables.length > 0) ||
                            (null != e.thirdPartySkus && e.thirdPartySkus.length > 0),
                    )),
                    executablesWithLaunchers: s,
                }
            );
        },
        V_: r,
        jZ: function (e) {
            let t = new Map(),
                n = new Map();
            return (
                e.forEach((e) => {
                    (t.set(e.name.toLowerCase(), e),
                        (e.executables ?? []).forEach((t) => {
                            n.set(t.name.toLowerCase(), e);
                        }));
                }),
                { byName: t, byExecutable: n }
            );
        },
        jt: function (e, t) {
            return {
                id: t[e.id ?? ""],
                nativeProcessObserverId: parseInt(e.id ?? "", 10),
                name: e.gameName ?? e.name,
                origGameName: e.origGameName,
                processName: e.name ?? "",
                hidden: e.hidden,
                elevated: e.elevated,
                sandboxed: e.sandboxed ?? !1,
                lastFocused: e.lastFocused,
                exePath: e.exePath,
                exeName: e.exeName,
                cmdLine: e.cmdLine,
                distributor: e.distributor,
                sku: e.sku,
                pid: e.pid,
                pidPath: e.pidPath ?? [],
                gameMetadata: e.gameMetadata,
                windowHandle: e.windowHandle ?? null,
                fullscreenType: e.fullscreenType ?? i.aI.UNKNOWN,
                isLauncher: e.isLauncher ?? !1,
                executableFingerprint: e.executableFingerprint,
            };
        },
        u1: function (e, t) {
            let n = [],
                i = [],
                a = [],
                s = {},
                l = [];
            for (let o of e) {
                if (null != o.id && t.isNonGame(o.id)) {
                    (i.push(o), l.push({ game: o, outcome: { kind: "non_game" } }));
                    continue;
                }
                let e = {
                    ...o,
                    isLauncher: o.isLauncher || t.executablesWithLaunchers.has(o.exeName),
                    windowHandle: t.resolveWindowHandle(o.pid, o.windowHandle),
                };
                e.isLauncher && null != e.id && (s[e.id] = e);
                let d = r(e, t.observedApplicationIndex);
                if (null != d) {
                    (a.push(e),
                        l.push({
                            game: e,
                            outcome: { kind: "observed_app", appName: d.name, streamerTool: d.streamerTool ?? !1 },
                        }));
                    continue;
                }
                if (t.shouldBlock(e)) {
                    let n = t.getBlockReason(e);
                    l.push({
                        game: e,
                        outcome: {
                            kind: "blocked",
                            matchedExe: n?.matchedExe ?? null,
                            matchedPattern: n?.matchedPattern ?? null,
                        },
                    });
                    continue;
                }
                (n.push(e), l.push({ game: e, outcome: { kind: "passed" } }));
            }
            return { games: n, nonGames: i, observedApps: a, launchers: s, debugEntries: l };
        },
        uc: function (e) {
            let t = {},
                n = 0;
            return {
                entries: e.map((e) => {
                    let i = ++n;
                    return (null != e.id && (t[i] = e.id), { ...e, cmdline: e.cmdLine, id: i });
                }),
                idToApplicationId: t,
            };
        },
    },
);
