var n = e(587895),
    a = e(723702),
    i = e(260498),
    l = e(880449);
let o = "discord.app-launch-trace";
e.d(
    r,
    {},
    {
        exportLaunchTrace: function (t) {
            return JSON.stringify(
                {
                    kind: o,
                    version: 1,
                    metadata: (function (t) {
                        let { applicationId: r, startedAt: e, launchStartedMs: l } = t,
                            o = n.A.getApplication(r)?.name ?? i.Ay.findProjectByApplicationId(r)?.name ?? null;
                        return {
                            application: { id: r, name: o },
                            startedAt: new Date(e).toISOString(),
                            launchedAt: null == l ? null : new Date(e + l).toISOString(),
                            exportedAt: new Date().toISOString(),
                            client: {
                                platform: (0, a.uo)().toLowerCase(),
                                channel: window.GLOBAL_ENV?.RELEASE_CHANNEL,
                                build: "701331",
                                commit: "042d239a95adcac3891d05fa8b28e64c3946fb10",
                            },
                        };
                    })(t),
                    launch: t,
                },
                null,
                2,
            );
        },
        importLaunchTrace: async function (t) {
            let r;
            try {
                r = JSON.parse(await t.text());
            } catch {
                throw Error("Could not read this file as JSON.");
            }
            if (r?.kind !== o) throw Error("Choose a JSON file exported from an app launch trace.");
            if (1 !== r.version) throw Error("This launch trace version is not supported.");
            let { launch: e, metadata: n } = r;
            if (null == e || "string" != typeof e.launchId) throw Error("Missing launch or launch ID.");
            if (!Number.isFinite(e.startedAt) || Number.isNaN(new Date(e.startedAt).getTime()))
                throw Error("Invalid launch start time (startedAt).");
            if (!Number.isFinite(e.totalMs)) throw Error("Invalid launch duration (totalMs).");
            if (!Array.isArray(e.steps)) throw Error("Missing launch steps.");
            for (let [t, r] of e.steps.entries())
                if ("string" != typeof r?.step || !Number.isFinite(r.startMs) || !Array.isArray(r.resources))
                    throw Error(`Invalid launch step at steps[${t}]. Expected a step name, startMs and resources.`);
            try {
                return {
                    ...(0, l.x)(e),
                    name: "Imported App Launch",
                    launchInfo:
                        null == n
                            ? void 0
                            : (function (t) {
                                  let { application: r, client: e, startedAt: n, launchedAt: a, exportedAt: i } = t;
                                  return [
                                      r?.name,
                                      r?.id == null ? null : `App ID ${r.id}`,
                                      e?.platform,
                                      e?.channel,
                                      e?.build == null ? null : `Build ${e.build}`,
                                      e?.commit == null ? null : `Commit ${e.commit}`,
                                      null == n || n === a ? null : `Trace started ${n}`,
                                      null == a ? null : `Launched ${a}`,
                                      null == i ? null : `Exported ${i}`,
                                  ]
                                      .filter((t) => null != t)
                                      .join(" \xb7 ");
                              })(n),
                };
            } catch {
                throw Error("Could not build the launch timeline. Check the request and frame timings.");
            }
        },
    },
);
