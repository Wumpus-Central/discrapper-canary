var t = l(913563),
    i = l(898985),
    r = l(469054),
    a = l(146587),
    s = l(873909);
l.d(
    n,
    {},
    {
        Fk: function (e, n) {
            let l = null === e,
                t = void 0 === e;
            return l || (t && null == n)
                ? a.intl.string(a.t["3Xph0/"])
                : t
                  ? a.intl.string(a.t["16GpW/"])
                  : ((e.assetOrigin === r.E.ARCHIVED_ASSET ? e.originalAsset.description : e.description) ??
                    a.intl.string(a.t.cqdtrR));
        },
        I9: function (e) {
            if (null == e) return a.intl.string(a.t["3Xph0/"]);
            let n = a.intl.string((0, t.A)(e.fontId)),
                l = a.intl.string(i.J[e.effectId] ?? s.default.OpWJ3f),
                r = e.colors.map((e) => `#${e.toString(16).padStart(6, "0")}`).join(", ");
            return a.intl.formatToPlainString(a.t.Igwax6, { fontName: n, effectName: l, colors: r });
        },
        ID: function (e, n) {
            let l = null === e,
                t = void 0 === e;
            return l || (t && null == n) ? a.intl.string(a.t["3Xph0/"]) : t ? a.intl.string(a.t.keN7ib) : e.description;
        },
        aD: function (e) {
            return a.intl.formatToPlainString(a.t["7Q/ajl"], { value: e });
        },
        hH: function (e) {
            let {
                avatarDecorationPreview: n,
                productName: l,
                hasPendingSelection: t,
                isPreviewingMainProfileFallback: i = !1,
            } = e;
            return null == n || i
                ? a.intl.string(a.t["3Xph0/"])
                : null != l && "" !== l
                  ? l
                  : a.intl.string(t ? a.t.SZPJG4 : a.t.K77yQe);
        },
        ll: function (e) {
            let {
                nameplatePreview: n,
                productName: l,
                hasPendingSelection: t,
                isPreviewingMainProfileFallback: i = !1,
            } = e;
            return null == n || i
                ? a.intl.string(a.t["3Xph0/"])
                : null != l && "" !== l
                  ? l
                  : a.intl.string(t ? a.t.mo1Huz : a.t.s9kNKK);
        },
        op: function (e) {
            let {
                profileEffectPreview: n,
                productName: l,
                hasPendingSelection: t,
                isPreviewingMainProfileFallback: i = !1,
            } = e;
            return null == n || i
                ? a.intl.string(a.t["3Xph0/"])
                : null != l && "" !== l
                  ? l
                  : a.intl.string(t ? a.t["1M4m8w"] : a.t["+Du7ua"]);
        },
    },
);
