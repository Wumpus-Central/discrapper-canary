var n = t(258576),
    a = t(146587);
function r(e) {
    return "published" === e ? "live" : "preview";
}
function i(e) {
    return "preview" === e ? "preview" : "live";
}
let s = { live: n.default.MLa86y, preview: n.default["6uafcy"] },
    u = { live: n.default["PeX+1n"], preview: n.default["Gtd/KL"] };
function o(e, l, t, r) {
    let i =
        "live" !== l || e.targetLive
            ? r && "preview" === l && e.callerHostedExternally
                ? (e.callerLiveUnavailableReason ?? a.intl.string(n.default.mucSNG))
                : void 0
            : a.intl.formatToPlainString(n.default.GNcOoY, { target: e.target });
    return { data: l, label: a.intl.string(s[l]), description: i, disabled: null != i && l !== t };
}
let d = { gets: n.default.aiHmSc, sends: n.default.i1D8eM, both: n.default.QEIP5j };
t.d(
    l,
    {},
    {
        Bw: function (e, l) {
            if (!e.targetHasPreview) return { sentence: null, options: [] };
            let t = { target: e.target };
            if ("preview" === l) return { sentence: a.intl.formatToPlainString(n.default.Q0D9Ie, t), options: [] };
            if (!e.callerHasPreview) return { sentence: a.intl.formatToPlainString(n.default.QhPlAe, t), options: [] };
            let i = r(l),
                u = a.intl.formatToPlainString("live" === i ? n.default["9iFuxr"] : n.default.FKHnHv, t);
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
        Sj: function (e, l) {
            if (!e.targetHasPreview) return null;
            let t = { caller: e.caller, target: e.target },
                s = i(l),
                u = {
                    label: a.intl.formatToPlainString(e.callerHasPreview ? n.default.zxQdoh : n.default.YbEDjJ, t),
                    value: s,
                    options: ["live", "preview"].map((l) => o(e, l, s, !0)),
                    locked: !1,
                    buildFor: (t) =>
                        "preview" === t ? "preview" : "preview" !== l ? l : e.callerHasPreview ? "auto" : "published",
                },
                d = "preview" === s ? "preview" : r(l);
            return {
                preview: e.callerHasPreview
                    ? {
                          label: a.intl.formatToPlainString(n.default.dpSkBA, t),
                          value: d,
                          options: ["live", "preview"].map((l) => o(e, l, d, !1)),
                          locked: "preview" === s,
                          buildFor: (e) => ("live" === e ? "published" : "auto"),
                      }
                    : null,
                live: u,
                note: "preview" === s ? a.intl.formatToPlainString(n.default["U+jxta"], { caller: e.caller }) : null,
            };
        },
        XK: function (e, l) {
            return a.intl.formatToPlainString(null == l ? n.default.tkCyiM : d[l], {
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
            let t = (e) => a.intl.string(u[e]);
            return e.callerHasPreview
                ? a.intl.formatToPlainString(n.default.MZuPO3, { caller: e.caller, preview: t(r(l)), live: t(i(l)) })
                : a.intl.formatToPlainString(n.default.Tt5ih9, { caller: e.caller, live: t(i(l)) });
        },
        sr: function (e) {
            return a.intl.formatToPlainString(n.default.rCqv8t, { caller: e.caller, target: e.target });
        },
        xP: function (e) {
            let l = e?.trim() ?? "";
            return "" === l ? null : l.charAt(0).toLocaleUpperCase() + l.slice(1);
        },
    },
);
