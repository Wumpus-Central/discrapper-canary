var n = l(258576),
    a = l(146587);
function i(e) {
    return "published" === e ? "live" : "preview";
}
function r(e) {
    return "preview" === e ? "preview" : "live";
}
let s = { live: n.default.MLa86y, preview: n.default["6uafcy"] },
    u = { live: n.default["PeX+1n"], preview: n.default["Gtd/KL"] },
    o = { gets: n.default.aiHmSc, sends: n.default.i1D8eM, both: n.default.QEIP5j };
l.d(
    t,
    {},
    {
        Bw: function (e, t) {
            if (!e.targetHasPreview) return { sentence: null, options: [] };
            let l = { target: e.target };
            if ("preview" === t) return { sentence: a.intl.formatToPlainString(n.default.Q0D9Ie, l), options: [] };
            if (!e.callerHasPreview) return { sentence: a.intl.formatToPlainString(n.default.QhPlAe, l), options: [] };
            let r = i(t),
                u = a.intl.formatToPlainString("live" === r ? n.default["9iFuxr"] : n.default.FKHnHv, l);
            return e.targetLive
                ? {
                      sentence: u,
                      options: [
                          { build: "published", label: a.intl.string(s.live) },
                          { build: "auto", label: a.intl.string(s.preview) },
                      ],
                  }
                : { sentence: u, options: [] };
        },
        Sj: function (e, t) {
            if (!e.targetHasPreview) return null;
            let l = { caller: e.caller, target: e.target },
                r = "preview" === t,
                s = e.callerHasPreview ? "auto" : "published";
            return r
                ? {
                      testDataToggle: null,
                      legacyLiveUsesPreview: !0,
                      fixLiveBuild: s,
                      note: a.intl.formatToPlainString(n.default["U+jxta"], l),
                  }
                : e.targetLive
                  ? {
                        testDataToggle: e.callerHasPreview
                            ? {
                                  label: a.intl.string(n.default["5mm4Eu"]),
                                  description: a.intl.formatToPlainString(n.default["7PCPT1"], { target: e.target }),
                                  checked: "preview" === i(t),
                                  buildFor: (e) => (e ? "auto" : "published"),
                              }
                            : null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: e.callerHasPreview
                            ? null
                            : a.intl.formatToPlainString(n.default.QhPlAe, { target: e.target }),
                    }
                  : {
                        testDataToggle: null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: a.intl.formatToPlainString(n.default.LDcVj4, { target: e.target }),
                    };
        },
        XK: function (e, t) {
            return a.intl.formatToPlainString(null == t ? n.default.tkCyiM : o[t], {
                caller: e.caller,
                target: e.target,
            });
        },
        cL: function (e, t) {
            return {
                caller: e.names[t.project_id],
                target: e.name,
                targetLive: e.live,
                targetHasPreview: e.hasPreview,
                callerHasPreview: t.has_preview,
                callerHostedExternally: !0 === t.live_hosted_externally,
                ...("string" == typeof t.live_unavailable_reason && {
                    callerLiveUnavailableReason: t.live_unavailable_reason,
                }),
            };
        },
        cs: function (e, t) {
            return {
                caller: e.name,
                target: e.names[t.project_id],
                targetLive: t.live,
                targetHasPreview: t.has_preview,
                callerHasPreview: e.hasPreview,
                callerHostedExternally: !1,
            };
        },
        ft: function (e, t) {
            if (!e.targetHasPreview) return null;
            let l = (e) => a.intl.string(u[e]);
            return e.callerHasPreview
                ? a.intl.formatToPlainString(n.default.MZuPO3, { preview: l(i(t)), live: l(r(t)) })
                : a.intl.formatToPlainString(n.default.Tt5ih9, { live: l(r(t)) });
        },
        sr: function (e) {
            return a.intl.formatToPlainString(n.default.rCqv8t, { caller: e.caller, target: e.target });
        },
        xP: function (e) {
            let t = e?.trim() ?? "";
            return "" === t ? null : t.charAt(0).toLocaleUpperCase() + t.slice(1);
        },
    },
);
