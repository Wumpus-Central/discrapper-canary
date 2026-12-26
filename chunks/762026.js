var n = t(215380),
    r = t(146587);
function a(e) {
    return "published" === e ? "live" : "preview";
}
function i(e) {
    return "preview" === e ? "preview" : "live";
}
let s = { live: n.default["PeX+1n"], preview: n.default["Gtd/KL"] },
    u = { gets: n.default.aiHmSc, sends: n.default.i1D8eM, both: n.default.QEIP5j };
t.d(
    l,
    {},
    {
        Sj: function (e, l) {
            if (!e.targetHasPreview) return null;
            let t = { caller: e.caller, target: e.target },
                i = "preview" === l,
                s = e.callerHasPreview ? "auto" : "published";
            return i
                ? {
                      testDataToggle: null,
                      legacyLiveUsesPreview: !0,
                      fixLiveBuild: s,
                      note: r.intl.formatToPlainString(n.default["U+jxta"], t),
                  }
                : e.targetLive
                  ? {
                        testDataToggle: e.callerHasPreview
                            ? {
                                  label: r.intl.string(n.default["5mm4Eu"]),
                                  description: r.intl.formatToPlainString(n.default["7PCPT1"], { target: e.target }),
                                  checked: "preview" === a(l),
                                  buildFor: (e) => (e ? "auto" : "published"),
                              }
                            : null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: e.callerHasPreview
                            ? null
                            : r.intl.formatToPlainString(n.default.QhPlAe, { target: e.target }),
                    }
                  : {
                        testDataToggle: null,
                        legacyLiveUsesPreview: !1,
                        fixLiveBuild: s,
                        note: r.intl.formatToPlainString(n.default.LDcVj4, { target: e.target }),
                    };
        },
        XK: function (e, l) {
            return r.intl.formatToPlainString(null == l ? n.default.tkCyiM : u[l], {
                caller: e.caller,
                target: e.target,
            });
        },
        cL: function (e, l) {
            return {
                caller: e.names[l.project_id],
                target: e.name,
                targetLive: e.live,
                targetHasPreview: e.hasPreview,
                callerHasPreview: l.has_preview,
                callerHostedExternally: !0 === l.live_hosted_externally,
                ...("string" == typeof l.live_unavailable_reason && {
                    callerLiveUnavailableReason: l.live_unavailable_reason,
                }),
            };
        },
        cs: function (e, l) {
            return {
                caller: e.name,
                target: e.names[l.project_id],
                targetLive: l.live,
                targetHasPreview: l.has_preview,
                callerHasPreview: e.hasPreview,
                callerHostedExternally: !1,
            };
        },
        ft: function (e, l) {
            if (!e.targetHasPreview) return null;
            let t = (e) => r.intl.string(s[e]);
            return e.callerHasPreview
                ? r.intl.formatToPlainString(n.default.MZuPO3, { preview: t(a(l)), live: t(i(l)) })
                : r.intl.formatToPlainString(n.default.Tt5ih9, { live: t(i(l)) });
        },
        xP: function (e) {
            let l = e?.trim() ?? "";
            return "" === l ? null : l.charAt(0).toLocaleUpperCase() + l.slice(1);
        },
    },
);
