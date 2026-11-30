var i = n(323889),
    r = n(881615),
    a = n(903063),
    s = n(626584),
    l = n(69114),
    o = n(129230),
    d = n(710969),
    c = n(590202),
    u = n(652215);
let _ = new s.A("QuestDismissal");
n.d(
    t,
    {},
    {
        j: function (e, t, n, s) {
            let { decisionData: E, metadataSealed: A, trafficMetadataSealed: f } = s,
                h = {
                    ...E,
                    ad_content_id: e,
                    creative_type: E.creative_type ?? t,
                    quest_id: t === i.p.QUEST ? e : null,
                    content_id: n,
                    content_name: (0, c.jO)(n),
                    placement: (0, d.HN)(n) ?? null,
                };
            return (e) => {
                try {
                    let i = {
                        ...h,
                        status_code: e.status ?? null,
                        error_code: e.code,
                        error_type: (function (e) {
                            if (null != e.status && e.status > 0) return "http";
                            for (let t of [e.cause, e.cause instanceof Error ? e.cause.cause : void 0])
                                if (null != t && "object" == typeof t) {
                                    if ("timeout" in t && null != t.timeout) return "timeout";
                                    if ("code" in t && "ABORTED" === t.code) return "aborted";
                                    if ("crossDomain" in t && !0 === t.crossDomain) return "network";
                                }
                            return 0 === e.status ? "network" : "unknown";
                        })(e),
                    };
                    try {
                        _.error("Failed to dismiss ad content", e, i);
                    } catch {}
                    let s = (0, r.pT)()?.uuid ?? null,
                        c = i.error_type,
                        E = (function (e) {
                            let t = e.cause;
                            if (null == t || "object" != typeof t || !("body" in t)) return null;
                            let n = t.body;
                            return null != n &&
                                "object" == typeof n &&
                                "code" in n &&
                                "number" == typeof n.code &&
                                Number.isFinite(n.code)
                                ? n.code
                                : null;
                        })(e);
                    o.default.track(
                        u.HAw.AD_CLIENT_ACTION_FAILED,
                        {
                            ...(0, l.A)(),
                            client_ad_session_id: s,
                            billing_session_id: (0, d.xn)(n, t) ? s : ((0, a.Vc)()?.uuid ?? null),
                            ...h,
                            status_code: i.status_code,
                            metadata_sealed: A,
                            traffic_metadata_sealed: f,
                            action: "DISMISS",
                            api_error_code: E,
                            error_type: null != E ? "api" : "http" === c ? "http" : "network",
                            reason: c,
                        },
                        { flush: !0 },
                    );
                } catch (e) {
                    try {
                        _.error("Failed to report ad content dismissal failure", e);
                    } catch {}
                }
            };
        },
    },
);
