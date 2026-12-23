var e = n(587895),
    i = n(723702),
    a = n(260498),
    l = n(880449);
let o = "discord.app-launch-trace";
n.d(
    r,
    {},
    {
        exportLaunchTrace: function (t) {
            return JSON.stringify(
                {
                    kind: o,
                    version: 1,
                    metadata: (function (t) {
                        let { applicationId: r, startedAt: n, launchStartedMs: l } = t,
                            o = e.A.getApplication(r)?.name ?? a.Ay.findProjectByApplicationId(r)?.name ?? null;
                        return {
                            application: { id: r, name: o },
                            startedAt: new Date(n).toISOString(),
                            launchedAt: null == l ? null : new Date(n + l).toISOString(),
                            exportedAt: new Date().toISOString(),
                            client: {
                                platform: (0, i.uo)().toLowerCase(),
                                channel: window.GLOBAL_ENV?.RELEASE_CHANNEL,
                                build: "700848",
                                commit: "74d61fd6b790c277bc9315701d50501636494235",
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
            let { launch: n, metadata: e } = r;
            if (null == n || "string" != typeof n.launchId) throw Error("Missing launch or launch ID.");
            if (!Number.isFinite(n.startedAt) || Number.isNaN(new Date(n.startedAt).getTime()))
                throw Error("Invalid launch start time (startedAt).");
            if (!Number.isFinite(n.totalMs)) throw Error("Invalid launch duration (totalMs).");
            if (!Array.isArray(n.steps)) throw Error("Missing launch steps.");
            for (let [t, r] of n.steps.entries())
                if ("string" != typeof r?.step || !Number.isFinite(r.startMs) || !Array.isArray(r.resources))
                    throw Error(`Invalid launch step at steps[${t}]. Expected a step name, startMs and resources.`);
            try {
                return {
                    ...(0, l.x)(n),
                    name: "Imported App Launch",
                    launchInfo:
                        null == e
                            ? void 0
                            : (function (t) {
                                  let { application: r, client: n, startedAt: e, launchedAt: i, exportedAt: a } = t;
                                  return [
                                      r?.name,
                                      r?.id == null ? null : `App ID ${r.id}`,
                                      n?.platform,
                                      n?.channel,
                                      n?.build == null ? null : `Build ${n.build}`,
                                      n?.commit == null ? null : `Commit ${n.commit}`,
                                      null == e || e === i ? null : `Trace started ${e}`,
                                      null == i ? null : `Launched ${i}`,
                                      null == a ? null : `Exported ${a}`,
                                  ]
                                      .filter((t) => null != t)
                                      .join(" \xb7 ");
                              })(e),
                };
            } catch {
                throw Error("Could not build the launch timeline. Check the request and frame timings.");
            }
        },
    },
);
