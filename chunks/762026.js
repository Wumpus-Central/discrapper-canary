var n = l(258576),
    i = l(146587);
function r(e) {
    return "published" === e ? "live" : "preview";
}
function a(e) {
    return "preview" === e ? "preview" : "live";
}
let s = { live: n.default["PeX+1n"], preview: n.default["Gtd/KL"] },
    u = { gets: n.default.aiHmSc, sends: n.default.i1D8eM, both: n.default.QEIP5j };
l.d(
    t,
    {},
    {
        Sj: function (e, t) {
            if (!e.targetHasPreview) return null;
            let l = { caller: e.caller, target: e.target },
                a = "preview" === t,
                s = e.callerHasPreview ? "auto" : "published";
            return a
                ? {
                      testDataToggle: null,
                      legacyLiveUsesPreview: !0,
                      fixLiveBuild: s,
                      note: i.intl.formatToPlainString(n.default["U+jxta"], l),
                  }
                : e.targetLive
                  ? {
                        testDataToggle: e.callerHasPreview
                            ? {
                                  label: i.intl.string(n.default["5mm4Eu"]),
                                  description: i.intl.formatToPlainString(n.default["7PCPT1"], { target: e.target }),
                                  checked: "preview" === r(t),
                                  buildFor: (e) => (e ? "auto" : "published"),
                              }
                            : null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: e.callerHasPreview
                            ? null
                            : i.intl.formatToPlainString(n.default.QhPlAe, { target: e.target }),
                    }
                  : {
                        testDataToggle: null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: i.intl.formatToPlainString(n.default.LDcVj4, { target: e.target }),
                    };
        },
        XK: function (e, t) {
            return i.intl.formatToPlainString(null == t ? n.default.tkCyiM : u[t], {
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
            let l = (e) => i.intl.string(s[e]);
            return e.callerHasPreview
                ? i.intl.formatToPlainString(n.default.MZuPO3, { preview: l(r(t)), live: l(a(t)) })
                : i.intl.formatToPlainString(n.default.Tt5ih9, { live: l(a(t)) });
        },
        xP: function (e) {
            let t = e?.trim() ?? "";
            return "" === t ? null : t.charAt(0).toLocaleUpperCase() + t.slice(1);
        },
    },
);
