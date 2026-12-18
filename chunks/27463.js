(r(321073), r(323874), r(14289), r(35956));
var s = r(50518);
function n(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
}
function a(e) {
    let t = [],
        r = (function (e) {
            function t(t, r) {
                e.push({ path: t, message: r });
            }
            function r(e, r) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 200;
                return "string" != typeof e || "" === e.trim() || e.length > s
                    ? void t(r, `Enter a nonempty string of at most ${s} characters.`)
                    : e.trim();
            }
            return {
                fail: t,
                text: r,
                id: function (e, r) {
                    return "string" == typeof e && /^\d{17,20}$/.test(e)
                        ? e
                        : (t(r, "Enter a Discord ID as a string of 17\u201320 digits."), "");
                },
                list: function (e, r) {
                    let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
                    return !Array.isArray(e) || e.length > s
                        ? (t(r, `Enter an array with at most ${s} entries.`), [])
                        : e;
                },
                source: function (e, s) {
                    if (!n(e)) return void t(s, "Enter an object with origin and pathPrefix.");
                    let a = r(e.origin, `${s}.origin`),
                        l = r(e.pathPrefix, `${s}.pathPrefix`);
                    try {
                        let e = new URL(a ?? "");
                        if ("https:" !== e.protocol || "" !== e.username || "" !== e.password || e.origin !== a)
                            throw Error();
                    } catch {
                        t(`${s}.origin`, "Enter an HTTPS origin without a path, credentials, or trailing slash.");
                    }
                    return (
                        null != l &&
                            (!l.startsWith("/") || /[?#\\]/.test(l)) &&
                            t(`${s}.pathPrefix`, "Enter an absolute path prefix without a query or fragment."),
                        null == a || null == l ? void 0 : { origin: a, pathPrefix: l }
                    );
                },
                protocolSource: function (e, s) {
                    if (!n(e)) return void t(s, "Enter an object with protocol and host.");
                    let a = r(e.protocol, `${s}.protocol`),
                        l = r(e.host, `${s}.host`);
                    return (
                        null != a &&
                            (!/^[a-z][a-z\d+.-]*:$/.test(a) ||
                                ["javascript:", "data:", "file:", "blob:", "http:", "https:"].includes(a)) &&
                            t(`${s}.protocol`, "Enter a custom application scheme ending with a colon."),
                        null == l ||
                            /^[a-z\d](?:[a-z\d.-]*[a-z\d])?$/.test(l) ||
                            t(`${s}.host`, "Enter a lowercase hostname without a path or port."),
                        null == a || null == l ? void 0 : { protocol: a, host: l }
                    );
                },
            };
        })(t),
        { fail: a, id: l } = r;
    if (!n(e)) return { config: null, errors: [{ path: "$", message: "Enter a JSON object." }] };
    (!Number.isSafeInteger(e.version) || e.version < 0) && a("version", "Enter a nonnegative integer version.");
    let i = l(e.botUserId, "botUserId"),
        u = (function (e, t) {
            let { list: r, fail: s, id: a, text: l } = t,
                i = r(e, "channels").flatMap((e, t) => {
                    let r = `channels[${t}]`;
                    if (!n(e)) return (s(r, "Enter a channel object."), []);
                    let i = a(e.guildId, `${r}.guildId`),
                        u = a(e.channelId, `${r}.channelId`),
                        d = null == e.label ? void 0 : l(e.label, `${r}.label`, 100);
                    return [{ guildId: i, channelId: u, ...(null == d ? {} : { label: d }) }];
                });
            return (
                new Set(
                    i.map((e) => {
                        let { channelId: t } = e;
                        return t;
                    }),
                ).size !== i.length && s("channels", "Each channel ID must appear only once."),
                i
            );
        })(e.channels, r),
        d = { version: e.version, botUserId: i, channels: u };
    if (null != e.links)
        if (n(e.links)) {
            let t = e.links,
                s = {};
            (!(function (e, t, r) {
                let { source: s, text: a, fail: l } = r;
                if (null != e.tasks) {
                    let r = s(e.tasks, "links.tasks");
                    if (null != r && n(e.tasks)) {
                        let s = null == e.tasks.idPrefix ? void 0 : a(e.tasks.idPrefix, "links.tasks.idPrefix", 40);
                        (null == s ||
                            /^[\w-]+$/.test(s) ||
                            l("links.tasks.idPrefix", "Use letters, digits, underscores, or hyphens."),
                            (t.tasks = { ...r, ...(null == s ? {} : { idPrefix: s }) }));
                    }
                }
                (null != e.pages && (t.pages = s(e.pages, "links.pages")),
                    null != e.scheduledRuns && (t.scheduledRuns = s(e.scheduledRuns, "links.scheduledRuns")),
                    null != e.workingPullRequestBranchPrefix &&
                        (t.workingPullRequestBranchPrefix = a(
                            e.workingPullRequestBranchPrefix,
                            "links.workingPullRequestBranchPrefix",
                            100,
                        )),
                    null != e.threadSettings && (t.threadSettings = s(e.threadSettings, "links.threadSettings")),
                    null != e.threadTranscript &&
                        (t.threadTranscript = s(e.threadTranscript, "links.threadTranscript")));
            })(t, s, r),
                (function (e, t, r) {
                    let { list: s, source: a, protocolSource: l, text: i, fail: u } = r;
                    (null != e.ciBuilds &&
                        (t.ciBuilds = s(e.ciBuilds, "links.ciBuilds", 20).flatMap(
                            (e, t) => a(e, `links.ciBuilds[${t}]`) ?? [],
                        )),
                        null != e.buildOverride && (t.buildOverride = l(e.buildOverride, "links.buildOverride")),
                        null != e.buildOverrideTitlePrefixes &&
                            (t.buildOverrideTitlePrefixes = s(
                                e.buildOverrideTitlePrefixes,
                                "links.buildOverrideTitlePrefixes",
                                20,
                            ).flatMap((e, t) => i(e, `links.buildOverrideTitlePrefixes[${t}]`, 100) ?? [])),
                        null != e.buildOverrideRepositories &&
                            (t.buildOverrideRepositories = s(
                                e.buildOverrideRepositories,
                                "links.buildOverrideRepositories",
                            ).flatMap((e, t) => {
                                let r = `links.buildOverrideRepositories[${t}]`;
                                if (!n(e)) return (u(r, "Enter a repository object with owner and repo."), []);
                                let s = i(e.owner, `${r}.owner`, 39),
                                    a = i(e.repo, `${r}.repo`, 100);
                                return (
                                    null == s ||
                                        /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(s) ||
                                        u(`${r}.owner`, "Enter a repository owner name."),
                                    null == a ||
                                        (/^[\w.-]+$/.test(a) && "." !== a && ".." !== a) ||
                                        u(`${r}.repo`, "Enter a repository name without a path."),
                                    null == s || null == a ? [] : [{ owner: s, repo: a }]
                                );
                            })));
                })(t, s, r),
                (function (e, t, r) {
                    let { protocolSource: s, list: a, source: l, fail: i } = r;
                    (null != e.experimentOverride &&
                        (t.experimentOverride = s(e.experimentOverride, "links.experimentOverride")),
                        null != e.experiments &&
                            (t.experiments = a(e.experiments, "links.experiments", 20).flatMap((e, t) => {
                                let r = `links.experiments[${t}]`,
                                    s = l(e, r);
                                return n(e) && ("admin" === e.kind || "dashboard" === e.kind)
                                    ? null == s
                                        ? []
                                        : [{ ...s, kind: e.kind }]
                                    : (i(`${r}.kind`, "Choose admin or dashboard."), []);
                            })));
                })(t, s, r),
                (function (e, t, r) {
                    let { list: s, text: a, fail: l, source: i } = r;
                    (null != e.tunnels &&
                        (t.tunnels = s(e.tunnels, "links.tunnels").flatMap((e, t) => {
                            let r = a(e, `links.tunnels[${t}]`);
                            return null == r
                                ? []
                                : (/^[a-z\d](?:[a-z\d.-]*[a-z\d])?$/.test(r) ||
                                      l(`links.tunnels[${t}]`, "Enter a lowercase hostname."),
                                  [r]);
                        })),
                        null != e.otherLabelers &&
                            (t.otherLabelers = s(e.otherLabelers, "links.otherLabelers").flatMap((e, t) => {
                                let r = `links.otherLabelers[${t}]`,
                                    s = i(e, r),
                                    l = n(e) ? a(e.label, `${r}.label`, 100) : void 0;
                                return null == s || null == l ? [] : [{ ...s, label: l }];
                            })));
                })(t, s, r),
                (d.links = s));
        } else a("links", "Enter an object.");
    if (null != e.capRequests)
        if (!Array.isArray(e.capRequests) || e.capRequests.length > 2)
            a("capRequests", "Enter an array with at most 2 entries.");
        else {
            for (let [r, n] of e.capRequests.entries())
                (d.version >= 6 || !(0, s.Wt)(n)) && t.push(...(0, s.s0)(n, `capRequests[${r}]`));
            let r = e.capRequests.filter((e) => (0, s.TV)(e) || (d.version < 6 && (0, s.Wt)(e)));
            (new Set(r.map((e) => e.id)).size !== r.length &&
                a("capRequests", "Each request ID must appear only once."),
                (d.capRequests = r));
        }
    else
        d.version >= 5 &&
            a(
                "capRequests",
                "Enter the Cap request templates from the setup config; use an empty array to disable requests.",
            );
    return (
        (null != e.capStatusMeanings || d.capRequests?.some((e) => "status-icon" === e.id)) &&
            ((0, s.Hz)(e.capStatusMeanings)
                ? (d.capStatusMeanings = e.capStatusMeanings)
                : a(
                      "capStatusMeanings",
                      "Provide one nonempty, single-line meaning of at most 200 characters for every icon status key; exclude typing and unknown.",
                  )),
        (null != e.capRequestEnvelope || d.version >= 6) &&
            ((0, s.Cm)(e.capRequestEnvelope)
                ? (d.capRequestEnvelope = e.capRequestEnvelope)
                : a(
                      "capRequestEnvelope",
                      "Enter the shared Cap request envelope with botId, version, nonce, requestId, prompt, input and output placeholders.",
                  )),
        !(function (e, t, r) {
            if (void 0 === e.support && t.version < 7) return;
            if (!n(e.support)) return r.fail("support", "Enter a help contact with userId and label.");
            let s = r.id(e.support.userId, "support.userId"),
                a = r.text(e.support.label, "support.label", 80);
            (null != a &&
                /[\u0000-\u001f\u007f]/.test(a) &&
                r.fail("support.label", "Enter a single-line contact name without control characters."),
                Object.keys(e.support).some((e) => "userId" !== e && "label" !== e) &&
                    r.fail("support", "Only userId and label are supported."),
                null != a && (t.support = { userId: s, label: a }));
        })(e, d, r),
        (null != e.commands || d.version >= 8) &&
            (!n(e.commands) ||
            "string" != typeof e.commands.privateThread ||
            !/^[a-z0-9_-]{1,32}$/.test(e.commands.privateThread) ||
            Object.keys(e.commands).some((e) => "privateThread" !== e)
                ? a(
                      "commands.privateThread",
                      "Enter the private-thread command name from the setup config, without a slash.",
                  )
                : (d.commands = { privateThread: e.commands.privateThread })),
        !(function (e, t, r) {
            let { fail: s, text: a } = r;
            if (null != e.cardMarkers)
                if (n(e.cardMarkers)) {
                    let r = {};
                    for (let t of [
                        "spawned",
                        "prDraft",
                        "prOpen",
                        "prMerged",
                        "prClosed",
                        "prBuild",
                        "progressIconPrefix",
                        "configNotice",
                        "taskRunning",
                        "taskCompleted",
                        "taskFailed",
                        "taskPaused",
                        "taskRunningFallback",
                        "taskCompletedFallback",
                        "taskFailedFallback",
                        "taskPausedFallback",
                        "buildProviderLabel",
                    ]) {
                        if (null == e.cardMarkers[t]) continue;
                        let s = a(e.cardMarkers[t], `cardMarkers.${t}`, 80);
                        null != s && (r[t] = s);
                    }
                    t.cardMarkers = r;
                } else s("cardMarkers", "Enter an object.");
        })(e, d, r),
        !(function (e, t, r) {
            let { fail: s } = r;
            (t.version >= 3 &&
                ((null == e.links || (n(e.links) && null == e.links.scheduledRuns)) &&
                    s("links.scheduledRuns", "Enter the scheduled-runs origin and path prefix from the setup doc."),
                (null == e.cardMarkers || (n(e.cardMarkers) && null == e.cardMarkers.configNotice)) &&
                    s("cardMarkers.configNotice", "Enter the config-notice marker from the setup doc.")),
                t.version >= 4 &&
                    t.cardMarkers?.spawned == null &&
                    s("cardMarkers.spawned", "Enter the spawned-thread marker from the setup doc."));
        })(e, d, r),
        0 === t.length ? { config: d, errors: t } : { config: null, errors: t }
    );
}
r.d(
    t,
    {},
    {
        R: a,
        e: function (e) {
            if (e.length > 1e5)
                return { config: null, errors: [{ path: "$", message: "Configuration must be under 100 KB." }] };
            try {
                return a(JSON.parse(e));
            } catch {
                return { config: null, errors: [{ path: "$", message: "Enter valid JSON." }] };
            }
        },
    },
);
